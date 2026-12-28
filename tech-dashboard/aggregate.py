"""Deterministic, offline aggregation. Only the second return value is public."""
import datetime as dt
import hashlib
import json
import re
from zoneinfo import ZoneInfo

EAST = ZoneInfo("America/New_York")
KINDS = ("threads", "artifacts")


def require(condition, label):
    if not condition:
        raise ValueError(label)


def day(value):
    require(type(value) is str and re.fullmatch(r"\d{4}-\d{2}-\d{2}", value), "date")
    d = dt.date.fromisoformat(value)
    require(d.isoformat() == value, "date format")
    return d


def fingerprint(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def observation(kind, stable_id, timestamp):
    """Call after eligibility review. Repeated references across projects coalesce."""
    require(kind in KINDS and isinstance(stable_id, str) and stable_id.strip() == stable_id and stable_id, "reference")
    stamp = dt.datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
    require(stamp.tzinfo is not None, "time zone")
    return [fingerprint(kind + "|" + stable_id), kind, stamp.astimezone(EAST).date().isoformat()]


def signature(public):
    return fingerprint(json.dumps(public, sort_keys=True, separators=(",", ":"), allow_nan=False))


def validate(public):
    require(set(public) == {"version","coverage","through","rows","totals"}, "unexpected field")
    require(type(public["version"]) is int and public["version"] == 1 and public["coverage"] == "partial", "format")
    end = day(public["through"])
    totals = [0, 0]
    require(type(public["rows"]) is list and len(public["rows"]) <= 90, "window")
    previous = end - dt.timedelta(days=90)
    for row in public["rows"]:
        require(type(row) is list and len(row) == 3, "row")
        d = day(row[0])
        require(previous < d <= end, "duplicate, unordered or invalid day")
        previous = d
        require(all(type(n) is int and 0 <= n <= 10000 for n in row[1:]) and sum(row[1:]) > 0, "count")
        for i in range(2):
            totals[i] += row[i+1]
    require(totals == public["totals"] and all(type(n) is int for n in public["totals"]), "totals")
    return end


def grouped(records, end):
    counts = {}
    for key, (kind, recorded) in records.items():
        require(re.fullmatch("[0-9a-f]{64}", key) and kind in KINDS, "index reference")
        require(0 <= (end - recorded).days < 90, "index date")
        row = counts.setdefault(recorded, [0, 0])
        row[KINDS.index(kind)] += 1
    rows = [[date.isoformat(), *counts[date]] for date in sorted(counts)]
    totals = [sum(row[i] for row in rows) for i in (1, 2)]
    result = dict(version=1, coverage="partial", through=end.isoformat(), rows=rows, totals=totals)
    validate(result)
    require(sum(totals) == len(records), "reconciliation")
    return result


def refresh(index, published, observations, through, *, sources_complete):
    """Keep the latest observed date per ID. Never post the index, observations or logs."""
    require(sources_complete is True, "source unavailable")
    end = day(through)
    previous = validate(published)
    require(set(index) == {"version","through","items","base"} and type(index["version"]) is int and index["version"] == 1, "index schema")
    was = day(index["through"])
    require(previous <= was <= end, "cutoff regression")
    require(type(index["items"]) is list and re.fullmatch("[a-f0-9]{64}", index["base"]), "index")
    data = {}
    for key, kind, date in index["items"]:
        require(key not in data, "index duplicates")
        data[key] = (kind, day(date))
    old = grouped(data, was)
    # Permit retry after the private save succeeds but publication is interrupted.
    require(published == old or signature(published) == index["base"], "conflicting public revision")
    for key, kind, date in observations:
        require(kind in KINDS and re.fullmatch("[a-f0-9]{64}", key), "invalid observation")
        stamp = day(date)
        require(stamp <= end, "future observation")
        if key in data:
            require(data[key][0] == kind, "reference conflict")
            stamp = max(data[key][1], stamp)
        data[key] = (kind, stamp)
    current = {k:v for k,v in data.items() if (end-v[1]).days < 90}
    public = grouped(current, end)
    if public == old:
        return index, public
    items = [[k, t, d.isoformat()] for k,(t,d) in sorted(current.items())]
    return dict(version=1, through=through, items=items, base=signature(published)), public

