
/* VenzAura Technology. Public totals only. */
(()=>{
'use strict';
if(!['/','/index.html'].includes(location.pathname))return;
function start(){
  const live=document.querySelector('#top #live'),first=live?.querySelector(':scope > .kpis');
  if(!live||!first||!live.querySelector('#rhythm')||!live.querySelector('#days')||document.getElementById('va-combined'))return;
  const tag=(k,c)=>{const el=document.createElement(k);el.className=c;return el};
  const theme=tag('style','vt-style');
  theme.textContent="\nbody.vt{--vt-navy:#113f59;--vt-ink:#0d2e40;--vt-green:#01dc82;--vt-tonal:#e9fff5;background:#f4f8fa;color:#122f41;overflow-x:clip}\n.vt :is(#main,header.nav,footer) .wrap{max-width:1280px;width:92%;margin-inline:auto;padding-inline:0}\n.vt header.nav{border-bottom:1px solid #d9e6eb;background:#fff;color:#133a50;backdrop-filter:none}\n.vt header.nav .wrap{gap:clamp(12px,1.7vw,32px);min-height:68px}\n.vt header .links{gap:clamp(14px,1.45vw,25px);min-width:0;scrollbar-width:thin}\n.vt header .links a{font-size:14px;letter-spacing:-.15px;color:#284e60;font-weight:500;white-space:nowrap}\n.vt header .links a:hover{color:#006a50}\n.vt header .links .labtab{background:#e9fff5;color:#035b44;border:1px solid #b4eed4;padding:7px 11px;border-radius:9px}\n.vt header .mode button[aria-pressed=true]{background:var(--vt-navy);color:white}\n.vt #top.hero{position:relative;background:#f4f8fa;padding:0 0 38px;isolation:isolate;overflow:visible}\n.vt #top.hero:before,.vt #top.hero:after{display:none}\n.vt #live{scroll-margin-top:75px;position:relative;padding-top:0}\n.vt #live>:is(.eyebrow,h1,.lede,.cta,.privacy){display:none!important}\n.vt #live.vt-ready>:is(.kpis,.live,.digest){position:absolute!important;top:0;left:0;pointer-events:none!important;visibility:hidden!important;overflow:hidden!important;width:100%!important;height:1px!important}\n.vt .vt-hero{position:relative;isolation:isolate;display:grid;align-content:center;min-height:300px;padding:40px 0 42px;gap:14px;color:#fff}\n.vt .vt-hero:before{position:absolute;content:\"\";inset:0 calc(50% - 50vw);background:radial-gradient(66% 165% at 84% 40%,#125657 0%,#113f59 44%,#0a2b43 91%);z-index:-2}\n.vt .vt-hero .vt-art{position:absolute;right:0;top:0;width:48%;height:100%;z-index:-1;display:block;pointer-events:none}\n.vt .vt-hero .vt-kicker{font:600 11px/1.4 ui-monospace,monospace;text-transform:uppercase;letter-spacing:1.8px;color:#97efcd;display:flex;align-items:center;gap:10px}\n.vt .vt-kicker:before{content:\"\";width:21px;height:2px;background:#01dc82}\n.vt .vt-hero h1{font-family:inherit;font-weight:700;font-size:clamp(38px,4.4vw,65px);line-height:1.04;letter-spacing:-.053em;margin:0;max-width:80%;color:white}\n.vt .vt-hero h1 span{color:#47efa4}\n.vt .vt-blurb{font-size:clamp(15px,1.25vw,18px);max-width:min(55%,650px);color:#d6e7ef;line-height:1.52;margin:0;text-wrap:pretty}\n.vt .vt-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:7px}\n.vt .vt-ctas a{display:inline-flex;align-items:center;gap:16px;justify-content:center;padding:12px 19px;border:1px solid #86aaba;border-radius:9px;color:white;line-height:1.3;font-size:14px;font-weight:600;transition:background .15s;text-decoration:none}\n.vt .vt-ctas a:first-child{border-color:#01dc82;background:#01dc82;color:#062e31}\n.vt .vt-ctas a:hover{background:#fff;border-color:#fff;color:#113f59}\n.vt .vt-ctas a:last-child{border-color:transparent;padding-inline:6px;gap:6px}\n.vt .vt-ctas a:last-child:hover{background:none;color:#57ffbf}\n.vt #main .block{padding-block:clamp(44px,5vw,82px);border-top:1px solid #dfe8ed;background:#fff;scroll-margin-top:65px}\n.vt #main :is(#platforms,#about){background:#f3f8fa}\n.vt #main .big{font:inherit;font-weight:700;font-size:clamp(30px,3.2vw,49px);line-height:1.13;letter-spacing:-.045em;color:#113f59;margin-block:8px 14px;text-wrap:balance}\n.vt #main .big em{font-family:inherit;color:#087358;font-style:normal}\n.vt #main .kicker{color:#087158;letter-spacing:1.4px}\n.vt #main .block .intro{max-width:65ch;color:#496476;line-height:1.62}\n.vt #main .block .card,.vt #links>*{background:#fff;border:1px solid #d8e5eb;border-radius:17px;box-shadow:0 5px 12px #103d5807}\n.vt #main .block .card h3,.vt #links h3{font-family:inherit;color:#113f59;font-size:21px;letter-spacing:-.03em;font-weight:700}\n.vt #main .block .card:is(.plat,.svc){border-top:3px solid #0bb684}\n.vt #links a:focus-visible,.vt #links a:hover{outline:2px solid #06936e;outline-offset:1px}\n.vt #main .block .card .btn.primary,.vt #contact-form button[type=submit]{background:#113f59;color:#fff;border-radius:10px}\n.vt #contact-form :is(input,textarea,select):focus-visible{outline:3px solid #098369;outline-offset:2px}\n.vt #contact-form label{color:#13394b}\n.vt .vt-search{display:flex;align-items:center;gap:12px;justify-content:space-between;margin:18px 0 14px}\n.vt .vt-search input{width:min(355px,74%);max-width:100%;font:inherit;font-size:15px;padding:11px 15px;border:1px solid #bad0db;background:white;border-radius:9px;color:#113f59}\n.vt .vt-search output{font-size:14px;color:#406071}\n.vt #links>.vt-off{display:none!important}\n.vt .vt-original{background:white;border:1px solid #bcd2df;border-radius:9px;padding:9px 15px;font:inherit;color:#113f59;font-size:14px;cursor:pointer;margin-top:18px}\n.vt .vt-original[hidden],.vt #va-combined[hidden]{display:none!important}\n.vt .vt-err{font-size:14px;padding:12px;background:#fff4d7;color:#693f07;margin:14px 0;border-radius:10px}\n.vt #va-combined{display:block;position:relative;scroll-margin-top:80px}\n@media(min-width:1080px) and (max-width:1350px){.vt header .links{gap:12px}.vt header .links a{font-size:13px}.vt header.nav .wrap{gap:14px}}\n@media(max-width:1050px){.vt .vt-hero .vt-art{width:37%;right:-2%}.vt .vt-blurb{max-width:64%}.vt .vt-hero{min-height:275px}.vt header.nav .wrap{min-height:60px}}\n@media(max-width:760px){.vt .vt-hero{padding:29px 0 30px;gap:12px;min-height:0}.vt .vt-hero h1{font-size:clamp(34px,7.8vw,49px);max-width:85%;text-wrap:balance}.vt .vt-art{opacity:.48}.vt .vt-hero .vt-art{right:-4%;width:48%;height:144px;top:16px}.vt .vt-blurb{max-width:100%;font-size:15px}.vt .vt-ctas a{font-size:13px;gap:7px;padding:11px 13px}.vt .vt-ctas{gap:10px;margin-top:4px}.vt .vt-ctas a:last-child{display:none}.vt .vt-hero .vt-kicker{font-size:10px}.vt .vt-search input{font-size:16px}.vt header .links{gap:17px}}\n@media(max-width:380px){.vt .vt-ctas a{font-size:12px;padding:10px}}\n\n\n@media(max-width:380px){.vt .vt-hero .vt-kicker{font-size:9px;letter-spacing:1px}}\n.vt .vt-search[hidden]{display:none!important}.vt .vt-hero h1 span{font-style:normal;font-family:inherit}\n";
  document.head.append(theme);
  if(!theme.sheet)return;
  const hero=tag('div','vt-hero');
  hero.innerHTML="<svg class=\"vt-art\" viewBox=\"0 0 560 310\" fill=\"none\" aria-hidden=\"true\"><defs><linearGradient id=\"vt-fill\" x1=\".1\" y1=\".05\" x2=\".6\" y2=\".98\"><stop stop-color=\"#99ffce\"/><stop offset=\".46\" stop-color=\"#06df91\"/><stop offset=\"1\" stop-color=\"#048f7a\"/></linearGradient><pattern id=\"vt-grid\" width=\"24\" height=\"24\" patternUnits=\"userSpaceOnUse\"><circle cx=\"2\" cy=\"2\" r=\"1\" fill=\"#7affa9\" opacity=\".3\"/></pattern><linearGradient id=\"vt-edge\"><stop stop-color=\"#79ffc8\" stop-opacity=\"0\"/><stop offset=\".58\" stop-color=\"#79ffc8\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#9affd3\" stop-opacity=\"0\"/></linearGradient><g id=\"vt-symbol\"><polygon points=\"1900 1452.26 1550.44 1452.26 1330.54 943.23 1112.65 1452.26 764.98 1452.26 1329.86 132.55 1900 1452.26\"/><polygon points=\"887.22 133.09 669.46 641.98 449.69 133.09 100 133.09 670.14 1452.8 1235.02 133.09 887.22 133.09\"/></g></defs><rect x=\"83\" width=\"450\" height=\"310\" fill=\"url(#vt-grid)\"/><g stroke=\"url(#vt-edge)\" stroke-width=\"1\"><path d=\"M-22 270 C136 260,189 55,330 120 S516 281,610 71\"/><path d=\"M-22 275 C136 266,189 68,330 124 S516 274,610 67\"/><path d=\"M-22 280 C136 272,189 81,330 128 S516 267,610 63\"/><path d=\"M-22 285 C136 278,189 94,330 132 S516 260,610 59\"/><path d=\"M-22 290 C136 284,189 107,330 136 S516 253,610 55\"/><path d=\"M-22 295 C136 290,189 120,330 140 S516 246,610 51\"/><path d=\"M-22 300 C136 296,189 133,330 144 S516 239,610 47\"/><path d=\"M-22 305 C136 302,189 146,330 148 S516 232,610 43\"/><path d=\"M-22 310 C136 308,189 159,330 152 S516 225,610 39\"/><path d=\"M-22 315 C136 314,189 172,330 156 S516 218,610 35\"/><path d=\"M-22 320 C136 320,189 185,330 160 S516 211,610 31\"/><path d=\"M-22 325 C136 326,189 198,330 164 S516 204,610 27\"/></g><g transform=\"translate(194 24) scale(.148)\"><g stroke=\"#7bffd9\" stroke-width=\"6\"><use href=\"#vt-symbol\" transform=\"translate(243 243)\" opacity=\"0.08900000000000008\"/><use href=\"#vt-symbol\" transform=\"translate(216 216)\" opacity=\"0.14800000000000002\"/><use href=\"#vt-symbol\" transform=\"translate(189 189)\" opacity=\"0.20700000000000002\"/><use href=\"#vt-symbol\" transform=\"translate(162 162)\" opacity=\"0.266\"/><use href=\"#vt-symbol\" transform=\"translate(135 135)\" opacity=\"0.325\"/><use href=\"#vt-symbol\" transform=\"translate(108 108)\" opacity=\"0.384\"/><use href=\"#vt-symbol\" transform=\"translate(81 81)\" opacity=\"0.443\"/><use href=\"#vt-symbol\" transform=\"translate(54 54)\" opacity=\"0.502\"/><use href=\"#vt-symbol\" transform=\"translate(27 27)\" opacity=\"0.5609999999999999\"/></g><use href=\"#vt-symbol\" fill=\"url(#vt-fill)\"/></g></svg><span class=\"vt-kicker\">South Florida &nbsp;/&nbsp; Software engineering</span><h1>Explore what <span>we build.</span></h1><p class=\"vt-blurb\"></p><div class=\"vt-ctas\"><a href=\"#contact\">Start a project <span aria-hidden=\"true\">↗</span></a><a href=\"#projects\">Explore our work</a><a href=\"/stack\">AI Stack Lab <span aria-hidden=\"true\">→</span></a></div>";
  live.prepend(hero);document.body.classList.add('vt');
  const mode=document.querySelector('header .mode');
  function copy(){
    const technical=mode?.querySelector('[aria-pressed=true]')?.textContent.trim().toLowerCase().startsWith('tech');
    hero.querySelector('.vt-blurb').textContent=technical?
    'We build SaaS platforms, native apps and scheduled AI workflows. Explore the activity behind each release, grouped by Eastern calendar day.':
    'We build custom software for our own businesses and our clients, from inventory systems to AI tools that handle repetitive work.'
  }
  copy();if(mode)new MutationObserver(copy).observe(mode,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  const shell=tag('div','');shell.id='va-combined';shell.hidden=true;first.before(shell);
  const ui=shell.attachShadow({mode:'open'});
  ui.innerHTML="<style>:host{--bg:#f4f6f2;--ink:#112f32;--mid:#546968;--line:#dce4df;--base:#d76a43;--bot:#008576;--pale:#e6f3ee;--dark:#103a3a;--muted:#697879;--shadow:0 2px 3px #122a2303,0 5px 14px #1a3d3303}\n*{box-sizing:border-box}.vtboard{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,Arial,sans-serif;font-variant-numeric:tabular-nums}\na{color:inherit;text-decoration:none}button{border:none;background:none;cursor:pointer;color:inherit;padding:0;font:inherit}\n:focus-visible{outline:3px solid #4879db;outline-offset:3px}button,a,summary{touch-action:manipulation}button:active{transform:translateY(1px)}\n.wrap{max-width:1240px;width:92%;margin:auto}header{background:#fff;border-bottom:1px solid var(--line)}.hdr,.brand,nav,.export,.intro,.scope,.eyebrow,.notice,.pair,.cardhead,.legend,.legend button,.under,.key,.mixrow,summary,footer{display:flex;align-items:center}\n.hdr{height:71px;justify-content:space-between}.brand{gap:7px;font-size:21px;font-weight:700;line-height:1;letter-spacing:-1px}.brand small{display:block;font-size:8px;letter-spacing:2.8px;color:var(--bot);padding:5px 0 0 1px}\nnav{height:100%;gap:35px;font-size:14px;color:var(--mid)}nav a{display:grid;place-items:center;height:100%;border-bottom:3px solid transparent;padding-top:3px}nav a[aria-current],nav a:hover{border-color:var(--bot);color:var(--dark);font-weight:700}\n.export{font-size:13px;font-weight:700;gap:8px;border:1px solid #cad6d1;border-radius:9px;padding:9px 14px}.export:hover,.plain:hover{background:var(--pale)}\n.ico{width:18px;height:18px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}\n.intro,.scope,.cardhead,.under,footer{justify-content:space-between;gap:15px}.intro{padding-top:34px;align-items:flex-end}.eyebrow{font-size:11px;font-weight:700;letter-spacing:1.45px;color:#366664;gap:10px}.eyebrow b{display:block;width:7px;height:7px;border-radius:50%;background:#55877b}.eyebrow i{height:11px;width:1px;background:#adc5ba}.eyebrow span{letter-spacing:1px;text-transform:uppercase}\nh1,h2,h3,p{margin:0}h1{font-size:clamp(42px,4.3vw,60px);line-height:1.14;letter-spacing:-2.9px;margin-top:7px}em{font-family:Fraunces,Georgia,serif;font-weight:400;color:#01776b;letter-spacing:-2.8px}h2{font-size:21px;line-height:1.25;letter-spacing:-.7px}\n.controls{text-align:right}.controls span{display:block;color:var(--mid);font-size:13px;margin-top:5px}#period{display:inline-flex;gap:3px;background:#fff;border:1px solid var(--line);box-shadow:var(--shadow);padding:4px;border-radius:11px}#period button{border-radius:7px;font-size:13px;font-weight:700;padding:7px 16px}#period button[aria-pressed=true]{background:var(--ink);color:white}#period button[aria-pressed=false]:hover{background:#e7edeb}\n.scope{color:var(--mid);margin:9px 0 23px}.notice{gap:7px;font-size:12px;font-weight:700;color:#79521c;white-space:nowrap}.notice span{height:7px;width:7px;border-radius:50%;background:#cc831b}.notice b{font-size:14px}\n#kpis{display:grid;gap:13px;grid-template-columns:repeat(5,minmax(0,1fr));margin-bottom:17px}.card,.metric{background:#fff;border:1px solid var(--line);border-radius:17px;box-shadow:var(--shadow);min-width:0}\n.metric{position:relative;text-align:left;padding:16px 18px;color:var(--mid);transition:background .15s,border-color .15s}.metric:hover{border-color:var(--bot)}.metric[aria-pressed=true]{background:#ebf7f1;box-shadow:0 0 0 1px #098371 inset;border-color:#098371}.mlabel{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:#365052}.metric[aria-pressed=true] .mlabel{color:#006f62}.micon{display:flex;align-items:center;justify-content:center;border-radius:8px;width:29px;height:29px;background:color-mix(in srgb,var(--color) 11%,white);color:var(--color)}.micon .ico{width:17px;height:17px}\n.mval{display:flex;align-items:flex-end;justify-content:space-between;gap:3px;margin-top:11px}.mval strong{font-size:39px;letter-spacing:-1.9px;line-height:1;color:var(--ink)}.spark{width:47%;height:33px;overflow:visible;margin-bottom:2px}.msub{font-size:12px;display:block;margin-top:8px;line-height:1.25}\n.pair{display:grid;grid-template-columns:minmax(0,1.98fr) minmax(315px,1fr);gap:17px;align-items:stretch;margin-bottom:17px}.card{padding:23px 25px}.cardhead{align-items:flex-start}p{font-size:13px;color:var(--mid);line-height:1.5;margin-top:5px}.plain{display:flex;border:1px solid var(--line);padding:8px;border-radius:9px;align-items:center;justify-content:center;color:var(--mid)}.legend{gap:20px;margin-top:17px;font-size:13px}.legend button,.slabel{display:flex;align-items:center;gap:7px}.dot{width:10px;height:10px;border-radius:3px;display:inline-block;flex-shrink:0}.legend button[aria-pressed=false]{opacity:.62;text-decoration:line-through}.legend strong{font-size:13px}.legend span.tip{font-size:11px;color:var(--mid);margin-left:auto}\n.graph{display:flex;flex-direction:column}#plot{position:relative;height:209px;margin:17px 0 10px;flex:1;min-height:209px}#plot svg{display:block;width:100%;height:100%;position:absolute;inset:0;overflow:visible}#plot text{font:11px system-ui,Arial,sans-serif;fill:#5f7372}#plot .hit{fill:transparent;cursor:pointer;outline:none}#plot .hit:hover,#plot .hit:focus{fill:#08423d10}#plot .hit:focus-visible{stroke:#127d77;stroke-width:1.2}.under{border-top:1px solid var(--line);padding-top:14px;flex-wrap:wrap;font-size:13px;line-height:1.4;min-height:36px}.under b{font-size:14px}.under .slabel{gap:6px}.under .selvalues{display:flex;align-items:center;gap:17px;flex-wrap:wrap}.under .daytotal{color:var(--mid);margin-left:5px}.under .daytotal strong{color:var(--ink)}\n.mix{color:#fff;background:var(--dark);border-color:#113c39;position:relative;overflow:hidden;display:flex;flex-direction:column}.mix:after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 88% 40%,#1e6b5b66,transparent 54%)}.mix>*{z-index:1}.mix p{color:#b0d0c9}.mix .ico{color:#b6d7cd;width:23px;height:23px}\n#ring{position:relative;display:grid;place-items:center;min-height:188px;flex:1;margin:5px 0}#ring svg{width:196px;height:196px;display:block}.center{position:absolute;display:grid;text-align:center;gap:3px;line-height:1.1}.center strong{font-size:41px;letter-spacing:-1.9px}.center small{font-size:12px;color:#bddbd3}.mixrow{padding:11px 0 9px;border-top:1px solid #ffffff26;font-size:14px;justify-content:space-between;gap:12px}.mixrow:last-child{padding-bottom:0}.mixrow .slabel{gap:9px;flex:1}.mixrow b{font-size:17px}.mixrow .pc{text-align:right;font-size:13px;color:#b8d4cf;min-width:54px}\n.matrix{margin-bottom:17px}.key{font-size:12px;gap:4px;white-space:nowrap;color:var(--mid);padding-top:6px}.key span{width:14px;height:14px;border-radius:3px;background:#edf1ef}\n#heat{overflow:auto;margin:17px 0 9px;padding:4px 4px 5px 0}.mgrid{display:grid;gap:4px;align-items:center}.hdate{font-size:11px;white-space:nowrap;color:var(--mid);overflow:visible;padding-bottom:3px}.hname{font-weight:700;font-size:13px;line-height:1.25}.htotal{font-weight:700;text-align:right;font-size:13px}.tile{border-radius:4px;height:24px}.tile:hover,.tile.selected{outline:2px solid #203e3c;outline-offset:1px}.tile:focus-visible{outline:3px solid #405cea}#cellInfo{font-size:13px;color:var(--mid);min-height:20px}\n.secondary{grid-template-columns:1fr 1fr}.stamp{font-size:12px;color:var(--bot);font-weight:700}.arow{display:grid;grid-template-columns:minmax(156px,1fr) 1.35fr 30px;align-items:center;gap:10px;font-size:13px;margin-top:13px}.arow div{height:8px;background:#f0f4f1;border-radius:2px;overflow:hidden}.arow div i{display:block;background:#398c80;height:100%}.arow b{text-align:right}.textbtn{display:inline-block;font-size:13px;font-weight:700;color:#006e61;margin-top:19px}.textbtn:hover{text-decoration:underline}.coverage h3,#audit h3{font-size:15px;margin-top:15px}\n.coverage p{margin-top:2px}details{margin-bottom:14px}summary{cursor:pointer;list-style:none;gap:15px}summary::-webkit-details-marker{display:none}summary:after{content:'+';font-size:22px}details[open] summary:after{content:'−'}summary span:first-child{font-size:19px;font-weight:700;letter-spacing:-.6px;flex:1}summary span+span{font-size:13px;color:var(--mid)}#auditSub{color:#80501e}.scroll{overflow:auto;max-height:490px;margin-top:15px}table{border-collapse:separate;border-spacing:0;width:100%;text-align:right;font-size:13px}th,td{padding:10px 12px;border-bottom:1px solid var(--line);white-space:nowrap}th{background:#edf3ef}thead th{position:sticky;top:0}th:first-child,td:first-child{text-align:left}td.issue{color:#a14416;font-weight:700;background:#fef4eb}footer{font-size:12px;padding:18px 0 34px;color:var(--mid)}:target{scroll-margin:16px}\n@media(max-width:1050px){.wrap{width:94%}.metric{padding:14px 12px}.mlabel{font-size:12px;gap:6px}.micon{width:24px;height:24px}.msub{font-size:11px}.card{padding:20px}.pair{gap:13px;grid-template-columns:minmax(0,1.7fr) minmax(285px,1fr)}.secondary{grid-template-columns:1fr 1fr}.under{gap:6px}.legend{gap:12px}.legend span.tip{display:none}.scope{font-size:14px}#kpis{gap:9px}}\n@media(max-width:860px){.pair{grid-template-columns:1fr}.mix{display:grid;grid-template-columns:1fr 1fr;align-items:center}.mix .cardhead{grid-column:1/-1}.mix #ring{min-height:165px;margin:0}.mix #ring svg{width:160px;height:160px}.mixrow:first-child{border:none}#kpis{grid-template-columns:repeat(6,1fr)}.metric{grid-column:span 2;padding:13px 16px}.metric:nth-child(-n+2){grid-column:span 3}.mval strong{font-size:33px}.msub{font-size:12px}.mlabel{font-size:13px}.spark{max-width:118px}.scope{align-items:flex-start;flex-direction:column;gap:5px}.intro{padding-top:25px}nav{gap:16px}.controls{flex-shrink:0}.controls span{font-size:12px}#period button{padding:6px 10px}.card{padding:20px}h1{font-size:40px;letter-spacing:-1.8px}em{letter-spacing:-1.5px}}\n@media(max-width:660px){.wrap{width:92%}.hdr{height:62px}.brand{font-size:19px}.brand svg{width:36px}.brand small{font-size:7px}.export{font-size:12px;padding:7px 11px}nav{display:none}.intro{display:block;padding-top:21px}.eyebrow{font-size:10px}.controls{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:14px}.controls span{margin:0;font-size:11px}.scope{font-size:13px;line-height:1.35;margin:12px 0 15px}.scope>span{display:none}#period{padding:3px;gap:1px}#period button{font-size:12px;padding:6px 9px}.notice{font-size:12px}h1{font-size:clamp(30px,8.8vw,41px);letter-spacing:-1.7px}.metric{padding:12px 11px;border-radius:12px}.mlabel{font-size:12px;gap:6px}.mval strong{font-size:31px}.metric:nth-child(n+3) .micon,.metric:nth-child(n+3) .spark{display:none}.metric:nth-child(n+3) .mval{margin:6px 0}.metric:nth-child(n+3) .mval strong{font-size:25px}.mval{margin-top:8px}.msub{font-size:11px;margin-top:5px}.spark{height:26px;width:46%}.micon{width:22px;height:22px}.micon .ico{width:15px}#kpis{gap:7px;margin-bottom:12px}.pair,.matrix{margin-bottom:12px;gap:12px}.card{padding:17px 15px;border-radius:14px}.cardhead{gap:6px}h2{font-size:19px}p{font-size:12px}.legend{margin-top:16px;font-size:12px;gap:16px}#plot{min-height:155px;height:155px;margin-top:15px}.under{padding-top:10px;font-size:12px;display:block}.under b{font-size:13px}.under .selvalues{margin-top:5px;gap:12px}.mix{grid-template-columns:44% 1fr;column-gap:10px}.mix #ring{min-height:125px}.mix #ring svg{width:100%;max-width:142px;height:auto}.mixrow{font-size:12px;gap:7px}.mixrow b{font-size:14px}.mixrow .pc{min-width:37px;font-size:11px}.mixrow .slabel{gap:5px}.center strong{font-size:28px}.center small{font-size:10px}.matrix .cardhead{display:block}.key{margin-top:4px}.arow{grid-template-columns:147px 1fr 21px;font-size:12px}.hname{font-size:12px}.tile{height:26px}.matrix #heat{margin-top:9px}summary span:first-child{font-size:17px}summary span+span{font-size:11px}footer{display:block}footer span{display:block}th,td{padding:8px}#areaCount{font-size:11px}.notice b{font-size:13px}}\n@media(max-width:395px){.metric{padding:10px 8px}.msub{font-size:10px}.mlabel{font-size:11px}#period button{padding:6px}.controls span{font-size:10px}.mix{grid-template-columns:40% 1fr}.mixrow{gap:4px}.mixrow .pc{min-width:31px}.center small{font-size:9px}.center strong{font-size:24px}.mix .dot{width:8px;height:8px}}\n.hname{position:sticky;left:0;background:white;z-index:2;box-shadow:5px 0 0 white;height:100%;display:flex;align-items:center}.mgrid>i:first-child{position:sticky;left:0;background:white;box-shadow:5px 0 0 white;height:100%;z-index:2}\n.stamp{white-space:nowrap}.htotal,.hdate:last-of-type{background:white}.scroll th:first-child,.scroll td:first-child{position:sticky;left:0;z-index:2}.scroll td:first-child{background:white}.scroll thead th:first-child{z-index:3}\n@media(max-width:370px){#period button{white-space:nowrap;font-size:11px;padding:6px 5px}.mlabel{letter-spacing:-.25px}.metric:nth-child(n+3) .mlabel{min-height:28px;align-items:flex-start}.controls span{max-width:112px}.msub{font-size:10px}.hname{font-size:11px}.card{padding:15px 12px}}\n.mgrid>i:first-child,.hname{box-shadow:7px 0 0 white}.hdate{max-width:none}.mgrid .hname{z-index:4}.hdate{line-height:17px}.hdate:last-of-type{position:relative}.htotal{background:#fff}\n.htotal,.mgrid .totalhead{position:sticky;right:0;z-index:3;align-self:stretch;display:grid;align-items:center;text-align:right;background:white;box-shadow:-4px 0 0 white}\n\n:host{display:block;--ink:#112f43;--dark:#10384f;--bot:#047355;--line:#dbe6eb;--mid:#526778;--pale:#e9fff5}\n#overview{width:100%;max-width:none;color:var(--ink);background:transparent;font:15px/1.45 system-ui,Arial,sans-serif;text-align:left;font-variant-numeric:tabular-nums}\n#overview .intro{align-items:center;padding-top:30px}#overview .intro h2{font-size:clamp(26px,2.6vw,36px);letter-spacing:-.046em;font-weight:730}\n.scope{align-items:center;margin:11px 0 17px;gap:9px;flex-wrap:wrap}\n.scope p{font-size:13px;line-height:1.5}.notice{font-size:13px}\n.ctl,.tools,.notice,.feed{display:flex;align-items:center;gap:12px}\n.tools{justify-content:space-between;flex-wrap:wrap;margin:17px 0;gap:9px}\n.tools button{padding:9px 12px;background:white;border:1px solid var(--line);font-size:13px;color:var(--ink);border-radius:9px;font-weight:600}\n.tools button:hover,.export:hover{background:var(--pale)}\n.tools button:disabled{opacity:.7}.feed{font-size:13px;color:#426373;gap:7px}\n.feed i{width:7px;height:7px;border-radius:50%;background:#008965}.feed.warn i{background:#b0730f}\n.controls span{font-size:13px}.export{font-size:13px;padding:8px 14px;background:white}\n.mix{background:linear-gradient(128deg,#0c334b,#113f59);border:none}.mix:after{background:radial-gradient(circle at 100% 52%,#097d793d,transparent 67%)}\n#overview .mix p,.center small,.mixrow .pc{color:#c3dfe9}\n.metric[aria-pressed=true]{background:#e9fff5;box-shadow:0 0 0 1px #087f66 inset}\n.card,.metric{border-radius:15px}.metric{font-size:14px}.mval strong{font-size:38px}.msub{font-size:13px}.mlabel{font-size:14px}\ndetails{scroll-margin-top:100px}#overview .under,#overview .hname,#overview .htotal{font-size:13px}\n@media(max-width:1080px){.metric{padding:13px 11px}.msub,.mlabel{font-size:12px}.scope{font-size:12px}.mval strong{font-size:33px}}\n@media(max-width:660px){.scope{display:flex;align-items:flex-start;gap:6px;margin-top:9px}.scope p,.notice,.feed{font-size:12px}.scope .notice{gap:6px}.mval strong{font-size:29px}.mlabel{font-size:12px}.msub{font-size:11px}#overview .intro{padding-top:21px}.controls{margin-top:12px}.controls span{font-size:11px}#overview .under,#overview .hname,#overview .htotal{font-size:12px}.tools button{font-size:12px;padding:8px 10px}.tools .ctl{gap:6px}.feed{flex-wrap:wrap}.export .ico{height:15px;width:15px}.export{gap:5px}}\n@media(max-width:395px){.mlabel{font-size:11px}.metric{padding:10px 8px}.msub{font-size:10px}}\n\n#overview #kpis .metric[aria-pressed=true]{background:linear-gradient(150deg,#fff,color-mix(in srgb,var(--color) 10%,white));border-color:var(--color);box-shadow:0 2px 0 var(--color),0 9px 24px -13px color-mix(in srgb,var(--color) 60%,transparent)}\n#overview #kpis .metric[aria-pressed=true] .mlabel{color:color-mix(in srgb,var(--color) 75%,#082337)}\n#overview .matrix{container-type:inline-size}\n#overview .matrix .key{align-items:center;gap:7px;line-height:18px;font-size:12px}\n#overview .matrix .key span{background:#edf1f4;border-radius:4px;box-shadow:inset 0 0 0 1px #152d410a}\n#overview .matrix #heat{scrollbar-width:thin;scrollbar-color:#bccdd8 transparent;margin-block:14px 12px;overscroll-behavior-x:contain;scroll-padding-inline:146px 61px;padding:4px 0 8px}\n#overview .mgrid{row-gap:6px}\n#overview .mgrid .hname{gap:8px;letter-spacing:-.018em;box-shadow:4px 0 0 white;font-size:13px}\n#overview .rowmark{display:grid;place-items:center;flex-shrink:0;background:var(--row);color:#fff;width:20px;height:20px;border-radius:6px}\n#overview .rowmark .ico{width:14px;height:14px;stroke-width:1.9}\n#overview .mgrid .hdate{font-size:11px;letter-spacing:-.025em}\n#overview .mgrid .htotal{color:color-mix(in srgb,var(--row) 77%,#07192a);font-weight:750}\n#overview .matrix .tile{height:27px;min-width:0;border-radius:5px;box-shadow:inset 0 1px 0 #fff3,inset 0 -1px 1px #122d3d0d}\n#overview .matrix .tile:is(:hover,:focus-visible,.selected){outline:2px solid color-mix(in srgb,var(--row) 84%,#0c1922);outline-offset:1px;position:relative;z-index:1}\n#overview .matrix .tile:focus-visible{outline:3px solid #142e45}\n#overview #cellInfo{padding:14px 0 0;border-top:1px solid #e2e9ee;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;line-height:1.45;font-size:12px;color:#354e60}\n#cellInfo time{color:#102f40;font-weight:700;margin-right:auto;font-size:13px}\n#cellInfo .daily-item{display:flex;gap:6px;align-items:center;white-space:nowrap}\n#cellInfo .daily-item:before{content:\"\";background:var(--row);border-radius:50%;width:9px;height:9px}\n#cellInfo .daily-item b{color:#0f2c41;font-size:14px;font-weight:750}\n@container(max-width:950px){#overview #cellInfo time{width:100%;margin:0}#overview #cellInfo{justify-content:space-between;gap:7px 12px}}\n@container(max-width:740px){#overview #cellInfo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 18px}#overview #cellInfo time{grid-column:1/-1}#overview #cellInfo b{margin-left:auto}}\n@container(max-width:352px){#overview #cellInfo{grid-template-columns:1fr;gap:6px}}\n@media(max-width:659px){#overview .matrix #heat{scroll-padding-inline:113px 43px}#overview .mgrid .hname{font-size:11px;gap:4px}#overview .rowmark{width:17px;height:17px;border-radius:5px}#overview .rowmark .ico{width:12px;height:12px}#overview .matrix .tile{height:30px}}\n@media(forced-colors:active){#overview .matrix .tile{border:1px solid ButtonText}#overview .matrix .tile:not([data-count=\"0\"]){background:Highlight!important;forced-color-adjust:none}}\n</style><div id=\"overview\" class=\"vtboard\"><div class=\"intro\"><h2>Engineering activity</h2><div class=\"controls\"><div id=\"period\" role=\"group\" aria-label=\"Calendar range\"><button data-range=\"7\">7 days</button><button data-range=\"30\">30 days</button><button data-range=\"90\">90 days</button></div><span id=\"dates\"></span></div></div><div class=\"scope\"><p id=\"stamps\"></p><a class=\"notice\" href=\"#quality\"><span></span><b id=\"statusFlag\">Partial ChatGPT history</b></a></div><section id=\"kpis\" aria-label=\"Choose a metric for the daily chart\"></section><div class=\"pair\"><section class=\"card graph\"><div class=\"cardhead\"><div><h2 id=\"chartTitle\">Daily conversations</h2><p id=\"chartNote\"></p></div><button class=\"plain\" id=\"showTable\" aria-label=\"Show daily table\" title=\"Show daily table\"><svg class=\"ico\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M3 15h18M10 10v10\"/></svg></button></div><div class=\"legend\" id=\"legend\"></div><div id=\"plot\" role=\"group\" aria-label=\"Daily bar chart. Use the arrow keys to inspect each day.\"></div><div class=\"under\" id=\"inspect\" aria-live=\"polite\"></div></section><section class=\"card mix\"><div class=\"cardhead\"><div><h2 id=\"mixTitle\">Source breakdown</h2><p id=\"mixLabel\"></p></div><svg class=\"ico\" viewBox=\"0 0 24 24\"><path d=\"M19 13a8 8 0 1 1-9-9v9Z\"/><path d=\"M14 2v7h7a8 8 0 0 0-7-7Z\"/></svg></div><div id=\"ring\"></div><div id=\"mixRows\"></div></section></div><section class=\"card matrix\" aria-labelledby=\"matrixTitle\"><div class=\"cardhead\"><div><h2 id=\"matrixTitle\">Activity calendar</h2><p>Darker shades mean more activity within each row. Select a day to see all five counts.</p></div><div class=\"key\"><span aria-hidden=\"true\"></span>None recorded</div></div><div id=\"heat\"></div><div id=\"cellInfo\" aria-live=\"polite\" aria-atomic=\"true\"></div></section><div class=\"pair secondary\"><section class=\"card areas\"><div class=\"cardhead\"><div><h2>Work by area</h2><p>Original dashboard only · Fixed 90-day view</p></div><div class=\"stamp\" id=\"areaCount\"></div></div><div id=\"areaList\"></div><button id=\"expand\" aria-expanded=\"false\" class=\"textbtn\">Show all areas</button></section><section class=\"card coverage\"><h2>What’s included</h2><div id=\"coverage\"></div><a class=\"textbtn\" href=\"#quality\">Review the checks</a></section></div><details id=\"details\" class=\"card\"><summary><span>Daily data</span><span id=\"dataSub\"></span></summary><p>One row per calendar day. A dash means no ChatGPT record was identified. Days without records may have incomplete coverage.</p><div class=\"scroll\"><table id=\"daily\"></table></div></details><details id=\"quality\" class=\"card\"><summary><span>Data checks</span><span id=\"auditSub\"></span></summary><div id=\"audit\"></div></details><div class=\"tools\"><div class=\"feed\"><i></i><span id=\"feedStatus\" role=\"status\"></span></div><div class=\"ctl\"><button id=\"raw\">Original view</button><button id=\"refresh\">Refresh</button><button class=\"export\" id=\"export\"><svg viewBox=\"0 0 24 24\" class=\"ico\"><path d=\"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5\"/></svg>Export CSV</button></div></div><p style=\"font-size:13px;color:#476476\">Only daily ChatGPT totals are shared here. Conversations, filenames and client details stay private.</p></div>";
  if(!ui.querySelector('style')?.sheet){shell.remove();return}
  const backup=tag('button','vt-original');backup.type='button';backup.hidden=true;
  backup.textContent='Return to combined dashboard';shell.before(backup);
  const note=tag('p','vt-err');note.setAttribute('role','status');note.hidden=true;backup.before(note);
  function original(manual){
    live.classList.remove('vt-ready');shell.hidden=true;backup.hidden=!manual;
    if(!manual){note.hidden=false;note.textContent='The combined view could not verify the latest counts. Showing the original dashboard.'}
    window.dispatchEvent(new Event('resize'))
  }
  const links=document.querySelector('#projects #links');
  if(links){
    const bar=tag('div','vt-search');
    bar.innerHTML='<input aria-label="Search projects" placeholder="Search projects" type="search" maxlength="80"><output aria-live="polite"></output>';
    links.before(bar);
    const box=bar.firstElementChild;
    const filterCards=()=>{
      const q=box.value.toLowerCase().trim(),cards=[...links.children].filter(x=>x.querySelector('h3')||x.matches('a'));
      let hits=0;
      for(const el of cards){
        const visible=el.textContent.toLowerCase().includes(q);
        el.classList.toggle('vt-off',!visible);if(visible)hits++
      }
      bar.hidden=!cards.length;bar.lastElementChild.textContent=q?hits+' of '+cards.length:cards.length+' projects'
    };
    box.oninput=filterCards;box.onkeydown=e=>{if(e.key==='Escape'){box.value='';filterCards()}};
    filterCards();new MutationObserver(filterCards).observe(links,{childList:true})
  }
  const initial={"version":1,"coverage":"partial","through":"2026-12-28","rows":[["2026-12-16",1,1],["2026-12-18",0,1],["2026-12-20",2,2],["2026-12-21",0,3],["2026-12-22",1,1],["2026-12-23",2,0],["2026-12-25",1,0],["2026-12-28",1,4]],"totals":[8,12]};
  const AREA_NAMES=["Commerce & inventory", "Research & one-offs", "Education platform", "AI education", "Games", "SaaS products", "AI tooling", "Client projects", "Automation", "Community service", "Other", "Consulting"];

const TZ='America/New_York',DAY=86400000;
const DATE=new Intl.DateTimeFormat('sv-SE',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'});
const et=(t)=>DATE.format(new Date(t)), iso=(ms)=>new Date(ms).toISOString().slice(0,10);
const shift=(d,n)=>iso(Date.parse(d+'T00:00Z')+n*DAY);
const K=['threads','artifacts','runs','code','files'];
const MAP=new Map([['conversation','threads'],['build','artifacts'],['automation','runs'],['code','code'],['file','files']]);
const fields=['conversations30','builds30','automation30','code30','files30'];
function check(ok,why='invalid_source'){if(!ok)throw new Error(why)}
function count(x){check(Number.isSafeInteger(x)&&x>=0&&x<=10000000);return x}
function instant(s){
  check(typeof s==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d{1,9})?)?(Z|[+-]\d\d:\d\d)$/.test(s));
  check(iso(Date.parse(s.slice(0,10)+'T00:00Z'))===s.slice(0,10));const t=Date.parse(s);check(Number.isFinite(t));return t
}
function pulse(raw,now){
  check(raw.window_days===90&&Array.isArray(raw.events)&&raw.events.length>0&&raw.events.length<75000);
  const generated=instant(raw.generated_at);
  check(generated<=now+600000&&now-generated<=36*3600000,'old_feed');
  const areas={},recent={}, events=[]; const rolling=[0,0,0,0,0], weekly=[0,0,0,0,0];
  for(const row of raw.events){
    const k=MAP.get(row.k),i=K.indexOf(k),t=instant(row.t);
    check(k&&t<=generated+3600000&&generated-t<=91*DAY);
    if(t>=generated-30*DAY)rolling[i]++;
    if(t>=now-7*DAY)weekly[i]++;
    if(row.a!==undefined){
      check(AREA_NAMES.includes(row.a));areas[row.a]=(areas[row.a]||0)+1;
      if(t>=generated-30*DAY)recent[row.a]=(recent[row.a]||0)+1
    }
    events.push([et(t),k])
  }
  check(Array.isArray(raw.areas)&&raw.areas.length===count(raw.totals.areas)&&Object.keys(areas).length===raw.areas.length);
  check(new Set(raw.areas.map(a=>a.name)).size===raw.areas.length);
  for(const a of raw.areas)check(areas[a.name]===count(a.n90)&&(recent[a.name]||0)===count(a.n30),'area_mismatch');
  for(let i=0;i<5;i++)check(rolling[i]===count(raw.totals[fields[i]]),'summary_mismatch');
  return {events,areas,generated,rolling,weekly,online:count(raw.totals.sites)}
}
async function publicFeed(now){
  const req=await fetch('/pulse.json',{redirect:'error',credentials:'omit',cache:'no-store',headers:{Accept:'application/json'},signal:AbortSignal.timeout(9500)});
  check(req.ok&&Number(req.headers.get('content-length'))<4500000,'fetch_failed');
  const text=await req.text();check(text.length<=4500000);
  return pulse(JSON.parse(text),now)
}
function assemble(feed,chat,now){
  const end=et(now),start=shift(end,-89);
  const dates=new Map(Array.from({length:90},(_,i)=>[shift(start,i),i]));
  const counters=ks=>Object.fromEntries(ks.map(k=>[k,Array(90).fill(0)]));
  const series=counters(K),extra=counters(K.slice(0,2));
  for(const [d,k] of feed.events)if(dates.has(d))series[k][dates.get(d)]++;
  for(const [k,d] of chat)if(dates.has(d))extra[k][dates.get(d)]++;
  const audit=[7,30].flatMap(n=>K.map((k,j)=>[n,k,(n===7?feed.weekly:feed.rolling)[j],series[k].slice(-n).reduce((a,b)=>a+b,0)]));
  const used=Object.values(series).flat().reduce((a,b)=>a+b,0);
  return {start,end,series,extra,audit,areas:feed.areas,online:feed.online,stamp:feed.generated,now,raw:feed.events.length,used,reviewed:et(now)}
}


  'use strict';
const $=id=>ui.getElementById(id); let D=null;
const keys=['threads','artifacts','runs','code','files'];
const meta={
  threads:['Conversations','AI threads','Daily conversations','Select a bar to see daily counts. The latest day may be incomplete.','#008576','M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-6 4V5a1 1 0 0 1 1-1M8 9h8M8 13h5'],
  artifacts:['Artifacts','Created or updated','Daily artifacts','Claude artifacts and generated ChatGPT engineering files.','#5269b6','m12 2 9 5v10l-9 5-9-5V7Zm0 10L3 7m9 5 9-5m-9 5v10m-4.5-17.5 9 5'],
  runs:['Automations','Recorded runs','Daily automation runs','Logged runs from the existing automation feed.','#966028','M13 2 4 14h7l-1 8 10-13h-8Z'],
  code:['Code activity','Repo-days','Daily repo-days','One repository with commits on one day counts once.','#78509c','m7 6-6 6 6 6m10 0 6-6-6-6M14 4l-4 16'],
  files:['File updates','Drive edits','Daily file updates','File activity from the existing Drive feed.','#35769e','M5 3h9l5 5v13H5ZM13 3v6h6M9 13h6m-6 4h5']
};
const day=i=>new Date(Date.parse(D.start+'T00:00Z')+i*86400000);
const fmt=(d,extra={})=>d.toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',...extra});
const dat=i=>day(i).toISOString().slice(0,10),sum=arr=>arr.reduce((a,b)=>a+b,0);
const nice=n=>n.toLocaleString('en-US');
const delta=(n)=>n>0?'+'+n:n<0?'−'+(-n):'0';
const tint=(color,n)=>`color-mix(in srgb, ${color} ${n}%,white)`;
const dot=color=>`<span class="dot" style="background:${color}"></span>`;
const label=(name,color)=>`<span class="slabel">${dot(color)}${name}</span>`;
const source=(k)=>D.extra[k]?['Claude','ChatGPT']:[({code:'GitHub',runs:'Automation log',files:'Drive'})[k]];
let range=30, metric='threads',filter=-1,chosen=null, expanded=false;
const get=(k,i,s=-1)=>s===0?D.series[k][i]:s===1?(D.extra[k]?.[i]||0):D.series[k][i]+(D.extra[k]?.[i]||0);
const start=()=>90-range;
const indices=()=>Array.from({length:range},(_,j)=>start()+j);
const totals=(k,s=-1)=>sum(indices().map(i=>get(k,i,s)));
const colors=k=>D.extra[k]?['#d76a43','#008576']:[meta[k][4]];
function spark(k){
  const a=indices().map(i=>get(k,i)), max=Math.max(1,...a), w=100/a.length;
  return `<svg class="spark" viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true">${a.map((v,x)=>`<rect x="${x*w}" y="${32-v*30/max}" width="${w*.75}" height="${v*30/max}" rx=".5" fill="${meta[k][4]}" opacity=".83"/>`).join('')}<path d="M0 33H100" stroke="#c9d8cf" stroke-width="1"/></svg>`;
}
function cards(){
  $('kpis').innerHTML=keys.map(k=>{
    const [name,unit,,,c,path]=meta[k];
    return `<button class="metric" data-key="${k}" aria-pressed="${k===metric}" style="--color:${c}" aria-label="${name}, ${totals(k)} ${unit}. Show chart"><span class="mlabel"><span class="micon"><svg class="ico" viewBox="0 0 24 24"><path d="${path}"/></svg></span>${name}</span><span class="mval"><strong>${nice(totals(k))}</strong>${spark(k)}</span><span class="msub">${unit}</span></button>`
  }).join('');
  ui.querySelectorAll('.metric').forEach(btn=>btn.onclick=()=>choose(btn.dataset.key));
}
function choose(k,i=null){
  metric=k;filter=-1;chosen=i;
  ui.querySelectorAll('.metric').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===k));
  ui.querySelectorAll('.tile.selected').forEach(e=>e.classList.remove('selected'));
  dayBreakdown(i??89);chart()
}
function chart(){
  const names=source(metric), cols=colors(metric);
  $('chartTitle').textContent=meta[metric][2]; $('chartNote').textContent=meta[metric][3];
  $('legend').innerHTML=names.map((n,j)=>names.length>1?`<button aria-label="Filter chart to ${n}" aria-pressed="${filter<0||j===filter}" data-index="${j}">${dot(cols[j])}${n} <strong>${nice(totals(metric,j))}</strong></button>`:label(n,cols[j])).join('')+(names.length>1?`<span class="tip">${filter<0?'Select a source to isolate it':'Select again to show both'}</span>`:'');
  $('legend').querySelectorAll('button').forEach(b=>b.onclick=()=>{let j=Number(b.dataset.index);filter=filter===j?-1:j;chosen=null;chart();$('legend').querySelectorAll('button')[j].focus({preventScroll:true})});
  const shown=filter<0?names.map((_,i)=>i):[filter];
  const total=totals(metric,filter);
  $('mixTitle').textContent=names.length===1?'Activity summary':filter<0?'Source breakdown':names[filter]+' activity';
  $('mixLabel').textContent=meta[metric][0]+' · '+range+' days';
  const bright=names.length===1?['#5ce1ba']:['#ff9b6e','#54e1ba'];
  let offset=0;
  const arcs=shown.map(j=>{
    const angle=total?360*totals(metric,j)/total:0;
    const el=angle>0?`<circle cx="104" cy="104" r="84" transform="rotate(${-90+offset} 104 104)" stroke="${bright[j]}" stroke-dasharray="${angle} ${360-angle}" pathLength="360" />`:'';
    offset+=angle;return el;
  }).join('');
  const unit={threads:'conversations',artifacts:'artifacts',runs:'runs',code:'repo-days',files:'file updates'}[metric];
  $('ring').innerHTML=`<svg viewBox="0 0 208 208" fill="none" stroke-width="20" aria-hidden="true"><circle cx="104" cy="104" r="84" stroke="#ffffff18"/>${arcs}</svg><div class="center"><strong>${nice(total)}</strong><small>${total===1?unit.slice(0,-1):unit}</small></div>`;
  $('mixRows').innerHTML=shown.map(j=>`<div class="mixrow">${label(names[j],bright[j])}<b>${nice(totals(metric,j))}</b><span class="pc">${total?(totals(metric,j)*100/total).toFixed(1)+'%':'—'}</span></div>`).join('')+(shown.length===1?`<div class="mixrow"><span class="slabel">Days with records</span><b>${indices().filter(i=>get(metric,i,filter)>0).length}</b><span class="pc">of ${range}</span></div>`:'');
  draw()
}
function draw(){
  const host=$('plot'),w=host.clientWidth,h=host.clientHeight;
  if(!w||!h)return;
  const ids=indices(),names=source(metric),cols=colors(metric);
  const vals=ids.map(i=>get(metric,i,filter));
  const step=Math.max(1,Math.ceil(Math.max(...vals)/5)),max=step*Math.max(2,Math.ceil(Math.max(...vals)/step));
  const left=max>=100?35:23,top=9,bottom=h-27,dx=(w-left-4)/range,bar=Math.min(48,dx*.70),scale=(bottom-top)/max;
  const ticks=range===7?(w<400?3:1):range===30?(w<430?8:5):(w<430?22:14);
  let html=`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="group" aria-label="${meta[metric][2]}">`;
  for(let v=0;v<=max;v+=step){
    const y=bottom-v*scale;
    html+=`<path d="M${left} ${y}H${w-3}" fill="none" stroke="${v?'#dfe7e4':'#cbd7d2'}" stroke-dasharray="${v?'3 4':'0'}"/><text x="${left-9}" y="${y+4}" text-anchor="end">${v}</text>`
  }
  const recent=[...ids].reverse().find(i=>get(metric,i,filter)>0)??89;
  const selected=chosen??recent;
  html+=`<rect id="band" y="${top-4}" height="${bottom-top+6}" width="${dx}" rx="3" fill="#0978650e" />`;
  ids.forEach((i,j)=>{
    const x=left+j*dx+dx/2;
    let y=bottom;
    names.forEach((name,s)=>{
      if(filter>=0&&s!==filter)return;
      const val=get(metric,i,s),dy=val*scale;
      if(val)html+=`<rect data-day="${i}" data-source="${s}" data-count="${val}" fill="${cols[s]}" x="${x-bar/2}" y="${y-dy}" width="${bar}" height="${dy}"/>`;
      y-=dy
    });
    if(j===0||j===range-1||(j%ticks===0&&(range-1-j)*dx>=53)){
      const anchor=j===0&&dx<48?'start':j===range-1&&dx<48?'end':'middle';
      html+=`<text text-anchor="${anchor}" x="${x}" y="${h-5}">${fmt(day(i))}</text>`;
    }
    const title=fmt(day(i))+', '+vals[j]+' total. '+names.map((n,s)=>s===filter||filter<0?n+' '+get(metric,i,s):'').filter(Boolean).join(', ');
    html+=`<rect class="hit" tabindex="${i===selected?'0':'-1'}" role="button" aria-label="${title}" data-day="${i}" x="${x-dx/2}" width="${dx}" y="0" height="${bottom+2}"><title>${title}</title></rect>`;
  });
  host.innerHTML=html+'</svg>';
  const hits=[...host.querySelectorAll('.hit')];
  function inspect(i){
    $('band').setAttribute('x',left+dx*(i-start()));
    const n=get(metric,i,filter);
    $('inspect').innerHTML=`<div><b>${fmt(day(i),{weekday:'short'})}</b><span class="daytotal">· <strong>${nice(n)}</strong> recorded</span></div><div class="selvalues">${names.map((name,s)=>filter>=0&&s!==filter?'':label(name+' '+nice(get(metric,i,s)),cols[s])).join('')}</div>`;
  }
  hits.forEach((b,j)=>{
    b.onpointerenter=()=>inspect(ids[j]);
    b.onclick=b.onfocus=()=>{chosen=ids[j];hits.forEach(el=>el.tabIndex=-1);b.tabIndex=0;inspect(chosen);dayBreakdown(chosen)};
    b.onkeydown=e=>{const k=e.key;const idx={ArrowLeft:j-1,ArrowRight:j+1,Home:0,End:range-1}[k];if(typeof idx==='number'){e.preventDefault();hits[Math.max(0,Math.min(range-1,idx))].focus()}if(k==='Enter'||k===' '){e.preventDefault();b.onclick()}};
  });
  host.onpointerleave=()=>inspect(chosen??recent);
  inspect(selected);
}
function dayBreakdown(i) {
  const title=fmt(day(i),{weekday:'short',year:'numeric'});
  $('cellInfo').innerHTML='<time datetime="'+dat(i)+'">'+title+'</time>'+keys.map(k=>
    `<span class="daily-item" data-key="${k}" style="--row:${meta[k][4]}"><span>${meta[k][0]}</span><b>${nice(get(k,i))}</b></span>`
  ).join('');
}
function calendar(){
  const ids=indices(), compact=innerWidth<660;
  const spacing=range===7?1:range===30?4:7;
  const labelWidth=compact?106:139, totalWidth=compact?36:54, step=range===7?(compact?24:46):28;
  let html=`<div class="mgrid" style="min-width:${labelWidth+totalWidth+4+range*step}px;grid-template-columns:${labelWidth}px repeat(${range},minmax(0,1fr)) ${totalWidth}px"><i aria-hidden="true"></i>`;
  html+=ids.map((i,j)=>`<span class="hdate">${j%spacing===0?(range===7&&compact?day(i).getUTCDate():fmt(day(i))):''}</span>`).join('')+'<span class="hdate totalhead">Total</span>';
  keys.forEach(k=>{
    const [name,,,,c,path]=meta[k];
    const max=Math.max(1,...ids.map(i=>get(k,i)));
    html+=`<span class="hname" style="--row:${c}"><span class="rowmark"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></span>${name}</span>`;
    ids.forEach((i,j)=>{
      const n=get(k,i),desc=fmt(day(i),{year:'numeric'})+' · '+name+' · '+nice(n)+' recorded';
      const strength=n?32+68*n/max:0;
      const fill=n===0?'#edf1f4':n===max?c:tint(c,+strength.toFixed(4));
      html+=`<button type="button" data-k="${k}" data-i="${i}" data-count="${n}" data-color="${c}" class="tile" title="${desc}" aria-label="${desc}" tabindex="${j===range-1?0:-1}" style="--row:${c};background:${fill}"></button>`;
    });
    html+=`<span class="htotal" style="--row:${c}">${nice(totals(k))}</span>`
  });
  const heat=$('heat');
  heat.innerHTML=html+'</div>';
  heat.scrollLeft=heat.scrollWidth;requestAnimationFrame(()=>{heat.scrollLeft=heat.scrollWidth});
  const tiles=[...ui.querySelectorAll('.tile')];
  const reset=()=>dayBreakdown(chosen!=null&&chosen>=start()?chosen:89);
  reset();
  heat.onpointerleave=e=>{if(e.pointerType==='mouse')reset()};
  tiles.forEach((b,j)=>{
    const {k,i}=b.dataset;
    b.onpointerenter=b.onfocus=()=>dayBreakdown(+i);
    b.onclick=()=>{choose(k,+i);b.classList.add('selected')};
    b.onkeydown=e=>{
      const next={ArrowLeft:j-1,ArrowRight:j+1,ArrowDown:j+range,ArrowUp:j-range,Home:j-j%range,End:j-j%range+range-1}[e.key];
      if(typeof next!=='number')return;
      e.preventDefault();
      if(!tiles[next]||((e.key==='ArrowLeft'||e.key==='ArrowRight')&&tiles[next].dataset.k!==k))return;
      const target=tiles[next];
      tiles.filter(t=>t.dataset.k===target.dataset.k).forEach(t=>t.tabIndex=-1);
      target.tabIndex=0;target.focus();
      const box=heat.getBoundingClientRect(),cell=target.getBoundingClientRect();
      if(cell.left<box.left+labelWidth+5)heat.scrollLeft+=cell.left-box.left-labelWidth-5;
      else if(cell.right>box.right-totalWidth-5)heat.scrollLeft+=cell.right-box.right+totalWidth+5
    };
  });
}
function areas(){
  const list=Object.entries(D.areas).sort((a,b)=>b[1]-a[1]);
  $('areaCount').textContent=list.length+' areas';
  $('areaList').innerHTML=list.slice(0,expanded?list.length:5).map(([name,n])=>`<div class="arow"><span>${name}</span><div><i style="width:${100*n/list[0][1]}%"></i></div><b>${n}</b></div>`).join('');
  $('expand').hidden=list.length<=5;
  $('expand').textContent=expanded?'Show fewer areas':'Show all areas';
  $('expand').setAttribute('aria-expanded',expanded);
}

function checks(){
  const gaps=D.audit.filter(([n,k,a,b])=>a!==b);
  const sourceTime=new Date(D.stamp).toLocaleString('en-US',{timeZone:'America/New_York',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  const checked=new Date(D.now).toLocaleString('en-US',{timeZone:'America/New_York',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  $('auditSub').textContent='Source verified · '+gaps.length+' cutoff differences';
  $('audit').innerHTML=`<h3>Two ways to count a day</h3><p>All five 30-day totals match the source records at the feed’s cutoff on ${sourceTime} ET. The seven-day comparison uses the previous 168 hours at ${checked} ET. The dashboard groups the same records by Eastern calendar date and includes the day in progress.</p>
  <div class="scroll"><table><thead><tr><th>Metric</th><th>Days</th><th>Rolling window</th><th>Calendar dates</th><th>Difference</th></tr></thead><tbody>${D.audit.map(([n,k,a,b])=>`<tr><td>${meta[k][0]}</td><td>${n}</td><td>${a}</td><td>${b}</td><td class="${a!==b?'issue':''}">${delta(b-a)}</td></tr>`).join('')}</tbody></table></div>
  <h3>Source coverage</h3><p>The comparison above uses the original feed alone. Of ${nice(D.raw)} published events, ${nice(D.used)} fall within the displayed 90 calendar dates. The work area ranking uses the source’s full window, which can include part of one additional date. The site reported ${nice(D.online)} responding sites when it published this snapshot.</p>
  <h3>What ChatGPT contributes</h3><p>ChatGPT totals include reviewed technical conversations, eligible project references and generated engineering files. Conversation history is partial. Dates without a record can include unobserved work. Automated checks exclude this dashboard’s own reports.</p>
  <h3>How duplicates are handled</h3><p>ChatGPT counts use distinct conversation and file references within the reviewed sources. The original feed has no shared IDs or AI vendor labels. We attribute its conversation and artifact entries to Claude based on the site owner’s description. Duplicate work across the two providers cannot be fully ruled out. Counts in different categories can describe the same project.</p>`;
  $('coverage').innerHTML=`<h3>AI conversations</h3><p>${totals('threads',0)} from the Claude feed and ${totals('threads',1)} identified in ChatGPT. New ChatGPT records require a distinct conversation reference.</p><h3>Technical files</h3><p>${totals('artifacts',0)} original artifacts and ${totals('artifacts',1)} identified ChatGPT files. Two separate files may cover one feature.</p><h3>Independent activity</h3><p>Automation, code and Drive counts come from the original feed. The last day may be incomplete.</p><h3>Published feed</h3><p>${nice(D.raw)} records · ${sourceTime} ET</p>`;
}

const columns=['Date','Claude conversations','ChatGPT conversations','Conversations','Claude artifacts','ChatGPT artifacts','Artifacts','Automation runs','Repo-days','Drive edits'];
const rows=()=>indices().map(i=>[dat(i),get('threads',i,0),get('threads',i,1),get('threads',i),get('artifacts',i,0),get('artifacts',i,1),get('artifacts',i),get('runs',i),get('code',i),get('files',i)]);
function table(){
  const rr=rows();
  $('dataSub').textContent=range+' calendar days';
  $('daily').innerHTML='<thead><tr>'+columns.map(k=>'<th>'+k+'</th>').join('')+'</tr></thead><tbody>'+rr.reverse().map(r=>'<tr>'+r.map((v,j)=>'<td>'+((j===2||j===5)&&!D.matched&&v===0?'—':v)+'</td>').join('')+'</tr>').join('')+'</tbody><tfoot><tr><th>Total</th>'+columns.slice(1).map((_,j)=>'<th>'+sum(rr.map(r=>r[j+1]))+'</th>').join('')+'</tr></tfoot>';
}
$('export').onclick=()=>{
  const csv=[columns.concat('ChatGPT coverage'),...rows().map(r=>r.concat(D.matched?'matched':'partial'))].map(a=>a.join(',')).join('\r\n')+'\r\n';
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));link.download='VenzAura-'+dat(start())+'-to-'+D.end+'.csv';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
function render(){
  filter=-1;chosen=null;
  $('dates').textContent=fmt(day(start()))+' – '+fmt(day(89),{year:'numeric'});
  ui.querySelectorAll('#period button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.range===range));
  cards();chart();calendar();table();checks()
}
ui.querySelectorAll('#period button').forEach(b=>b.onclick=()=>{range=+b.dataset.range;render()});
$('expand').onclick=()=>{expanded=!expanded;areas()};
function show(id){
  const section=$(id);if(!section)return;
  if(section.tagName==='DETAILS')section.open=true;
  ui.querySelectorAll('nav a').forEach(b=>{b.removeAttribute('aria-current');if(b.hash==='#'+id)b.setAttribute('aria-current','page')});
  if(id==='overview')window.scrollTo(0,0);else section.scrollIntoView({block:'start'});
}
ui.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();show(a.hash.slice(1))});
$('showTable').onclick=()=>show('details');

  
  let pending=false,manual=false,latest=initial,healthy=false;
  const announce=$('feedStatus');
  function reveal(){
    shell.hidden=false;note.hidden=true;backup.hidden=true;live.classList.add('vt-ready');
    draw();$('heat').scrollLeft=$('heat').scrollWidth
  }
  function verified(raw,now){
    check(raw&&Object.keys(raw).sort().join(',')==='coverage,rows,through,totals,version');
    const validDay=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&shift(d,0)===d;
    check(raw.version===1&&raw.coverage==='partial'&&validDay(raw.through)&&raw.through<=et(now)&&raw.through>=latest.through);
    check(Array.isArray(raw.rows)&&raw.rows.length<=90&&Array.isArray(raw.totals)&&raw.totals.length===2);
    const sums=[0,0];let prior='';
    for(const row of raw.rows){
      check(Array.isArray(row)&&row.length===3);const [d,a,b]=row;
      check(validDay(d)&&d>prior&&d>=shift(raw.through,-89)&&d<=raw.through);
      check(count(a)<=10000&&count(b)<=10000&&a+b>0);
      sums[0]+=a;sums[1]+=b;prior=d
    }
    check(sums.every((v,j)=>v===raw.totals[j]));
    return raw
  }
  async function readChat(now){
    const response=await fetch('https://raw.githubusercontent.com/ParbtaniA/venzaura-ops/tech-dashboard/tech-dashboard/chatgpt.json',
       {cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(6500)});
    check(response.ok&&Number(response.headers.get('content-length'))<16384);
    const body=await response.text();check(body.length<=16384);
    return verified(JSON.parse(body),now)
  }
  function mergeDays(feed,chat,now){
    const next=assemble(feed,[],now);
    next.reviewed=chat.through;
    for(const [d,t,a] of chat.rows){
      const j=(Date.parse(d)-Date.parse(next.start))/DAY;
      if(j>=0&&j<=89){next.extra.threads[j]=t;next.extra.artifacts[j]=a}
    }
    return next
  }
  function labelSources(ok){
    const t=new Date(D.stamp).toLocaleString('en-US',{timeZone:TZ,month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
    const through=fmt(new Date(D.reviewed+'T00:00Z'),{year:'numeric'});
    const stale=D.reviewed<shift(D.end,-1);
    $('stamps').textContent='Claude feed updated '+t+' ET  ·  ChatGPT '+(ok?'through ':'saved on ')+through;
    $('statusFlag').textContent=(!ok||stale?'Saved counts · ':'')+'Partial ChatGPT history';
    announce.textContent=(healthy?'Feed verified':'Saved feed')+' · '+nice(D.online)+' sites responding at last check';
    announce.parentElement.classList.toggle('warn',!healthy)
  }
  async function update(){
    if(pending)return;
    pending=true;$('refresh').disabled=true;$('refresh').textContent='Checking…';
    const now=Date.now();
    try{
      const [f,c]=await Promise.allSettled([publicFeed(now),readChat(now)]);
      check(f.status==='fulfilled'&&(!D||f.value.generated>=D.stamp));
      if(c.status==='fulfilled')latest=c.value;
      const next=mergeDays(f.value,latest,now),prev=filter,sel=chosen,stay=D?.end===next.end;
      D=next;healthy=true;
      areas();render();filter=prev;chosen=stay?sel:null;if(chosen!=null)dayBreakdown(chosen);chart();labelSources(c.status==='fulfilled');
      if(!manual)reveal()
    }catch{
      healthy=false;
      if(D&&Date.now()-D.stamp<=36*3600000){labelSources(false);announce.textContent='Refresh failed. Last verified data shown.'}
      else{manual=false;original(false)}
    }finally{pending=false;$('refresh').disabled=false;$('refresh').textContent='Refresh'}
  }
  $('raw').onclick=()=>{manual=true;original(true);backup.focus()};
  backup.onclick=()=>{manual=false;reveal();$('raw').focus()};
  $('refresh').onclick=update;
  new ResizeObserver(()=>{if(D&&!shell.hidden)draw()}).observe($('plot'));
  let lastWidth=innerWidth;
  window.addEventListener('resize',()=>{if(D&&lastWidth!==innerWidth){lastWidth=innerWidth;calendar()}});
  update();let checked=Date.now();
  const due=()=>{if(!document.hidden&&Date.now()-checked>1799000){checked=Date.now();update()}};
  setInterval(due,1800000);document.addEventListener('visibilitychange',due)


}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
})();

