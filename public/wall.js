
/* ═════════ utilities ═════════ */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(s){let a=hash(String(s));return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const svgURL=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slugify=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const isoLocal=d=>{const o=-d.getTimezoneOffset(),s=o>=0?'+':'-',a=Math.abs(o);return `${ymd(d)}T${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:00${s}${String(a/60|0).padStart(2,'0')}:${String(a%60).padStart(2,'0')}`};
const F={
  dow:d=>d.toLocaleDateString('en-US',{weekday:'short'}).toUpperCase(),
  dowL:d=>d.toLocaleDateString('en-US',{weekday:'long'}),
  mon:d=>d.toLocaleDateString('en-US',{month:'short'}).toUpperCase(),
  day:d=>d.getDate(),
  time:d=>{let h=d.getHours(),m=d.getMinutes();const ap=h>=12?'PM':'AM';h=h%12||12;return h+(m?':'+String(m).padStart(2,'0'):'')+ap}
};

/* ═════════ generated textures (no image files needed) ═════════ */
const SVGNS='xmlns="http://www.w3.org/2000/svg"';
const tex={
  wrinkle:seed=>`<svg ${SVGNS} width="480" height="640"><filter id="f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.009 0.013" numOctaves="5" seed="${seed}"/><feDiffuseLighting lighting-color="#fff" surfaceScale="30"><feDistantLight azimuth="225" elevation="50"/></feDiffuseLighting></filter><rect width="100%" height="100%" filter="url(#f)"/></svg>`,
  streak:seed=>`<svg ${SVGNS} width="480" height="640"><filter id="f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.05 0.0035" numOctaves="3" seed="${seed}"/><feDiffuseLighting lighting-color="#fff" surfaceScale="10"><feDistantLight azimuth="180" elevation="50"/></feDiffuseLighting></filter><rect width="100%" height="100%" filter="url(#f)"/></svg>`,
  mask:(seed,t)=>{const k=28;return `<svg ${SVGNS} width="400" height="560"><filter id="m" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="4" seed="${seed}"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -${k} 0 0 0 ${(k*t).toFixed(2)}"/></filter><rect width="100%" height="100%" filter="url(#m)"/></svg>`},
  noise:`<svg ${SVGNS} width="256" height="256"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.2 0 0 0 1.12"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`,
  speckle:`<svg ${SVGNS} width="256" height="256"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -5 0 0 0 3.4"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`,
  blot:`<svg ${SVGNS} width="900" height="600"><filter id="b" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="4" seed="5" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 .08  0 0 0 0 .06  0 0 0 0 .03  -1.7 0 0 0 1.02"/></filter><rect width="100%" height="100%" filter="url(#b)"/></svg>`,
  ply:`<svg ${SVGNS} width="800" height="400"><filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0025 0.06" numOctaves="4" seed="11" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 .36  0 0 0 0 .22  0 0 0 0 .10  -2.2 0 0 0 1.35"/></filter><rect width="100%" height="100%" fill="#c99b66"/><rect width="100%" height="100%" filter="url(#g)"/></svg>`,
  concrete:`<svg ${SVGNS} width="600" height="300"><filter id="c" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 0 0 0 -.32"/></filter><rect width="100%" height="100%" fill="#b4afa5"/><rect width="100%" height="100%" filter="url(#c)"/></svg>`,
  brick:()=>{const r=rng('brick');const c=['#8f4a35','#9a5139','#7d3f2e','#a35a40','#86432f','#94503a','#7a3b2b','#a0563b','#8a4632'];let s='';for(let row=0;row<8;row++){const y=row*24,off=row%2?-30:0;for(let x=off;x<480;x+=60)s+=`<rect x="${x+1}" y="${y+1}" width="58" height="22" rx="1.5" fill="${c[Math.floor(r()*c.length)]}"/>`}return `<svg ${SVGNS} width="480" height="192"><rect width="480" height="192" fill="#b6aa9c"/>${s}</svg>`}
};
const WR_N=5,MASK_N=4;
const MASKS={1:[],2:[]};
(function initTextures(){
  const root=document.documentElement.style;
  for(let i=1;i<=WR_N;i++)root.setProperty('--wr'+i,svgURL(tex.wrinkle(i*7)));
  for(let i=1;i<=2;i++)root.setProperty('--st'+i,svgURL(tex.streak(i*13)));
  for(let i=0;i<MASK_N;i++){MASKS[1].push(svgURL(tex.mask(30+i,.75)));MASKS[2].push(svgURL(tex.mask(30+i,.67)))}
  root.setProperty('--t-noise',svgURL(tex.noise));root.setProperty('--t-speckle',svgURL(tex.speckle));
  root.setProperty('--t-blot',svgURL(tex.blot));root.setProperty('--t-ply',svgURL(tex.ply));
  root.setProperty('--t-concrete',svgURL(tex.concrete));root.setProperty('--t-brick',svgURL(tex.brick()));
})();

/* ═════════ sample data (relative to today; real build = Supabase events table) ═════════ */
const TODAY=(()=>{const d=new Date();d.setHours(0,0,0,0);return d})();
const CYCLE=21,MAXC=1;
const CITY=new Proxy({'Jacksonville':'Jax','Jax Beach':'Jax Beach','Jacksonville Beach':'Jax Beach','St. Augustine':'St. Aug','Saint Augustine':'St. Aug','Gainesville':'GNV'},{get:(t,k)=>t[k]||k});
const CAT={gaming:'Gaming',art:'Art',music:'Music',community:'Community'};
const DATA=JSON.parse(document.getElementById("__data").textContent);
const BASE=[];
const AR={gig:.7,stack:.72,pixel:.75,bracket:.707,gallery:.75,riso:.72,community:.77,swiss:.707,fight:.7,letterpress:.66,ransom:.72,fest:.707,comic:.7,xerox:.77,flyer:.72};
const STYLE_NAMES={stack:'Big type',gig:'Gig',pixel:'Arcade',bracket:'Bracket',fight:'Fight card',gallery:'Gallery',riso:'Riso',ransom:'Cut-up',letterpress:'Show card',fest:'Lineup',comic:'Comic',xerox:'Xerox',swiss:'Swiss',community:'Tear-off'};
const BURST=(()=>{let p=[];for(let i=0;i<36;i++){const a=i/36*Math.PI*2,r=i%2?36:50;p.push((50+Math.cos(a)*r).toFixed(1)+','+(50+Math.sin(a)*r).toFixed(1))}return p.join(' ')})();
const RANSOM_F=['Anton','DM Serif Display','Archivo Black','Special Elite','Bebas Neue','Permanent Marker','Bangers'];
const RANSOM_B=[['#f4efe4','#111'],['#ffd400','#111'],['#111','#f4efe4'],['#ff48b0','#fff'],['#e9dcc0','#b91c1c'],['#22d3ee','#111'],['#fff','#1d4ed8'],['#d6cfc0','#111']];
const byId=new Map(),cycleCache=new Map();
const REAL=(()=>{const mk=e=>{const s=new Date(e.start),en=e.end?new Date(e.end):new Date(s.getTime()+3*3600e3);return {...e,start:s,end:en,id:e.slug}};
  const up=DATA.events.map(mk).sort((a,b)=>a.start-b.start),past=DATA.past.map(mk).sort((a,b)=>a.start-b.start);
  for(const e of [...up,...past])byId.set(e.slug,e);return {up,past}})();
function cycleEvents(c){return c===0?REAL.up:c===-1?REAL.past:[]}

/* ═════════ state ═════════ */
const state={view:'walk',city:'all',cat:'all',when:'all',q:'',cycles:1,rows:2,night:false,count:0};
const street=$('#street'),track=$('#track');

function weekendRange(){
  const dow=TODAY.getDay();const s=new Date(TODAY);
  if(dow>=1&&dow<=4)s.setDate(s.getDate()+(5-dow));
  const e=new Date(TODAY);e.setDate(e.getDate()+((7-dow)%7));e.setHours(23,59,59);return[s,e];
}
function match(ev){
  if(state.city!=='all'){const m={jax:['Jacksonville','Jax Beach'],staug:['St. Augustine'],gnv:['Gainesville']}[state.city];if(!m.includes(ev.city))return false}
  if(state.cat!=='all'&&ev.cat!==state.cat)return false;
  if(state.when==='today'&&ymd(ev.start)!==ymd(TODAY))return false;
  if(state.when==='weekend'){const[s,e]=weekendRange();if(ev.start<s||ev.start>e)return false}
  if(state.when==='week'&&ev.start-TODAY>=7*864e5)return false;
  if(state.q){const q=state.q.toLowerCase();if(!`${ev.title} ${ev.sub} ${ev.venue} ${ev.area} ${ev.city} ${ev.cat}`.toLowerCase().includes(q))return false}
  return true;
}
const canLoadMore=()=>state.when==='all'&&state.cycles<MAXC;

/* ═════════ title fitting (container-query units) ═════════ */
function fit(text,{cw,base,avail,maxH,lh,ar,min=4}){
  const words=text.split(/\s+/),hLimit=maxH/ar; // maxH given in cqh → convert to cqw
  for(let fs=base;fs>min;fs-=.5){
    const ww=words.map(w=>w.length*cw*fs),sp=.3*fs;
    if(Math.max(...ww)>avail)continue;
    let lines=1,cur=0;for(const w of ww){if(!cur)cur=w;else if(cur+sp+w<=avail)cur+=sp+w;else{lines++;cur=w}}
    if(lines*fs*lh<=hLimit)return fs;
  }
  return min;
}

/* ═════════ poster templates (all live text) ═════════ */
const kick=e=>`${CAT[e.cat]} · ${CITY[e.city]}`;
const tm=e=>`<time datetime="${isoLocal(e.start)}">${F.mon(e.start)} ${F.day(e.start)}</time>`;
const dblock=e=>`${tm(e)}<small>${F.dow(e.start)} · ${F.time(e.start)}</small>`;
const T=(e,fs)=>`<h3 class="t" style="font-size:${fs}cqw">${esc(e.title)}</h3>`;
const TPL={
  gig:(e,a)=>`<div class="abs sun"></div><div class="k">${kick(e)}</div>${T(e,fit(e.title,{cw:.42,base:21,avail:86,maxH:44,lh:.86,ar:a}))}<p class="s">${esc(e.sub)}</p><div class="row"><div class="d">${dblock(e)}</div><div class="v">${esc(e.venue)}<br>${esc(e.price)}</div></div><div class="ft">ILOVEGAAM.COM</div>`,
  stack:(e,a)=>`<div class="k"><span>${CAT[e.cat]}</span><span>${CITY[e.city]}</span></div>${T(e,fit(e.title,{cw:.5,base:30,avail:90,maxH:58,lh:.88,ar:a}))}<p class="s">${esc(e.sub)}</p><div class="bar"><span>${F.dow(e.start)} ${tm(e)}</span><span>${F.time(e.start)}</span><span>${esc(e.price)}</span></div><div class="v">${esc(e.venue)} · ${esc(e.area)}</div>`,
  pixel:(e,a)=>`<div class="abs sky"></div><div class="abs sun"></div><div class="abs floor"></div><div class="k">${kick(e)}</div>${T(e,fit(e.title,{cw:1,base:10,avail:84,maxH:24,lh:1.3,ar:a}))}<p class="s">${esc(e.sub)}</p><div class="bot"><div class="d">${dblock(e)}</div><div class="v">${esc(e.venue)}<br><b>${esc(e.price)}</b></div></div>`,
  bracket:(e,a)=>`<div class="k">${kick(e)} · Tournament</div>${T(e,fit(e.title,{cw:.78,base:16,avail:88,maxH:26,lh:.92,ar:a}))}<svg class="br" viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6H14V18H0M14 12H28M0 30H14V42H0M14 36H28M28 12V36M28 24H40M100 6H86V18H100M86 12H72M100 30H86V42H100M86 36H72M72 12V36M72 24H60"/><rect x="40" y="18" width="20" height="12"/></svg><p class="s">${esc(e.sub)}</p><div class="bot"><div class="d">${dblock(e)}</div><div class="v">${esc(e.venue)}<br>${esc(e.price)}</div></div>`,
  gallery:(e,a)=>`<div class="abs s1"></div><div class="abs s2"></div><div class="k">${kick(e)}</div>${T(e,fit(e.title,{cw:.5,base:15,avail:82,maxH:36,lh:.95,ar:a}))}<p class="s">${esc(e.sub)}</p><dl class="info"><div><dt>When</dt><dd>${F.dow(e.start)} ${tm(e)}, ${F.time(e.start)}</dd></div><div><dt>Where</dt><dd>${esc(e.venue)}</dd></div><div><dt>Entry</dt><dd>${esc(e.price)}</dd></div></dl>`,
  riso:(e,a)=>`<div class="abs c1"></div><div class="abs c2"></div><div class="abs grain"></div><div class="k">${kick(e)}</div>${T(e,fit(e.title,{cw:.74,base:16,avail:86,maxH:34,lh:.92,ar:a}))}<p class="s">${esc(e.sub)}</p><div class="bot"><div class="d">${dblock(e)}</div><div class="v">${esc(e.venue)}<br>${esc(e.price)}</div></div>`,
  community:(e,a,r)=>{let tabs='';const short='ilovegaam.com/'+slugify(e.title).slice(0,14);for(let i=0;i<8;i++)tabs+=`<span class="${r&&r()<.35?'gone':''}">${short}</span>`;
    return `<div class="abs staple l"></div><div class="abs staple r"></div><div class="stamp">${e.price==='Free'?'FREE!':esc(e.price)}</div>${T(e,fit(e.title,{cw:.6,base:13,avail:80,maxH:22,lh:1.05,ar:a}))}<p class="s">${esc(e.sub)}</p><svg class="doodle" viewBox="0 0 100 30" aria-hidden="true"><path d="M4 20c10-14 18 8 28-4s16 10 26-2 14 8 24-6"/><path d="M88 6l2 5 5 .5-4 3 1.5 5-4.5-3-4.5 3 1.5-5-4-3 5-.5z"/><path d="M8 6l1 3 3 .3-2.4 1.8 1 3-2.6-1.8-2.6 1.8 1-3L4 9.3l3-.3z"/></svg><p class="info"><b>${F.dowL(e.start)}, ${F.mon(e.start)} ${F.day(e.start)} · ${F.time(e.start)}</b><br>${esc(e.venue)}<br>${esc(e.area)}, ${esc(e.city)}</p><div class="tabs" aria-hidden="true">${tabs}</div>`},
  swiss:(e,a)=>`<div class="abs grid"></div><div class="abs num" aria-hidden="true">${F.day(e.start)}</div><div class="k"><span>${CAT[e.cat]}</span><span>${CITY[e.city]}</span></div>${T(e,fit(e.title,{cw:.66,base:12,avail:88,maxH:28,lh:.92,ar:a}))}<p class="s">${esc(e.sub)}</p><div class="cols"><div><b>${F.dow(e.start)} ${tm(e)}</b><br>${F.time(e.start)}</div><div><b>${esc(e.venue)}</b><br>${esc(e.area)}</div><div><b>${esc(e.price)}</b></div></div>`,
  fight:(e,a)=>`<div class="abs dots"></div><div class="k">${CAT[e.cat]} night · ${CITY[e.city]}</div><div class="vs" aria-hidden="true"><span class="p">P1</span><span class="burst"><svg viewBox="0 0 100 100"><polygon points="${BURST}"/></svg><span>VS</span></span><span class="p">P2</span></div>${T(e,fit(e.title,{cw:.5,base:24,avail:84,maxH:30,lh:.88,ar:a}))}<p class="s">${esc(e.sub)}</p><div class="bot"><span>${F.dow(e.start)} ${tm(e)} · ${F.time(e.start)}</span><small>${esc(e.venue)}<br>${esc(e.price)}</small></div>`,
  letterpress:(e,a)=>{const words=e.title.toUpperCase().split(/\s+/);let sz=words.map((w,i)=>Math.min(30,86/(w.length*(i%2?.66:.5))));const tot=sz.reduce((x,y)=>x+y*.92,0),lim=50/a;if(tot>lim)sz=sz.map(v=>v*lim/tot);
    return `<div class="lp-top">${CAT[e.cat]} · ${esc(e.city)}</div><h3 class="t">${words.map((w,i)=>`<span style="font-size:${sz[i].toFixed(1)}cqw">${esc(w)}</span>`).join(' ')}</h3><p class="s">${esc(e.sub)}</p><div class="lp-bot"><div>${F.dow(e.start)} ${tm(e)}<small>Doors ${F.time(e.start)}</small></div><div>${esc(e.price)}<small>${esc(e.venue)}</small></div></div>`},
  ransom:(e,a,r)=>{const rr=rng(e.id+'ransom'),fs=fit(e.title,{cw:.82,base:11,avail:84,maxH:34,lh:1.45,ar:a});
    const word=w=>`<span class="w">${[...w].map(ch=>{const b=RANSOM_B[Math.floor(rr()*RANSOM_B.length)];return `<i style="--r:${((rr()-.5)*14).toFixed(1)}deg;--b:${b[0]};--f:${b[1]};--ff:'${RANSOM_F[Math.floor(rr()*RANSOM_F.length)]}'">${esc(rr()<.5?ch.toUpperCase():ch.toLowerCase())}</i>`}).join('')}</span>`;
    return `<div class="k">${kick(e)}</div><h3 class="t" style="font-size:${fs}cqw" aria-label="${esc(e.title)}">${e.title.split(/\s+/).map(word).join(' ')}</h3><p class="s">${esc(e.sub)}</p><div class="lbl">${F.dow(e.start)} ${tm(e)} · ${F.time(e.start)}</div><div class="v">${esc(e.venue)} / ${esc(e.area)} / ${esc(e.price)}</div>`},
  fest:(e,a)=>{const acts=(e.acts&&e.acts.length?e.acts:e.sub.split(/,|\+| and /).map(x=>x.trim()).filter(Boolean));const cls=i=>i<2?'a1':i<5?'a2':'a3';
    return `<div class="abs sunx"></div><div class="k">${esc(e.city)} · ${CAT[e.cat]}</div>${T(e,fit(e.title,{cw:.76,base:15,avail:86,maxH:24,lh:.9,ar:a}))}<div class="d">${F.dow(e.start)} ${tm(e)} · ${F.time(e.start)}</div><div class="acts">${acts.map((x,i)=>`<span class="${cls(i)}">${esc(x)}</span>`).join(' <span class="a3">•</span> ')}</div><div class="ft"><span>${esc(e.venue)}</span><span>${esc(e.price)}</span></div>`},
  comic:(e,a)=>`<div class="pn p1"><span class="kk">${kick(e)}</span><div class="bub">${T(e,fit(e.title,{cw:.45,base:13,avail:58,maxH:18,lh:.95,ar:a}))}</div></div><div class="pn p2"><p class="cap">${esc(e.sub)}</p></div><div class="pn p3"><span>${F.dow(e.start)} ${tm(e)} · ${F.time(e.start)}</span><small>${esc(e.venue)}<br>${esc(e.price)}</small></div>`,
  xerox:(e,a)=>{const words=e.title.split(/\s+/);return `<div class="abs ink"></div><div class="k">${kick(e)} · all ages</div><h3 class="t">${words.map(w=>`<span style="font-size:${Math.min(13,78/(w.length*.8)).toFixed(1)}cqw">${esc(w)}</span>`).join(' ')}</h3><p class="s">${esc(e.sub)}</p><div class="circ">${F.mon(e.start)} ${F.day(e.start)} · ${F.time(e.start)}</div><div class="v">${esc(e.venue)}, ${esc(e.area)} · ${esc(e.price)}</div>`},
  flyer:(e,a)=>`<img class="abs img" src="${e.img}" alt="Flyer for ${esc(e.title)}"><div class="lab"><h3 class="t">${esc(e.title)}</h3>${F.dow(e.start)} ${tm(e)} · ${F.time(e.start)}<br>${esc(e.venue)} · ${esc(e.price)}</div>`
};

/* ═════════ weathering ═════════ */
function tornClip(r,sides,W,peel,ar){
  const amp=[.25,.9,1.9][W],n=22,pts=[];
  const biteSide=W===2&&r()<.5?Math.floor(r()*4):-1,biteAt=Math.floor(r()*(n-5))+1;
  const j=(side,i)=>{if(!sides[side]&&side!==biteSide)return 0;let v=sides[side]?r()*amp:0;if(side===biteSide&&i>=biteAt&&i<biteAt+4)v+=2.5+r()*5;return v};
  for(let i=0;i<=n;i++)pts.push([i/n*100,j(0,i)]);
  const ph=peel?100-peel*ar*100:100;
  for(let i=1;i<=n;i++){const y=i/n*100;if(y>ph)break;pts.push([100-j(1,i),y])}
  if(peel){pts.push([100,ph]);pts.push([100-peel*100,100])}
  for(let i=n;i>=0;i--){const x=i/n*100;if(peel&&x>100-peel*100)continue;pts.push([x,100-j(2,i)])}
  for(let i=n-1;i>0;i--)pts.push([j(3,i),i/n*100]);
  return `polygon(${pts.map(p=>p[0].toFixed(2)+'% '+p[1].toFixed(2)+'%').join(',')})`;
}

// Paper: an event's own style wins, then the wall setting. 'random' gives each poster fresh or worn, and the same poster always gets the same one.
const PAPERS={fresh:0,worn:1,battered:2};
let paperMode=DATA.paper||'random';
function wearOf(ev){return PAPERS[ev.paper]??PAPERS[paperMode]??((hash(ev.id+'paper')>>>9)%2)}

function posterNode(ev,copy=0,clean=false,echo=false){
  const r=rng(ev.id+'#'+copy),tpl=ev.tpl,ar=ev.ar||AR[tpl];
  const wrap=el('article','pw'+(clean?' clean':''));wrap.style.setProperty('--ar',ar);
  const a=el('a','poster tpl-'+tpl,TPL[tpl](ev,ar,rng(ev.id+'tabs'))+'<span class="abs fx"></span>');
  a.href='/events/'+ev.slug;a.dataset.id=ev.id;
  const S=a.style;S.setProperty('--c1',ev.c1||'#ff4d2e');S.setProperty('--c2',ev.c2||'#111');
  const rot=(r()-.5)*(ev.featured?1:2.6),ox=(r()-.5)*12,oy=(r()-.5)*12;
  const fold=r()<.6;S.setProperty('--fx',fold?(18+r()*64)+'%':'-20%');S.setProperty('--fy',fold&&r()<.7?(22+r()*56)+'%':'-20%');
  S.setProperty('--ga',Math.round(r()*360)+'deg');
  S.setProperty('--wr',`var(--wr${1+Math.floor(r()*WR_N)})`);S.setProperty('--wx',r()*100+'%');S.setProperty('--wy',r()*100+'%');
  S.setProperty('--st',`var(--st${1+Math.floor(r()*2)})`);S.setProperty('--sx',r()*100+'%');
  const age=r(),sides=[r()<.55,r()<.35,r()<.55,r()<.35],peelRoll=r(),peelS=.07+r()*.08,mi=Math.floor(r()*MASK_N),mpx=r()*100,mpy=r()*100,z=2+Math.floor(r()*6);
  const W=clean?0:wearOf(ev);if(!clean)wrap.dataset.wear=W;
  if(!clean){
    wrap.style.setProperty('--tf',`translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`);wrap.style.setProperty('--z',z);
    const peel=W>0&&peelRoll<(W===1?.25:.45)&&tpl!=='community';
    S.clipPath=tornClip(rng(ev.id+copy+'t'+W),sides,W,peel?peelS:0,ar);
    if(W>0&&age>(W===1?.6:.2)){S.setProperty('--mask',MASKS[W][mi]);S.setProperty('--mp',`${mpx.toFixed(0)}% ${mpy.toFixed(0)}%`)}
    if(peel){const p=el('div','peel','<i></i>');p.style.width=(peelS*100)+'%';wrap.append(p)}
    if(ev.featured&&!echo)wrap.append(el('div','pick','STAFF<br>PICK'));
  }
  if(echo){wrap.setAttribute('aria-hidden','true');a.tabIndex=-1}
  else if(!clean&&!ev.pending){const pb=el('button','pin'+(saved.has(ev.id)?' on':''));pb.dataset.save=ev.id;pb.setAttribute('aria-label',(saved.has(ev.id)?'Unpin ':'Pin ')+ev.title);wrap.append(pb)}
  if(ev.pending)wrap.append(el('div','stamp-pending'+(ev.justPosted?' in':''),'PENDING REVIEW'));
  wrap.prepend(a);
  return wrap;
}

/* ═════════ wall segments ═════════ */
const WALLS=['ply','brick','green','concrete','ply','brick','green'];
const TAGS=['GAAM','904','LVL UP','JAX ♥','STAY WEIRD','KEEP GAMING','ART > ALGORITHMS','NO SKIPS'];
const SCRAP_C=['#ece6d8','#ddd6c6','#e9dbb3','#d2dadc','#e8b9a8','#bcd3c8','#f0e2c0','#cfc6e0'];
const SCRAP_W=['LIVE','SAT','FREE','NIGHT','TOUR','SOLD OUT','JAX','ART','RAVE','FRI'];
function jag(r,amt){const p=[],n=7;for(let i=0;i<=n;i++)p.push([i/n*100,r()*amt]);for(let i=1;i<=n;i++)p.push([100-r()*amt,i/n*100]);for(let i=n-1;i>=0;i--)p.push([i/n*100,100-r()*amt]);for(let i=n-1;i>0;i--)p.push([r()*amt,i/n*100]);return `polygon(${p.map(q=>q[0].toFixed(1)+'% '+q[1].toFixed(1)+'%').join(',')})`}

function buildSeg(key,evs,first,posters){
  const r=rng('seg'+key),d=evs[0].start;
  const seg=el('section','seg w-'+WALLS[hash(key)%WALLS.length]);seg.dataset.day=key;
  seg.setAttribute('aria-label',d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}));
  const d0=new Date(d);d0.setHours(0,0,0,0);const diff=Math.round((d0-TODAY)/864e5);
  const rel=diff===0?'Tonight':diff===1?'Tomorrow':'';
  seg.append(el('h2','daylabel',`<span class="dw">${F.dow(d)}</span><span class="mo">${F.mon(d)}</span><span class="dn">${F.day(d)}</span>${rel?`<span class="rel">${rel}</span>`:''}`));
  for(const[ev,copy,echo]of posters)seg.append(posterNode(ev,copy,false,echo));
  const n=posters.length;
  // wall dressing: old paper scraps + tags
  const scrapN=Math.min(7,2+Math.round(n*.9));
  for(let i=0;i<scrapN;i++){
    const s=el('div','scrap');const w=60+r()*130,h=70+r()*160;
    Object.assign(s.style,{left:`calc(150px + ${(r()*88).toFixed(1)}% - ${(r()*150).toFixed(0)}px)`,top:(3+r()*62)+'%',width:w+'px',height:h+'px',background:SCRAP_C[Math.floor(r()*SCRAP_C.length)],transform:`rotate(${(r()-.5)*10}deg)`,clipPath:jag(r,9)});
    if(r()<.6){const b=el('b',null,SCRAP_W[Math.floor(r()*SCRAP_W.length)]);b.style.setProperty('--sf',(30+r()*60)+'px');b.style.setProperty('--sc',['#222','#b91c1c','#1d4ed8','#555'][Math.floor(r()*4)]);b.style.left=(-20+r()*40)+'%';b.style.top=(r()*60)+'%';s.append(b)}
    seg.append(s);
  }
  if(r()<.7){const t=el('div','tag',TAGS[Math.floor(r()*TAGS.length)]);t.style.cssText=`left:${10+r()*70}%;top:${6+r()*60}%;--fs:${30+r()*30}px;--tc:${['#ff3b3b','#111','#f4f1ea','#3b82f6','#ffd400'][Math.floor(r()*5)]};--tr:${(r()-.5)*14}deg`;seg.append(t)}
  if(first)seg.append(el('div','chalk','walk this way →'));
  if(false&&track.querySelectorAll('.seg').length%3===1){const b=el('button','slot','Your event<br>here<small>+ paste it up</small>');b.onclick=()=>openSubmit();seg.append(b)}
  return seg;
}
function emptySeg(){
  const s=el('section','seg w-green empty');
  s.innerHTML=`<h2 class="daylabel"><span class="mo">Nothing</span><span class="mo">pasted here</span><span class="rel">try another filter</span></h2>`;
  return s;
}
// Staff picks take every other spot from the second poster on (event, pick, event, pick…), until each has had one.
// Picks an admin numbered go first, then the rest by date once they're within PICK_DAYS.
// On its own day a pick gets two posters side by side.
const PICK_DAYS=30;
function pickQueue(evs){
  return evs.filter(e=>e.featured&&(e.pickOrder||e.start-TODAY<=PICK_DAYS*864e5)).sort((a,b)=>(a.pickOrder||1e9)-(b.pickOrder||1e9)||a.start-b.start);
}
function placePicks(groups){
  const queue=pickQueue([...groups.values()].flat()),out=new Map();
  for(const[k,list]of groups){
    const row=[],here=new Set(),pair=ev=>row.push([ev,1],[ev,2,true]);
    for(const ev of list){
      if(ev.featured){if(!queue.includes(ev)&&!here.has(ev))pair(ev);continue}
      row.push([ev,0]);
      if(queue.length){const p=queue.shift();here.add(p);list.includes(p)?pair(p):row.push([p,0])}
    }
    // no regular posters left today to alternate with: today's remaining picks go up here
    for(const ev of list)if(queue.includes(ev)){queue.splice(queue.indexOf(ev),1);pair(ev)}
    out.set(k,row);
  }
  return out;
}
function appendCycle(c){
  const evs=cycleEvents(c).filter(match);
  const groups=new Map();for(const e of evs){const k=ymd(e.start);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(e)}
  const posters=placePicks(groups);
  for(const[k,list]of groups)track.append(buildSeg(k,list,!track.querySelector('.seg'),posters.get(k)));
  state.count+=evs.length;return evs.length;
}
function extent(){return state.view==='walk'?[track.scrollWidth,street.clientWidth]:[track.scrollHeight,street.clientHeight]}
function ensureFill(){let[a,b]=extent();while(a<b*3&&canLoadMore()){state.cycles++;appendCycle(state.cycles-1);[a,b]=extent()}}

function render(keepScroll){
  const sl=street.scrollLeft,st=street.scrollTop;
  track.className=state.view==='stack'?'w-green':'';
  track.innerHTML='';state.count=0;track.append(el('div','nightfx'));
  if(state.view==='walk'||state.view==='stack'){for(let c=0;c<state.cycles;c++)appendCycle(c);ensureFill()}
  else{for(let c=0;c<state.cycles;c++)state.count+=cycleEvents(c).filter(match).length}
  if((state.view==='walk'||state.view==='stack')&&!track.querySelector('.seg'))track.append(emptySeg());
  buildMini();updateCount();renderList();injectLD();if(state.view==='map')renderMap();
  if(keepScroll){street.scrollLeft=sl;street.scrollTop=st}else{street.scrollLeft=0;street.scrollTop=0}
}
function updateCount(){$('#count').innerHTML=`<b>${state.count}</b> events on the wall`}

/* ═════════ sizing ═════════ */
function layout(){
  const hdr=$('#hdr').offsetHeight;document.documentElement.style.setProperty('--hdr',hdr+'px');
  const H=window.innerHeight-hdr,walk=H<620?56:74;document.documentElement.style.setProperty('--walk',walk+'px');
  const avail=H-walk-36-22,rows=avail>=600?2:1,ph=Math.max(200,Math.floor((avail-(rows-1)*18)/rows));
  document.documentElement.style.setProperty('--ph',ph+'px');document.documentElement.style.setProperty('--rows',rows);
  if(rows!==state.rows){state.rows=rows;return true}return false;
}

/* ═════════ minimap ═════════ */
function buildMini(){
  const m=$('#mini');m.innerHTML='';
  for(const s of $$('.seg[data-day]',track)){const[y,mo,d]=s.dataset.day.split('-').map(Number);const dt=new Date(y,mo-1,d);
    const b=el('button',null,`${F.dow(dt).slice(0,3)}<span>${mo}/${d}</span>`);b.dataset.day=s.dataset.day;b.onclick=()=>jumpTo(s);m.append(b)}
  m.hidden=!m.children.length;syncMini();
}
const anchor=s=>state.view==='stack'?s.querySelector('.daylabel'):s;
function jumpTo(s){s=anchor(s);const smooth=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';state.view==='walk'?street.scrollTo({left:s.offsetLeft,behavior:smooth}):street.scrollTo({top:s.offsetTop,behavior:smooth})}
function syncMini(){
  const segs=$$('.seg[data-day]',track);if(!segs.length)return;
  const pos=state.view==='walk'?street.scrollLeft+street.clientWidth*.3:street.scrollTop+street.clientHeight*.3;
  let cur=segs[0];for(const s of segs){const o=state.view==='walk'?s.offsetLeft:anchor(s).offsetTop;if(o<=pos)cur=s;else break}
  const m=$('#mini');for(const b of m.children){const on=b.dataset.day===cur.dataset.day;if(on&&!b.classList.contains('on')){const l=b.offsetLeft-m.clientWidth/2+b.offsetWidth/2;m.scrollTo({left:l})}b.classList.toggle('on',on)}
}

/* ═════════ list view (= the crawlable baseline in the real build) ═════════ */
function renderList(){
  const L=$('#list');if(state.view!=='list'){L.innerHTML='';return}
  const all=[];for(let c=0;c<state.cycles;c++)all.push(...cycleEvents(c).filter(match));
  let html=`<div class="list-inner"><h1>Gaming, art &amp; music events around Jax</h1><p class="lede">Jacksonville, Jax Beach, St. Augustine and Gainesville.</p>`;
  const groups=new Map();for(const e of all){const k=ymd(e.start);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(e)}
  html+=[...groups].map(([k,l])=>`<section><h2>${l[0].start.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</h2><ol>${l.map(e=>`<li data-id="${e.id}"><div class="thumb"></div><div><a class="lt" href="/events/${e.slug}">${esc(e.title)}</a><p class="meta">${F.time(e.start)} · ${esc(e.venue)}, ${esc(e.area)} · ${esc(e.city)} · ${CAT[e.cat]}</p></div><span class="pr">${esc(e.price)}</span></li>`).join('')}</ol></section>`).join('');
  if(!all.length)html+='<p>Nothing matches those filters yet.</p>';
  html+=canLoadMore()?'<button class="btn more" id="more">Load more weeks</button>':'';
  L.innerHTML=html+'</div>';
  for(const li of $$('li[data-id]',L))li.querySelector('.thumb').append(posterNode(byId.get(li.dataset.id),0,true));
  const mb=$('#more');if(mb)mb.onclick=()=>{state.cycles++;const t=L.scrollTop;render(true);L.scrollTop=t};
}

/* ═════════ JSON-LD (server-rendered per page in the real build) ═════════ */
function injectLD(){
  const evs=cycleEvents(0).filter(e=>match(e)&&!e.pending).slice(0,30);
  $('#ld').textContent=JSON.stringify({'@context':'https://schema.org','@type':'ItemList',itemListElement:evs.map((e,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Event',name:e.title,description:e.sub,startDate:isoLocal(e.start),endDate:isoLocal(e.end),eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',url:'https://ilovegaam.com/events/'+e.slug,location:{'@type':'Place',name:e.venue,address:{'@type':'PostalAddress',addressLocality:e.city,addressRegion:'FL',addressCountry:'US'}},offers:{'@type':'Offer',price:/^free/i.test(e.price)?'0':e.price.replace(/[^0-9.]/g,''),priceCurrency:'USD',url:'https://ilovegaam.com/events/'+e.slug},keywords:CAT[e.cat]}}))});
}

/* ═════════ detail sheet ═════════ */
function openEvent(id){go('/events/'+id)}
function closeEvent(){if(!$('#page').hidden)go('/')}
function downloadICS(ev){
  const f=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ilovegaam//events//EN','BEGIN:VEVENT','UID:'+ev.slug+'@ilovegaam.com','DTSTAMP:'+f(new Date()),'DTSTART:'+f(ev.start),'DTEND:'+f(ev.end),'SUMMARY:'+ev.title,'DESCRIPTION:'+ev.sub,'LOCATION:'+ev.venue+', '+ev.city+', FL','URL:https://ilovegaam.com/events/'+ev.slug,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=el('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/calendar'}));a.download=ev.slug+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)}

/* ═════════ interactions: wheel→horizontal, drag with inertia, keys, infinite load ═════════ */
street.addEventListener('wheel',e=>{if(state.view!=='walk'||e.ctrlKey)return;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){street.scrollLeft+=e.deltaY*1.15;e.preventDefault()}},{passive:false});
let drag=null,moved=false,vel=0,raf=0;
street.addEventListener('pointerdown',e=>{if(state.view!=='walk'||e.pointerType!=='mouse'||e.button!==0)return;cancelAnimationFrame(raf);drag={x:e.clientX,left:street.scrollLeft,lx:e.clientX,lt:performance.now()};moved=false;vel=0});
window.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>4){moved=true;street.classList.add('dragging')}if(moved){street.scrollLeft=drag.left-dx;const now=performance.now();vel=(e.clientX-drag.lx)/Math.max(1,now-drag.lt);drag.lx=e.clientX;drag.lt=now}});
window.addEventListener('pointerup',()=>{if(!drag)return;drag=null;street.classList.remove('dragging');if(moved&&Math.abs(vel)>.05&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let v=vel*16;const step=()=>{street.scrollLeft-=v;v*=.94;if(Math.abs(v)>.4)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}});
street.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
window.addEventListener('keydown',e=>{
  if($('#menu').open)return; // the dialog handles its own keys
  if(e.key==='Escape'){if($('#filters').classList.contains('open')){setFilters(false);$('#fbtn').focus();return}if(!$('#submit').hidden){closeSubmit();return}if($('#mapside')&&$('#mapside').classList.contains('open')){$('#mapside').classList.remove('open');return}closeEvent();return}
  if(location.pathname==='/review'&&!/input|textarea|select/i.test(document.activeElement.tagName)){const k=e.key.toLowerCase();if(k==='a')reviewAct('ok');if(k==='r')reviewAct('no');if(k==='s')reviewAct('skip')}
  if(!$('#page').hidden||!$('#submit').hidden||/input|textarea|select/i.test(document.activeElement.tagName)||state.view!=='walk')return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){street.scrollBy({left:(e.key==='ArrowRight'?1:-1)*street.clientWidth*.6,behavior:'smooth'});e.preventDefault()}
});
let sTick=false;
street.addEventListener('scroll',()=>{if(sTick)return;sTick=true;requestAnimationFrame(()=>{sTick=false;syncMini();
  const[a,b]=extent(),pos=state.view==='walk'?street.scrollLeft:street.scrollTop;
  if(pos+b>a-1600&&canLoadMore()){state.cycles++;appendCycle(state.cycles-1);buildMini();updateCount()}})});

/* ═════════ controls ═════════ */
function syncControls(){for(const g of $$('.grp')){const k=g.dataset.k;for(const b of $$('button',g)){const on=String(state[k])===b.dataset.v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}}}
for(const b of $$('.grp button,#night,#fbtn'))b.style.setProperty('--r',((hash(b.textContent)%7)-3)*.5+'deg');
$('#filters').addEventListener('click',e=>{
  const b=e.target.closest('.grp button');if(!b)return;const k=b.closest('.grp').dataset.k;let v=b.dataset.v;
  if(k==='view'){state.view=v;document.body.dataset.view=v;if(v==='list'||v==='map')state.cycles=Math.max(state.cycles,2)}
  else state[k]=v;
  if(k!=='view')state.cycles=1;
  syncControls();layout();render();
});
let qT;$('#q').addEventListener('input',e=>{clearTimeout(qT);qT=setTimeout(()=>{state.q=e.target.value.trim();state.cycles=1;render()},180)});
$('#night').onclick=()=>{state.night=!state.night;document.body.classList.toggle('night',state.night);$('#night').classList.toggle('on',state.night);$('#night').setAttribute('aria-pressed',state.night)};
function setFilters(open){$('#filters').classList.toggle('open',open);$('#fbtn').setAttribute('aria-expanded',open)}
$('#fbtn').onclick=()=>setFilters(!$('#filters').classList.contains('open'));
$('#fclose').onclick=()=>{setFilters(false);$('#fbtn').focus()};
document.addEventListener('pointerdown',e=>{if($('#filters').classList.contains('open')&&!e.target.closest('#filters,#fbtn'))setFilters(false)});
window.addEventListener('popstate',route);
function go(p){if(location.pathname!==p){history.pushState(null,'',p)}route()}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  const p=a.getAttribute('href');if(!/^\/(events|venues|series|organizers|my-wall|map|share|email|post|sign-in)?(\/|$)/.test(p))return;e.preventDefault();go(p)});
let rT;window.addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{if(layout())render(true)},150)});


/* ═════════ submit an event (real build: insert into events with status='pending' → existing admin review queue) ═════════ */
const SWATCH=['#ff5a36','#ffd400','#b6ff3b','#7ee081','#22d3ee','#2a6f97','#a855f7','#ff48b0','#e11d2a','#c8102e','#0f3b4a','#111111'];
const lum=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
let draft=null;
function nextSat(){const d=new Date(TODAY);d.setDate(d.getDate()+((6-d.getDay()+7)%7||7));return ymd(d)}
function draftEvent(){
  const [y,m,d]=draft.date.split('-').map(Number),[hh,mm]=(draft.time||'19:00').split(':').map(Number);
  const start=new Date(y,m-1,d,hh,mm);let end=new Date(start.getTime()+3*3600e3);
  if(draft.endTime){const[eh,em]=draft.endTime.split(':').map(Number);end=new Date(y,m-1,d,eh,em);if(end<=start)end.setDate(end.getDate()+1)}
  const c1=draft.c1,c2=draft.tpl==='stack'?(lum(c1)>.6?'#111':'#fff8ec'):draft.tpl==='fest'?'#1e1b4b':'#111';
  return {id:'draft-'+draft.n,slug:'draft',title:draft.title||'Your Event Name',sub:draft.sub||'One line about what makes it great',cat:draft.cat,city:draft.city,venue:draft.venue||'Venue name',area:draft.area||'Neighborhood',
    price:draft.free?'Free':(draft.price?('$'+draft.price.replace(/^\$/,'')):'$10'),tpl:draft.img?'flyer':draft.tpl,img:draft.img,ar:draft.img?draft.ar:undefined,c1,c2,start,end,acts:draft.acts};
}
function openSubmit(){
  draft={n:Date.now(),title:'',sub:'',cat:'gaming',city:'Jacksonville',venue:'',area:'',date:nextSat(),time:'19:00',endTime:'',free:false,price:'',ticket:'',tpl:'stack',c1:'#ff5a36',img:null,ar:.72,email:'',repeat:'once'};
  const S=$('#submit');
  S.innerHTML=`<button class="sub-x" aria-label="Close">✕</button><section class="sub-wall" aria-label="Live poster preview"><div class="hint">live preview: this is your spot on the wall</div><div class="pv"></div></section>
  <section class="sub-side"><form class="clip" id="sf" novalidate>
   <h2>Post an event</h2><p class="lede">Gaming, art or music happening around Jax, St. Aug or Gainesville? Paste it up. We review everything before it goes on the wall.</p>
   <fieldset><legend><b>1</b> The basics</legend>
    <label class="f"><span>Event name *</span><input name="title" required maxlength="60" placeholder="Riverside Rumble"></label>
    <label class="f"><span>One-liner</span><input name="sub" maxlength="90" placeholder="Weekly fighting-game bracket + friendlies"></label>
    <div class="chips" data-k="cat"><button type="button" data-v="gaming">Gaming</button><button type="button" data-v="art">Art</button><button type="button" data-v="music">Music</button></div>
   </fieldset>
   <fieldset><legend><b>2</b> When &amp; where</legend>
    <div class="row3"><label class="f"><span>Date *</span><input type="date" name="date" required></label><label class="f"><span>Starts *</span><input type="time" name="time" required></label><label class="f"><span>Ends</span><input type="time" name="endTime"></label></div>
    <label class="f"><span>Repeats</span><select name="repeat"><option value="once">One-time</option><option value="weekly">Every week</option><option value="monthly">Every month</option></select></label>
    <label class="f"><span>Venue *</span><input name="venue" required maxlength="50" placeholder="Start typing… (matches saved venues)"></label>
    <div class="row2"><label class="f"><span>Neighborhood</span><input name="area" maxlength="30" placeholder="Riverside"></label>
    <label class="f"><span>City *</span><select name="city"><option>Jacksonville</option><option>Jax Beach</option><option>St. Augustine</option><option>Gainesville</option></select></label></div>
   </fieldset>
   <fieldset><legend><b>3</b> Tickets</legend>
    <label class="chk"><input type="checkbox" name="free"> It's free</label>
    <div class="row2"><label class="f"><span>Price</span><input name="price" inputmode="decimal" placeholder="10"></label><label class="f"><span>Ticket / RSVP link</span><input type="url" name="ticket" placeholder="https://"></label></div>
   </fieldset>
   <fieldset><legend><b>4</b> Make the poster</legend>
    <div class="styles" id="styles"></div>
    <div class="swatches" id="sw">${SWATCH.map(c=>`<button type="button" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')}</div>
    <label class="upload"><b>⇪</b><span id="upl">Got your own flyer? Upload it instead.<br><small>JPG/PNG. We keep the event details as text too, so search still reads it.</small></span><input type="file" accept="image/*" name="img"></label>
   </fieldset>
   <fieldset><legend><b>5</b> You</legend>
    <label class="f"><span>Your email * (never shown)</span><input type="email" name="email" required placeholder="you@example.com"></label>
    <label class="chk"><input type="checkbox" name="org"> I'm the organizer, or I have their OK to post this</label>
    <label class="chk"><input type="checkbox" name="news" checked> Email me when it's on the wall</label>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
   </fieldset>
   <button class="go" type="submit">Paste it up →</button>
   <p class="fine">We review every post before it goes up. Your email stays private: we only use it about this event (and the "on the wall" note if you tick it).</p>
  </form></section>`;
  S.hidden=false;S.classList.remove('out');void S.offsetWidth;S.classList.add('in');document.body.style.overflow='hidden';
  const fm=$('#sf');fm.date.value=draft.date;fm.time.value=draft.time;
  $('.sub-x',S).onclick=closeSubmit;
  fm.addEventListener('input',e=>{const t=e.target;if(t.type==='file')return;draft[t.name]=t.type==='checkbox'?t.checked:t.value;preview(t.name==='title'||t.name==='date')});
  $$('.chips button',fm).forEach(b=>b.onclick=()=>{draft.cat=b.dataset.v;syncSub();preview(true)});
  $('#sw').onclick=e=>{const b=e.target.closest('button');if(!b)return;draft.c1=b.dataset.c;syncSub();preview(true)};
  $('#styles').onclick=e=>{const b=e.target.closest('button');if(!b)return;draft.tpl=b.dataset.t;draft.img=null;draft.file=null;$('#upl').innerHTML='Got your own flyer? Upload it instead.';syncSub();preview()};
  fm.img.onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>5e6){toast('That image is over 5 MB');fm.img.value='';return}draft.file=f;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{draft.ar=Math.min(.85,Math.max(.6,im.width/im.height));draft.img=rd.result;$('#upl').innerHTML=`Using <b style="font:inherit">${esc(f.name)}</b>. Pick a style above to switch back.`;syncSub();preview()};im.src=rd.result};rd.readAsDataURL(f)};
  fm.onsubmit=e=>{e.preventDefault();
    if(fm.website.value)return;
    const need=['title','date','time','venue','email'].filter(n=>!fm[n].value.trim()||!fm[n].checkValidity());
    if(need.length){fm[need[0]].focus();fm[need[0]].scrollIntoView({block:'center',behavior:'smooth'});toast('Missing: '+need.join(', '));return}
    if(!fm.org.checked){toast('Tick the organizer box first');return}
    sendPost(fm);
  };
  syncSub();preview(true);fm.title.focus();
}
function syncSub(){
  $$('#sf .chips button').forEach(b=>b.classList.toggle('on',b.dataset.v===draft.cat));
  $$('#sw button').forEach(b=>b.classList.toggle('on',b.dataset.c===draft.c1));
  $$('#styles button').forEach(b=>b.classList.toggle('on',!draft.img&&b.dataset.t===draft.tpl));
}
let pvT;
function preview(thumbs){
  const ev=draftEvent(),box=$('#submit .pv');if(!box)return;
  box.innerHTML='';box.append(posterNode(ev,0,true));
  if(thumbs){clearTimeout(pvT);pvT=setTimeout(()=>{const st=$('#styles');if(!st)return;st.innerHTML='';
    for(const t of Object.keys(STYLE_NAMES)){const b=el('button');b.type='button';b.dataset.t=t;b.append(posterNode({...ev,tpl:t,img:null,ar:undefined,id:ev.id+t},0,true));b.append(document.createTextNode(STYLE_NAMES[t]));b.querySelector('a').tabIndex=-1;st.append(b)}
    syncSub()},160)}
}
function posted(slug){
  const ev={...draftEvent(),pending:true,justPosted:true,email:draft.email,source:'Submitted on ilovegaam.com'};ev.id='your-'+(slug||slugify(ev.title));ev.slug=slug||ev.id;userPending.push(ev);
  const pv=$('#submit .pv');pv.innerHTML='';const node=posterNode(ev,0,true);node.classList.add('slam');pv.append(node);
  $('#sf').outerHTML=`<div class="clip done"><h2>Pasted!</h2><p>Your poster is in the review pile. We check submissions every day and put approved events on the wall, usually within 24 hours. ${draft.news?`We'll email <b>${esc(draft.email)}</b> when it's live.`:''}</p>
   <div class="btns"><button class="btn pri" id="seeit">See it on the wall →</button><button class="btn" id="again">Post another</button></div>
   <p class="fine">Only you see the "pending" version until it's approved. Once it's up it lives at ilovegaam.com/events/${esc(ev.slug)}.</p></div>`;
  $('#again').onclick=openSubmit;
  $('#seeit').onclick=()=>{
    ev.justPosted=false;
    const c=Math.max(0,Math.floor((ev.start-TODAY)/864e5/CYCLE));const list=cycleEvents(c);list.push(ev);list.sort((x,y)=>x.start-y.start);byId.set(ev.id,ev);
    while(state.cycles<=c)state.cycles++;
    state.city='all';state.cat='all';state.when='all';state.q='';$('#q').value='';if(state.view==='list'){state.view='walk';document.body.dataset.view='walk'}
    closeSubmit();if(location.pathname.length>1)go('/');syncControls();layout();render();
    const seg=track.querySelector(`.seg[data-day="${ymd(ev.start)}"]`);
    if(seg){jumpTo(seg);const p=seg.querySelector(`[data-id="${ev.id}"]`);if(p)setTimeout(()=>p.closest('.pw').classList.add('flash'),500)}
  };
}
function closeSubmit(cb){if(typeof cb!=='function')cb=null;const S=$('#submit');if(S.hidden){cb&&cb();return}S.classList.remove('in');S.classList.add('out');setTimeout(()=>{S.hidden=true;S.classList.remove('out');S.innerHTML='';document.body.style.overflow='';cb&&cb()},RM()?0:330)}
$('#submitBtn').onclick=()=>openSubmit();

/* ═════════ shared helpers for pages ═════════ */
const RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const dPlus=n=>{const d=new Date(TODAY);d.setDate(d.getDate()+n);return d};
const userPending=[];
const VENUES=DATA.venues;
const CITYC={'Jacksonville':[30.32,-81.66],'Jax Beach':[30.29,-81.39],'St. Augustine':[29.894,-81.314],'Gainesville':[29.651,-82.325]};
const venueOf=e=>VENUES[e.venue]||{addr:e.area,type:'Venue',lat:(CITYC[e.city]||CITYC.Jacksonville)[0],lng:(CITYC[e.city]||CITYC.Jacksonville)[1],about:''};
const vslug=n=>slugify(n);
const SERIES=DATA.series;
const ORGS=DATA.orgs;
const allLoaded=()=>{const a=[];for(let c=0;c<Math.max(state.cycles,2);c++)a.push(...cycleEvents(c));return a.concat(userPending.filter(e=>!byId.has(e.id)||true)).filter((e,i,arr)=>arr.indexOf(e)===i)};
const pastEvents=()=>cycleEvents(-1).filter(e=>e.start<TODAY);
const fmtLong=e=>`${F.dowL(e.start)}, ${e.start.toLocaleDateString('en-US',{month:'long',day:'numeric'})} · ${F.time(e.start)}`;
function ldEvent(e){const v=venueOf(e);return {'@context':'https://schema.org','@type':'Event',name:e.title,description:e.sub,startDate:isoLocal(e.start),endDate:isoLocal(e.end),eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',url:'https://ilovegaam.com/events/'+e.slug,image:'https://ilovegaam.com/og/'+e.slug+'.png',location:{'@type':'Place',name:e.venue,url:'https://ilovegaam.com/venues/'+vslug(e.venue),address:{'@type':'PostalAddress',streetAddress:v.addr,addressLocality:e.city,addressRegion:'FL',addressCountry:'US'},geo:{'@type':'GeoCoordinates',latitude:v.lat,longitude:v.lng}},offers:{'@type':'Offer',price:/^free/i.test(e.price)?'0':e.price.replace(/[^0-9.]/g,''),priceCurrency:'USD',availability:'https://schema.org/InStock',url:'https://ilovegaam.com/events/'+e.slug},...(SERIES[e.title]?{superEvent:{'@type':'EventSeries',name:e.title,url:'https://ilovegaam.com/series/'+SERIES[e.title].slug}}:{}),...(e.acts?{performer:e.acts.map(n=>({'@type':'MusicGroup',name:n}))}:{}),organizer:{'@type':'Organization',name:(Object.values(ORGS).find(o=>o.titles.includes(e.title))||{name:e.venue}).name}}}
function crawlBox(text,ld){return `<details class="crawl"><summary>What search engines &amp; AI see on this page</summary><div class="crawl-cols"><div><h4>Plain HTML text (no JavaScript)</h4><pre>${esc(text)}</pre></div><div><h4>JSON-LD structured data</h4><pre>${esc(JSON.stringify(ld,null,2))}</pre></div></div></details>`}
function strip(evs,{wall='w-ply',w=150,past=false,cancel=null}={}){
  if(!evs.length)return `<p style="color:#a3a3a3">Nothing pasted here yet.</p>`;
  return `<div class="band strip ${wall}">${evs.map(e=>`<div class="st-item"><div data-ev="${e.id}" data-w="${w}"${past?' data-past="1"':''}></div><span>${F.dow(e.start)} ${F.mon(e.start)} ${F.day(e.start)}</span></div>`).join('')}</div>`;
}
function fillPosters(root){
  for(const h of $$('[data-ev]',root)){const ev=byId.get(h.dataset.ev);if(!ev)continue;const w=+h.dataset.w||150,ar=ev.ar||AR[ev.tpl];
    const past=!!h.dataset.past,n=posterNode(ev,0,!past&&!h.dataset.worn);
    if(past){n.querySelector('.pin')?.remove();n.append(el('div','stamp-past','THIS HAPPENED'))}
    n.style.width=w+'px';n.style.height=(w/ar)+'px';h.replaceWith(n)}
}
function miniMap(lat,lng,label){
  const r=rng('mm'+label);let roads='';for(let i=0;i<9;i++){const y=20+r()*200,a=(r()-.5)*30;roads+=`<path d="M-20 ${y} L420 ${y+Math.tan(a*Math.PI/180)*440}" stroke="#fff" stroke-width="${i%3?3:7}" opacity=".9"/>`}
  for(let i=0;i<7;i++){const x=20+r()*360,a=(r()-.5)*20;roads+=`<path d="M${x} -20 L${x+Math.tan(a*Math.PI/180)*280} 260" stroke="#fff" stroke-width="${i%3?3:6}" opacity=".9"/>`}
  const water=lng>-81.45?`<path d="M330 -10 C 300 80, 350 160, 320 260 L 420 260 L 420 -10Z" fill="#9cc3d5"/>`:lng>-81.75&&lat>30.25?`<path d="M-10 170 C 90 150, 160 210, 260 190 S 380 230, 420 210 L420 260 L-10 260Z" fill="#9cc3d5"/>`:'';
  return `<svg class="minimap" viewBox="0 0 400 240" role="img" aria-label="Map showing ${esc(label)}"><rect width="400" height="240" fill="#e9dfc7"/>${water}<g>${roads}</g><g transform="translate(200 112)"><circle r="34" fill="#e11d48" opacity=".14"/><path d="M0 18 C -4 8,-14 0,-14 -10 A14 14 0 1 1 14 -10 C 14 0,4 8,0 18Z" fill="#e11d48" stroke="#111" stroke-width="2"/><circle cy="-10" r="5" fill="#fff"/></g><text x="200" y="160" text-anchor="middle" font-family="Anton,Impact" font-size="18" fill="#111">${esc(label.toUpperCase())}</text></svg>`;
}
let lastRect=null,lastPoster=null;
track.addEventListener('click',e=>{const p=e.target.closest('.poster');if(p&&!moved){lastPoster=p.closest('.pw');lastRect=lastPoster.getBoundingClientRect()}},true);

/* ═════════ save / pin ═════════ */
const saved=new Set((()=>{try{return JSON.parse(localStorage.getItem('gaam-saved')||'[]')}catch(_){return []}})());
const going=new Set();
function persist(){try{localStorage.setItem('gaam-saved',JSON.stringify([...saved]))}catch(_){}$('#pinCount').textContent=saved.size}
function toggleSave(id,btn){
  const on=!saved.has(id);on?saved.add(id):saved.delete(id);persist();pushPin(id,on);
  for(const b of $$(`[data-save="${CSS.escape(id)}"]`)){b.classList.toggle('on',on);if(on&&b.classList.contains('pin')){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}if(b.classList.contains('saveb'))b.textContent=on?'Pinned':'Pin it'}
  toast(on?'Pinned to your wall':'Unpinned');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(b){e.preventDefault();e.stopPropagation();toggleSave(b.dataset.save,b)}},true);
persist();

/* ═════════ page layer + router ═════════ */
const PAGE=$('#page');
function openLayer(L){L.hidden=false;L.classList.remove('layer-out');void L.offsetWidth;L.classList.add('layer-in')}
function closeLayer(L,cb){if(L.hidden){cb&&cb();return}L.classList.remove('layer-in');L.classList.add('layer-out');setTimeout(()=>{L.hidden=true;L.classList.remove('layer-out');L.innerHTML='';cb&&cb()},RM()?0:220)}
function showPage(html,after){
  const was=!PAGE.hidden;PAGE.innerHTML=html;PAGE.scrollTop=0;fillPosters(PAGE);after&&after();
  
  if(!was)openLayer(PAGE);else{PAGE.classList.remove('layer-in');void PAGE.offsetWidth;PAGE.classList.add('layer-in')}
}
const pgTop=(crumbs,url)=>`<div class="pg-top"><a class="back" href="/">← Back to the wall</a><nav class="crumbs">${crumbs}</nav></div>`;
function route(){
  const h='#'+decodeURIComponent(location.pathname);let m;
  if(h==='#/map'){history.replaceState(null,'','/');closeLayer(PAGE);state.view='map';document.body.dataset.view='map';state.cycles=Math.max(state.cycles,2);syncControls();layout();render();return}
  if((m=h.match(/^#\/events\/(.+)$/)))return eventPage(m[1]);
  if((m=h.match(/^#\/venues\/(.+)$/)))return venuePage(m[1]);
  if((m=h.match(/^#\/series\/(.+)$/)))return seriesPage(m[1]);
  if((m=h.match(/^#\/organizers\/(.+)$/)))return orgPage(m[1]);
  if((m=h.match(/^#\/share\/(.+)$/)))return sharePage(m[1]);
  if(false)return hqPage();
  if(h==='#/my-wall')return myWallPage();
  if(h==='#/admin')return adminPage();
  if(h==='#/sign-in')return signInPage();
  if(h==='#/email')return emailPage();
  if(h==='#/post'){history.replaceState(null,'','/');closeLayer(PAGE);openSubmit();return}
  closeLayer(PAGE,()=>{if(lastPoster&&document.contains(lastPoster)){lastPoster.classList.remove('flash');void lastPoster.offsetWidth;lastPoster.classList.add('flash');lastPoster=null}});
}
function findEv(slug){if(byId.has(slug))return byId.get(slug);for(let c=-1;c<MAXC;c++){const e=cycleEvents(c).find(x=>x.slug===slug);if(e)return e}return userPending.find(e=>e.slug===slug)}

/* event page */
function eventPage(slug){
  const ev=findEv(slug);if(!ev){toast('Event not found');go('/');return}
  const v=venueOf(ev),ser=SERIES[ev.title],org=Object.entries(ORGS).find(([k,o])=>o.titles.includes(ev.title));
  const atVenue=allLoaded().filter(e=>e.venue===ev.venue&&e.id!==ev.id&&e.start>=TODAY).slice(0,8);
  const wk=allLoaded().filter(e=>e.id!==ev.id&&Math.abs(e.start-ev.start)<4*864e5&&!e.pending).slice(0,10);
  const ar=ev.ar||AR[ev.tpl],ph=Math.min(560,window.innerHeight*.62),pw=Math.min(ph*ar,window.innerWidth-48);
  const desc=`${ev.sub}. ${ev.title} happens at ${ev.venue} in ${ev.area}, ${ev.city}${ser?', every week':''}. ${/^free/i.test(ev.price)?'Free to attend.':`Entry is ${ev.price}.`} Listed on I Love GAAM, the wall of gaming, art and music events around Jacksonville, St. Augustine and Gainesville.`;
  const plain=`${ev.title}\n${fmtLong(ev)} – ${F.time(ev.end)}\n${ev.venue}, ${v.addr}, ${ev.city}, FL\n${ev.price} · ${CAT[ev.cat]}\n\n${desc}\n\nPart of: ${ser?ev.title+' (series)':'—'}\nMore at ${ev.venue}: ${atVenue.map(e=>e.title).join(', ')||'—'}`;
  showPage(`<div class="pg">${pgTop(`<a href="/">The wall</a> / ${esc(ev.city)} / ${CAT[ev.cat]} / <b>${esc(ev.title)}</b>`,'/events/'+ev.slug)}
   <section class="band ev-hero ${['w-brick','w-green','w-ply','w-concrete'][hash(ev.id)%4]}"><div class="evp"><div data-ev="${ev.id}" data-w="${Math.round(pw)}"></div></div>
   <div class="m-card"><div class="tp"></div><div class="mk">${CAT[ev.cat]} · ${esc(ev.city)}</div><h1 style="font:400 40px/1 Anton,Impact,sans-serif;text-transform:uppercase;margin:8px 0 6px">${esc(ev.title)}</h1><p class="ms">${esc(ev.sub)}</p>
    <dl><dt>When</dt><dd>${fmtLong(ev)} – ${F.time(ev.end)}</dd><dt>Where</dt><dd><a href="/venues/${vslug(ev.venue)}">${esc(ev.venue)}</a><br>${esc(v.addr)}, ${esc(ev.city)}, FL</dd><dt>Cost</dt><dd>${esc(ev.price)}</dd>${ser?`<dt>Series</dt><dd><a href="/series/${ser.slug}">${esc(ev.title)}</a>, ${ser.cadence.toLowerCase()}</dd>`:''}</dl>
    <div class="cardbtns"><button class="btn saveb${saved.has(ev.id)?' on':''}" data-save="${ev.id}">${saved.has(ev.id)?'Pinned':'Pin it'}</button><button class="btn goingb${going.has(ev.id)?' on':''}" id="goingb">${going.has(ev.id)?'Going ✓':"I'm going"}</button></div>
    <div class="btns"><a class="btn pri" href="${esc(ev.ticket||ev.source_url||'#')}" target="_blank" rel="noopener">Get tickets →</a><button class="btn" id="ics">+ Calendar</button><a class="btn" href="/share/${ev.slug}">Share</a></div>
    <div class="src">${ev.pending?'Pending review · only you can see this':(ev.source_url?`Listing from <a href="${esc(ev.source_url)}" target="_blank" rel="noopener">the organizer</a>`:'')}</div></div></section>
   <div class="pg-cols"><div><h2>About</h2><p>${esc(desc)}</p>${ev.acts?`<h2>Lineup</h2><p>${ev.acts.map(esc).join(' · ')}</p>`:''}
     ${ser?`<h2>Part of a series</h2><p><a class="chipl y" href="/series/${ser.slug}">${esc(ev.title)} · ${ser.cadence}</a>${org?`<a class="chipl" href="/organizers/${org[0]}">Run by ${esc(org[1].name)}</a>`:''}</p>`:''}
     ${crawlBox(plain,ldEvent(ev))}</div>
    <aside><div class="paper"><h2 style="font-size:20px">Where</h2>${miniMap(v.lat,v.lng,ev.venue)}<p style="margin:10px 0 4px"><b>${esc(ev.venue)}</b> · ${esc(v.type)}<br>${esc(v.addr)}, ${esc(ev.area)}, ${esc(ev.city)}</p><p style="margin:0"><a class="chipl y" href="/venues/${vslug(ev.venue)}">Venue page →</a><a class="chipl" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.venue+' '+ev.city+' FL')}">Directions</a></p></div></aside></div>
   <h2>More at ${esc(ev.venue)}</h2>${strip(atVenue,{wall:'w-concrete',w:140})}
   <h2>Also around then</h2>${strip(wk,{wall:'w-green',w:140})}
  </div>`,()=>{
    $('#ics',PAGE).onclick=()=>downloadICS(ev);
    $('#goingb',PAGE).onclick=e=>{const on=!going.has(ev.id);on?going.add(ev.id):going.delete(ev.id);e.target.classList.toggle('on',on);e.target.textContent=on?'Going ✓':"I'm going";if(on&&!saved.has(ev.id))toggleSave(ev.id)};
    flyIn($('.evp .pw',PAGE));
  });
}
function flyIn(hero){
  if(!hero||!lastRect||RM()){lastRect=null;return}
  const from=lastRect;lastRect=null;
  requestAnimationFrame(()=>{const to=hero.getBoundingClientRect();if(!to.width)return;
    const c=lastPoster.cloneNode(true);c.classList.add('flyer-clone');c.style.cssText+=`;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;margin:0`;
    document.body.append(c);hero.style.visibility='hidden';
    requestAnimationFrame(()=>{c.style.transform=`translate(${to.left-from.left}px,${to.top-from.top+18}px) scale(${to.width/from.width})`});
    setTimeout(()=>{hero.style.visibility='';c.remove()},440)});
}

/* venue page */
function venuePage(slug){
  const name=Object.keys(VENUES).find(n=>vslug(n)===slug);if(!name){go('/');return}
  const v=VENUES[name],up=allLoaded().filter(e=>e.venue===name&&e.start>=TODAY&&!e.pending),past=pastEvents().filter(e=>e.venue===name);
  const city=(up[0]||past[0]||{city:''}).city,ser=[...new Set(up.map(e=>e.title))].filter(t=>SERIES[t]);
  const ld={'@context':'https://schema.org','@type':v.type.includes('Music')?'MusicVenue':'Place',name,url:'https://ilovegaam.com/venues/'+slug,description:v.about,address:{'@type':'PostalAddress',streetAddress:v.addr,addressLocality:city,addressRegion:'FL'},geo:{'@type':'GeoCoordinates',latitude:v.lat,longitude:v.lng},event:up.slice(0,10).map(e=>({'@type':'Event',name:e.title,startDate:isoLocal(e.start),url:'https://ilovegaam.com/events/'+e.slug}))};
  const plain=`${name}\n${v.type} · ${v.addr}, ${city}, FL\n${v.about}\n\nUpcoming:\n${up.map(e=>`- ${fmtLong(e)}: ${e.title} (${e.price})`).join('\n')}\n\nPast:\n${past.map(e=>`- ${e.start.toLocaleDateString('en-US')}: ${e.title}`).join('\n')}`;
  showPage(`<div class="pg">${pgTop(`<a href="/">The wall</a> / ${esc(city)} / Venues / <b>${esc(name)}</b>`,'/venues/'+slug)}
   <header class="sign"><div class="kick">${esc(v.type)} · ${esc(city)}</div><h1>${esc(name)}</h1><p>${esc(v.about)}</p><div class="acts"><button class="chipl y" data-save="venue:${slug}">Follow venue</button><a class="chipl" href="#" onclick="toast('Calendar feed: /venues/${slug}.ics');return false">Subscribe (calendar)</a><a class="chipl" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name+' '+city+' FL')}">Directions</a></div></header>
   <div class="twocol" style="margin-top:26px"><div><h2>Coming up here · ${up.length}</h2>${strip(up,{wall:'w-brick',w:150})}
     ${ser.length?`<h2>Recurring here</h2><p>${ser.map(t=>`<a class="chipl y" href="/series/${SERIES[t].slug}">${esc(t)} · ${SERIES[t].cadence}</a>`).join('')}</p>`:''}
     <h2>This happened</h2><p style="color:#a3a3a3;margin-top:-4px">Past events stay up, so the history of the scene stays searchable.</p>${strip(past,{wall:'w-concrete',w:130,past:true})}</div>
    <aside><div class="paper">${miniMap(v.lat,v.lng,name)}<p style="margin:10px 0 0"><b>${esc(v.addr)}</b><br>${esc(city)}, FL</p></div></aside></div>
   ${crawlBox(plain,ld)}</div>`);
}

/* series page */
function seriesPage(slug){
  const title=Object.keys(SERIES).find(t=>SERIES[t].slug===slug);if(!title){go('/');return}
  const S=SERIES[title],up=allLoaded().filter(e=>e.title===title&&e.start>=TODAY).sort((a,b)=>a.start-b.start),past=pastEvents().filter(e=>e.title===title);
  const nx=up[0],org=ORGS[S.org],days=nx?Math.round((new Date(nx.start).setHours(0,0,0,0)-TODAY)/864e5):0;
  const ld={'@context':'https://schema.org','@type':'EventSeries',name:title,url:'https://ilovegaam.com/series/'+slug,organizer:{'@type':'Organization',name:org.name},eventSchedule:nx?{'@type':'Schedule',repeatFrequency:'P1W',byDay:'https://schema.org/'+F.dowL(nx.start),startTime:F.time(nx.start)}:undefined,subEvent:up.map(e=>({'@type':'Event',name:e.title,startDate:isoLocal(e.start),url:'https://ilovegaam.com/events/'+e.slug}))};
  showPage(`<div class="pg">${pgTop(`<a href="/">The wall</a> / Series / <b>${esc(title)}</b>`,'/series/'+slug)}
   <header class="sign series"><div class="kick">${CAT[nx?nx.cat:'gaming']} series · run by <a href="/organizers/${S.org}" style="color:#ffd400">${esc(org.name)}</a></div><h1>${esc(title)}</h1>${nx?`<p>${esc(nx.sub)} at <a href="/venues/${vslug(nx.venue)}" style="color:#fff">${esc(nx.venue)}</a>, ${esc(nx.area)}.</p><div class="cadence">${S.cadence} · ${F.dowL(nx.start)}s ${F.time(nx.start)}</div>`:''}<div class="acts"><button class="chipl y" data-save="series:${slug}">Follow series</button><a class="chipl" href="#" onclick="toast('Calendar feed: /series/${slug}.ics');return false">Add every date to my calendar</a></div></header>
   ${nx?`<section class="band next w-green" style="margin-top:26px"><div data-ev="${nx.id}" data-w="200" data-worn="1"></div><div><div style="font:700 11px 'Space Mono';letter-spacing:.16em;text-transform:uppercase;color:#ffd400">Next one</div><div class="count-big">${days===0?'Tonight':days===1?'Tomorrow':`In ${days} days`}</div><p style="font:400 16px 'Special Elite',monospace">${fmtLong(nx)}<br>${esc(nx.venue)} · ${esc(nx.price)}</p><a class="chipl y" href="/events/${nx.slug}">Event page →</a></div></section>`:''}
   <h2>Upcoming dates · ${up.length}</h2>${strip(up,{wall:'w-ply',w:130})}
   <h2>This happened</h2>${strip(past,{wall:'w-concrete',w:120,past:true})}
   ${crawlBox(`${title}\n${S.cadence}, run by ${org.name}\n\nUpcoming:\n${up.map(e=>'- '+fmtLong(e)+' at '+e.venue).join('\n')}`,ld)}</div>`);
}

/* organizer public page */
function orgPage(slug){
  const o=ORGS[slug];if(!o){go('/');return}
  const up=allLoaded().filter(e=>o.titles.includes(e.title)&&e.start>=TODAY&&!e.pending).sort((a,b)=>a.start-b.start),ser=o.titles.filter(t=>SERIES[t]);
  showPage(`<div class="pg">${pgTop(`<a href="/">The wall</a> / Organizers / <b>${esc(o.name)}</b>`,'/organizers/'+slug)}
   <header class="sign"><div class="kick">Organizer · verified</div><h1>${esc(o.name)}</h1><p>${esc(o.about)}</p><div class="acts"><button class="chipl y" data-save="org:${slug}">Follow</button><a class="chipl" href="#" onclick="toast('Instagram link');return false">Instagram</a><a class="chipl" href="#" onclick="toast('Discord invite');return false">Discord</a>${slug==='riverside-fgc'?'<a class="chipl" href="/organizer">Organizer HQ (you) →</a>':''}</div></header>
   ${ser.length?`<h2>Series</h2><p>${ser.map(t=>`<a class="chipl y" href="/series/${SERIES[t].slug}">${esc(t)} · ${SERIES[t].cadence}</a>`).join('')}</p>`:''}
   <h2>On the wall · ${up.length}</h2>${strip(up,{wall:'w-brick',w:150})}
   ${crawlBox(`${o.name}\n${o.about}\n\nUpcoming:\n${up.map(e=>'- '+fmtLong(e)+': '+e.title).join('\n')}`,{'@context':'https://schema.org','@type':'Organization',name:o.name,description:o.about,url:'https://ilovegaam.com/organizers/'+slug,event:up.map(e=>({'@type':'Event',name:e.title,startDate:isoLocal(e.start)}))})}</div>`);
}

/* organizer HQ (private dashboard) */
function hqPage(){
  const o=ORGS['riverside-fgc'],evs=allLoaded().filter(e=>o.titles.includes(e.title)).sort((a,b)=>a.start-b.start).slice(0,8),past=pastEvents().filter(e=>o.titles.includes(e.title));
  const r=rng('hq'),rows=[...userPending,...evs,...past].map(e=>{const st=e.pending?'pend':e.start<TODAY?'past':'ok';const views=e.pending?0:Math.round(80+r()*420),sv=Math.round(views*(.04+r()*.08));
    return `<tr><td class="thumb"><div data-ev="${e.id}" data-w="42"></div></td><td><div class="tt"><a href="/events/${e.slug}" style="color:#111;text-decoration:none">${esc(e.title)}</a></div><small>${fmtLong(e)} · ${esc(e.venue)}</small></td><td><span class="pill ${st}">${st==='ok'?'On the wall':st==='pend'?'In review':'This happened'}</span></td><td>${views}</td><td>${sv}</td><td style="white-space:nowrap"><button class="mini-btn" onclick="toast('Opens the poster editor')">Edit</button><button class="mini-btn" onclick="toast('Copies it to a new date')">Duplicate</button>${st==='ok'?`<button class="mini-btn" onclick="toast('Marks it CANCELLED; the page stays up')">Cancel</button>`:''}</td></tr>`}).join('');
  showPage(`<div class="pg">${pgTop('<b>Organizer HQ</b> · private','/hq')}
   <div class="hq-top"><div><div style="font:700 11px 'Space Mono';letter-spacing:.16em;text-transform:uppercase;color:#ffd400">Signed in as Riverside FGC</div><h1>Organizer HQ</h1></div><div><a class="chipl" href="/organizers/riverside-fgc">View public page</a><button class="post" onclick="openSubmit()">+ Post an event</button></div></div>
   <div class="stats"><div class="stat" style="--r:-1deg"><span>Poster views · 30 days</span><b>1,284</b><i>+18%</i></div><div class="stat" style="--r:.8deg"><span>Pins</span><b>96</b><i>+11%</i></div><div class="stat" style="--r:-.5deg"><span>Ticket clicks</span><b>41</b><i>+6%</i></div><div class="stat" style="--r:1deg"><span>Followers</span><b>212</b><i>+9</i></div></div>
   <h2>Your listings</h2><div class="tblwrap"><table class="tbl"><thead><tr><th></th><th>Event</th><th>Status</th><th>Views</th><th>Pins</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
   <div class="twocol" style="margin-top:26px"><div class="paper"><h2 style="font-size:20px">Claim a venue or series</h2><p style="margin-top:0">Claiming lets you edit listings, fix details and see stats. We verify by email or a DM from the venue's account.</p>
     <p><span class="chipl y">The Pixel Pit · claimed ✓</span><span class="chipl y">Riverside Rumble · claimed ✓</span><button class="chipl" onclick="toast('Request sent to the GAAM team')">Hall of Gamers · request access</button></p></div>
    <div class="paper"><h2 style="font-size:20px">Tips</h2><p style="margin:0">Events with a one-liner and a price get about twice the pins. Weekly events: post once as a series and every date gets its own page.</p><p class="fine">Numbers on this screen are sample data.</p></div></div></div>`);
}

/* my wall (corkboard) */
function myWallPage(){
  const evs=[...saved].map(id=>byId.get(id)||findEv(id)).filter(Boolean).sort((a,b)=>a.start-b.start),r=rng('cork');
  const cols=['#e11d48','#2563eb','#16a34a','#f59e0b','#a855f7'];
  showPage(`<div class="pg">${pgTop('<b>My pins</b>','/me')}
   <div class="hq-top" style="margin-bottom:18px"><div><h1 style="font:400 44px/1 Anton,Impact,sans-serif;text-transform:uppercase;margin:0">My wall</h1><p style="margin:6px 0 0;color:#a3a3a3">${evs.length} pinned. ${sess.get()?'Saved to your account.':'Saved on this device. <a href="/sign-in" style="color:#ffd400">Sign in</a> to see them on your other devices.'}</p></div><div></div></div>
   <div class="cork">${evs.length?evs.map(e=>`<div class="st-item" style="--rr:${((r()-.5)*6).toFixed(1)}deg"><span class="pin tack" style="--tc:${cols[Math.floor(r()*cols.length)]}"></span><div data-ev="${e.id}" data-w="150"></div><span>${e.start<TODAY?'Been there':F.dow(e.start)+' '+F.mon(e.start)+' '+F.day(e.start)}</span></div>`).join(''):`<div class="cork-empty">Nothing pinned yet.<small>Hover a poster on the wall and tap the pin at the top (on phones it's always showing).</small></div>`}</div></div>`,
   ()=>{for(const it of $$('.cork .st-item',PAGE)){const pw=$('.pw',it);if(pw){pw.style.setProperty('--tf',`rotate(${it.style.getPropertyValue('--rr')})`);const tk=$('.tack',it);pw.append(tk)}}});
}

/* review queue */
let rvQueue=[],rvDone={ok:0,no:0};
function sampleSubs(){
  const mk=(o,d,t)=>{const s=new Date(TODAY);s.setDate(s.getDate()+d);const[h,m]=t.split(':').map(Number);s.setHours(h,m);const ev={...o,start:s,end:new Date(s.getTime()+3*36e5)};ev.id=ev.slug='rv-'+slugify(o.title)+'-'+ymd(s);byId.set(ev.id,ev);return ev};
  return [
   mk({title:'Anime Trivia Night',sub:'Teams of four, prizes from local shops',cat:'gaming',city:'Jacksonville',venue:'Rooftop Nine',area:'Brooklyn',price:'$5',tpl:'comic',c1:'#ff48b0',c2:'#22d3ee',source:'Eventbrite import',checks:[['','Venue matched: Rooftop Nine'],['','No duplicate found'],['','Description and price present']]},4,'19:30'),
   mk({title:'Smash Weekly @ Pixel Pit',sub:'weekly smash',cat:'gaming',city:'Jacksonville',venue:'The Pixel Pit',area:'Riverside',price:'$10',tpl:'stack',c1:'#ffd400',c2:'#111',source:'start.gg import',checks:[['warn','Possible duplicate: Riverside Rumble, same venue, same night, starts 30 min apart'],['','Venue matched: The Pixel Pit'],['warn','One-liner is 2 words']]},7,'19:30'),
   mk({title:'Mural Jam',sub:'come out!!!',cat:'art',city:'Jacksonville',venue:'Wheatpaste Studio',area:'Murray Hill',price:'Free',tpl:'xerox',c1:'#ffd400',source:'Submitted by mia@… (first-time submitter)',checks:[['warn','Description is only "come out!!!"; ask for details or rewrite'],['','Venue matched: Wheatpaste Studio'],['warn','No end time']]},9,'16:00'),
   mk({title:'Synth Swap Meet',sub:'Buy, sell and trade synths, pedals and drum machines',cat:'music',city:'Gainesville',venue:'The Cellar',area:'Downtown',price:'Free',tpl:'fest',c1:'#a855f7',c2:'#1e1b4b',source:'Submitted by organizer (verified)',checks:[['','Organizer is verified'],['','Venue matched: The Cellar'],['','No duplicate found']]},11,'12:00')
  ];
}

/* weekly digest email */
function digestPage(){
  const wk=cycleEvents(0).filter(e=>e.start-TODAY<7*864e5),feat=[...wk.filter(e=>e.featured),...wk].filter((e,i,a)=>a.indexOf(e)===i).slice(0,3);
  const nextFeat=cycleEvents(0).filter(e=>e.featured);const hero=(feat.length>=3?feat:[...nextFeat,...wk]).filter((e,i,a)=>a.indexOf(e)===i).slice(0,3);
  const days=new Map();for(const e of wk){const k=ymd(e.start);if(!days.has(k))days.set(k,[]);days.get(k).push(e)}
  const pins=[...saved].map(id=>byId.get(id)).filter(e=>e&&e.start>=TODAY).slice(0,3);
  showPage(`<div class="pg">${pgTop('<b>Weekly email</b> · preview','/email/weekly')}
   <div class="inbox"><div class="inbox-h"><b>This week on the wall: ${esc(hero.map(e=>e.title).slice(0,2).join(', '))} + ${Math.max(0,wk.length-2)} more</b>I Love GAAM &lt;wall@ilovegaam.com&gt; <small>· to you · Thursday 9:00 AM</small><br><small>Your Jax + Gainesville picks for the week, pasted fresh.</small></div>
   <div class="mail"><div class="mail-hd"><span class="logo"><i>i</i><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21.5 1.6 11.2A6 6 0 0 1 12 3.7a6 6 0 0 1 10.4 7.5Z"/></svg><span>GAAM</span></span><p>Fresh posters for ${F.mon(TODAY)} ${F.day(TODAY)} – ${F.mon(dPlus(6))} ${F.day(dPlus(6))}</p></div>
    <div class="mail-hero"><h2>Don't miss these</h2><div class="row">${hero.map(e=>`<div data-ev="${e.id}" data-w="170"></div>`).join('')}</div></div>
    ${pins.length?`<div class="mail-sec"><h3>You pinned</h3>${pins.map(mrow).join('')}</div>`:''}
    <div class="mail-sec">${[...days].map(([k,l])=>`<h3>${l[0].start.toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'})}</h3>${l.map(mrow).join('')}`).join('')}</div>
    <a class="mail-cta" href="#" onclick="openSubmit();return false">Got an event? Paste it up →</a>
    <div class="mail-ft">You get this because you follow <b>Jacksonville</b> and <b>Gaming</b>. <a href="#">Change what you follow</a> · <a href="#">Unsubscribe</a><br>I Love GAAM, a GAAM Good project · Jacksonville, FL<br><i>In the real email the posters are images rendered by the share-image function, with the text repeated below for screen readers and image-blocking inboxes.</i></div></div></div></div>`);
}
const mrow=e=>`<div class="mail-row"><div data-ev="${e.id}" data-w="44"></div><div><a href="/events/${e.slug}">${esc(e.title)}</a><br>${F.time(e.start)} · ${esc(e.venue)}, ${esc(CITY[e.city])}</div><b>${esc(e.price)}</b></div>`;

/* share images */
function sharePage(slug){
  const ev=findEv(slug);if(!ev){go('/');return}const ar=ev.ar||AR[ev.tpl];
  const sw=Math.min(190,330*ar),qh=290,ow=150;
  showPage(`<div class="pg">${pgTop(`<a href="/events/${ev.slug}">${esc(ev.title)}</a> / <b>Share images</b>`,'/og/'+ev.slug+'.png')}
   <p style="max-width:720px;color:#d4d4d4;margin-top:0">Every approved poster gets share images automatically, made from the same live poster, so links look like the wall wherever they land. The link preview is also the image search engines see.</p>
   <div class="shares">
    <div class="sh"><h4>Story · 1080 × 1920</h4><div class="frame story"><div class="fbg"></div><div class="stk" style="top:22px;left:18px">ilovegaam.com</div><div class="fp" style="left:${(270-sw)/2}px;top:70px"><div data-ev="${ev.id}" data-w="${Math.round(sw)}"></div></div><div class="tp" style="left:20px;right:20px;bottom:30px"><b>${F.dow(ev.start)} ${F.mon(ev.start)} ${F.day(ev.start)} · ${F.time(ev.start)}</b>${esc(ev.venue)} · ${esc(ev.city)}<br>Pin it on the wall ↗</div></div><button class="btn" onclick="toast('Real build: rendered by the og function as PNG')">Download</button></div>
    <div class="sh"><h4>Square post · 1080 × 1080</h4><div class="frame square"><div class="fbg"></div><div class="fp" style="left:22px;top:${(360-qh)/2}px"><div data-ev="${ev.id}" data-w="${Math.round(qh*ar)}"></div></div><div style="position:absolute;left:${Math.round(qh*ar)+40}px;right:14px;top:40px;color:#f4efe4;font:400 15px/1.3 'Special Elite',monospace"><div style="font:400 26px/1 'Black Ops One',Impact;color:#ffd400">${F.dow(ev.start)}<br>${F.mon(ev.start)} ${F.day(ev.start)}</div><p>${F.time(ev.start)}<br>${esc(ev.venue)}<br>${esc(ev.price)}</p></div><div class="stk" style="right:12px;bottom:16px">ilovegaam.com</div></div><button class="btn" onclick="toast('Real build: rendered by the og function as PNG')">Download</button></div>
    <div class="sh"><h4>Link preview · 1200 × 630 (og:image)</h4><div class="embed"><small>ilovegaam.com</small><b>${esc(ev.title)} · ${F.dow(ev.start)} ${F.mon(ev.start)} ${F.day(ev.start)}</b>${esc(ev.sub)}. ${esc(ev.venue)}, ${esc(ev.city)}.<div class="frame og"><div class="fbg"></div><div class="fp" style="left:30px;top:${(252-ow/ar)/2}px"><div data-ev="${ev.id}" data-w="${ow}"></div></div><div style="position:absolute;left:${ow+60}px;right:20px;top:36px;color:#f4efe4"><div style="font:400 30px/1 Anton,Impact;text-transform:uppercase">${esc(ev.title)}</div><div style="font:400 15px/1.4 'Special Elite',monospace;margin-top:10px">${fmtLong(ev)}<br>${esc(ev.venue)}</div></div><div class="stk" style="right:16px;bottom:14px">ilovegaam.com</div></div></div><p class="fine" style="color:#a3a3a3">How it shows in Discord. iMessage, Instagram DMs and Facebook use the same image.</p></div>
   </div></div>`);
}

/* ═════════ map view ═════════ */
const AREAS={region:{name:'NE Florida',b:[29.5,30.5,-82.55,-81.15]},jax:{name:'Jacksonville',b:[30.13,30.37,-81.76,-81.35]},staug:{name:'St. Augustine',b:[29.85,29.94,-81.36,-81.26]},gnv:{name:'Gainesville',b:[29.61,29.68,-82.39,-82.3]}};
let mapArea='region';
// A city circle is as big as its words need: grow it until every line fits inside the curve with room to spare.
const BLOB={num:34,lab:14,pad:11};
function blobSize(n,lines){
  const g=(blobSize.c??=document.createElement('canvas').getContext('2d')),w=(t,s)=>{g.font=`400 ${s}px Anton, Impact, sans-serif`;return g.measureText(t).width+t.length*.3};
  const h=BLOB.num+4+lines.length*(BLOB.lab+2),rows=[[w(String(n),BLOB.num),-h/2],...lines.map((l,i)=>[w(l.toUpperCase(),BLOB.lab),-h/2+BLOB.num+4+(i+1)*(BLOB.lab+2)])];
  let r=36+Math.min(18,n*.5);for(const[wd,y]of rows)r=Math.max(r,Math.hypot(wd/2,y)+BLOB.pad);
  return Math.ceil(r*2);
}
function renderMap(){
  const M=$('#map'),W=M.clientWidth||innerWidth,H=M.clientHeight||innerHeight-80,A=AREAS[mapArea],[la0,la1,lo0,lo1]=A.b;
  const k=Math.cos(30*Math.PI/180),sx=W/((lo1-lo0)*k),sy=H/(la1-la0),s=Math.min(sx,sy)*.9,ox=(W-(lo1-lo0)*k*s)/2,oy=(H-(la1-la0)*s)/2;
  const P=(lat,lng)=>[ox+(lng-lo0)*k*s,oy+(la1-lat)*s];
  const line=(pts,w,c,dash='')=>`<path d="${pts.map((p,i)=>(i?'L':'M')+P(p[0],p[1]).map(v=>v.toFixed(1)).join(' ')).join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dash}/>`;
  const coast=[[30.75,-81.44],[30.4,-81.4],[30.29,-81.385],[30.1,-81.36],[29.9,-81.29],[29.7,-81.22],[29.4,-81.1]];
  const sea=`<path d="${coast.map((p,i)=>(i?'L':'M')+P(p[0],p[1]).join(' ')).join('')}L${W+400} ${H+400}L${W+400} -400Z" fill="#9cc3d5"/>`;
  const river=line([[30.42,-81.42],[30.4,-81.5],[30.38,-81.56],[30.35,-81.62],[30.325,-81.65],[30.32,-81.665],[30.29,-81.68],[30.24,-81.69],[30.15,-81.68],[30.05,-81.65],[29.9,-81.62],[29.7,-81.65],[29.5,-81.68]],Math.max(4,s*.012),'#9cc3d5');
  const roads=line([[30.6,-81.62],[30.33,-81.67],[30.2,-81.6],[29.95,-81.42],[29.6,-81.3]],Math.max(2,s*.004),'#fff')+line([[30.32,-81.67],[30.3,-82.0],[30.25,-82.5]],Math.max(2,s*.004),'#fff')+line([[30.45,-82.47],[29.95,-82.42],[29.66,-82.38],[29.4,-82.3]],Math.max(2,s*.004),'#fff')+line([[30.29,-81.39],[30.29,-81.6],[30.31,-81.66]],Math.max(1.5,s*.003),'#fff')+line([[29.9,-81.31],[29.85,-81.7],[29.67,-82.32]],Math.max(1.5,s*.003),'#fff');
  const grid=Array.from({length:14},(_,i)=>`<line x1="${i*W/13}" y1="0" x2="${i*W/13}" y2="${H}" stroke="#d9cdb0" stroke-width="1"/><line x1="0" y1="${i*H/13}" x2="${W}" y2="${i*H/13}" stroke="#d9cdb0" stroke-width="1"/>`).join('');
  const evs=[];for(let c=0;c<Math.max(state.cycles,2);c++)evs.push(...cycleEvents(c).filter(e=>match(e)&&!e.pending));
  let marks='';const blobs=[];
  if(mapArea==='region'){
    const groups={'Jacksonville':['Jacksonville','jax'],'Jax Beach':['Jax Beach','jax'],'St. Augustine':['St. Augustine','staug'],'Gainesville':['Gainesville','gnv']};
    for(const[city,[lbl,area]]of Object.entries(groups)){const n=evs.filter(e=>e.city===city).length;if(!n)continue;const[x,y]=P(...CITYC[city]),lines=lbl==='St. Augustine'?['St.','Augustine']:[lbl],d=blobSize(n,lines);blobs.push({n,lines,area,city,x,y,d})}
    // keep neighbours (Jax and Jax Beach) from covering each other
    for(let it=0;it<40;it++)for(let i=0;i<blobs.length;i++)for(let j=i+1;j<blobs.length;j++){const a=blobs[i],b=blobs[j],dx=b.x-a.x,dy=b.y-a.y,q=Math.hypot(dx,dy)||1,min=(a.d+b.d)/2+8;if(q<min){const f=(min-q)/2/q;a.x-=dx*f;a.y-=dy*f;b.x+=dx*f;b.y+=dy*f}}
    for(const{n,lines,area,city,x:bx,y:by,d}of blobs){const r=d/2+6,x=Math.max(r,Math.min(W-r,bx)),y=Math.max(r+100,Math.min(H-r-34,by));
      marks+=`<button class="city-blob" data-area="${area}" style="left:${x}px;top:${y}px;width:${d}px;height:${d}px" aria-label="${n} event${n===1?'':'s'} in ${esc(city)}: zoom in"><span><b>${n}</b>${lines.map(l=>`<i>${esc(l)}</i>`).join('')}</span></button>`}
  }else{
    const byV=new Map();for(const e of evs){const v=venueOf(e);if(v.lat<la0||v.lat>la1||v.lng<lo0||v.lng>lo1)continue;if(!byV.has(e.venue))byV.set(e.venue,[]);byV.get(e.venue).push(e)}
    const pts=[...byV].map(([name,l])=>{const v=venueOf(l[0]),[x,y]=P(v.lat,v.lng);return {name,l,x,y}});
    for(let it=0;it<80;it++)for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,min=118;if(d<min){const f=(min-d)/2/d;a.x-=dx*f;a.y-=dy*f;b.x+=dx*f;b.y+=dy*f}}
    for(const pt of pts){pt.x=Math.max(70,Math.min(W-70,pt.x));pt.y=Math.max(210,Math.min(H-40,pt.y))}
    for(const{name,l,x,y}of pts){const v=venueOf(l[0]);l.sort((a,b)=>a.start-b.start);
      marks+=`<button class="mk" data-venue="${esc(name)}" style="left:${x}px;top:${y}px"><span class="fan">${l.slice(0,3).map((e,i)=>`<span style="position:absolute;left:${i*3}px;top:${i*2}px;transform:rotate(${(i-1)*6}deg)"><span data-ev="${e.id}" data-w="54"></span></span>`).reverse().join('')}<span class="cnt">${l.length}</span></span><span class="pin"></span><span class="nm">${esc(name)}</span></button>`}
  }
  M.innerHTML=`<svg class="base" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><rect width="${W}" height="${H}" fill="#e9dfc7"/>${grid}${sea}${river}${roads}</svg><div class="map-title">${A.name}</div>
   <div class="map-tabs">${Object.entries(AREAS).map(([k2,a])=>`<button data-area="${k2}" class="${k2===mapArea?'on':''}">${a.name}</button>`).join('')}</div>
   <div class="map-layer map-fade">${marks}</div><aside id="mapside"></aside><div class="map-note">${mapArea==='region'?'Tap a city to see its venues':'Tap a venue to see its events'} · your filters apply here too</div>`;
  for(const h of $$('[data-ev]',M)){const ev=byId.get(h.dataset.ev),n=posterNode(ev,0,true);n.style.width='54px';n.style.height=(54/(ev.ar||AR[ev.tpl]))+'px';n.querySelector('a').tabIndex=-1;h.replaceWith(n)}
  M.onclick=e=>{const a=e.target.closest('[data-area]');if(a){mapArea=a.dataset.area;renderMap();return}
    const mk=e.target.closest('.mk');if(mk){e.preventDefault();const l=evs.filter(x=>x.venue===mk.dataset.venue).sort((a,b)=>a.start-b.start),v=VENUES[mk.dataset.venue]||{};const side=$('#mapside');
      side.innerHTML=`<button class="x" aria-label="Close">✕</button><div style="font:700 10px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:#7a5c1e">${esc(v.type||'Venue')}</div><h3>${esc(mk.dataset.venue)}</h3><p style="margin:0 0 10px;font:400 13px 'Special Elite',monospace">${esc(v.addr||'')}</p><a class="chipl y" href="/venues/${vslug(mk.dataset.venue)}">Venue page →</a>${l.map(x=>`<div class="r"><div data-ev="${x.id}" data-w="52"></div><div><a href="/events/${x.slug}">${esc(x.title)}</a><p>${fmtLong(x)} · ${esc(x.price)}</p></div></div>`).join('')}`;
      fillPosters(side);side.classList.add('open');$('.x',side).onclick=()=>side.classList.remove('open')}};
}
window.addEventListener('resize',()=>{if(state.view==='map')renderMap()});


/* ═════════ real posting: upload the flyer (if any), then save as pending ═════════ */
const CFG=window.ILG||{};
async function sendPost(fm){
  const go=$('.go',fm);if(go.disabled)return;go.disabled=true;go.textContent='Pasting…';
  try{
    let image_url=null;
    if(draft.file){
      const ext=(draft.file.type.split('/')[1]||'jpg').replace('jpeg','jpg'),path=`submissions/${Date.now()}-${Math.random().toString(36).slice(2,8)}.${ext}`;
      const up=await fetch(`${CFG.sb}/storage/v1/object/ilovegaam-uploads/${path}`,{method:'POST',headers:{apikey:CFG.anon,Authorization:'Bearer '+CFG.anon,'Content-Type':draft.file.type,'x-upsert':'false'},body:draft.file});
      if(!up.ok)throw new Error('The image upload failed. Try a smaller JPG or PNG.');
      image_url=`${CFG.sb}/storage/v1/object/public/ilovegaam-uploads/${path}`;
    }
    const c2=draftEvent().c2;
    const r=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:draft.title,sub:draft.sub,cat:draft.cat,date:draft.date,time:draft.time,end_time:draft.endTime,repeat:draft.repeat,venue:draft.venue,area:draft.area,city:draft.city,free:!!draft.free,price:draft.price,ticket:draft.ticket,tpl:draft.tpl,c1:draft.c1,c2,email:draft.email,organizer_ok:!!fm.org.checked,news:!!fm.news.checked,website:fm.website.value,image_url})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(j.error||'Something went wrong. Try again in a minute.');
    posted(j.slug);
  }catch(err){toast(err.message);go.disabled=false;go.textContent='Paste it up →'}
}

/* ═════════ admin: sign in + review desk + add from a link ═════════ */
const AUTH_KEY='ilg-admin-session';
const sess={get(){try{return JSON.parse(localStorage.getItem(AUTH_KEY)||'null')}catch(_){return null}},set(v){try{v?localStorage.setItem(AUTH_KEY,JSON.stringify(v)):localStorage.removeItem(AUTH_KEY)}catch(_){}}};
async function authCall(path,body,token){const r=await fetch(`${CFG.sb}/auth/v1/${path}`,{method:body&&path==='user'?'PUT':'POST',headers:{apikey:CFG.anon,'Content-Type':'application/json',Authorization:'Bearer '+(token||CFG.anon)},body:JSON.stringify(body||{})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error_description||j.msg||j.message||'Sign-in failed');return j}
const keep=j=>{const o=sess.get()||{},email=j.user?.email||o.email;sess.set({...(o.email===email?o:{}),at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1e3-6e4,email})};
async function token(){const s=sess.get();if(!s)return null;if(Date.now()<s.exp)return s.at;try{keep(await authCall('token?grant_type=refresh_token',{refresh_token:s.rt}));return sess.get().at}catch(_){sess.set(null);return null}}
async function api(path,opts={}){const t=await token();if(!t)throw Object.assign(new Error('Sign in first'),{status:401});const r=await fetch(path,{...opts,headers:{...(opts.headers||{}),'Content-Type':'application/json',Authorization:'Bearer '+t}});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'Request failed'),{status:r.status});return j}

function adminPage(){
  const hp=new URLSearchParams(location.hash.slice(1));
  if(hp.get('access_token')){keep({access_token:hp.get('access_token'),refresh_token:hp.get('refresh_token'),expires_in:+hp.get('expires_in')||3600});history.replaceState(null,'','/admin');if(hp.get('type')==='recovery')return newPasswordForm()}
  if(hp.get('error_description')){history.replaceState(null,'','/admin');toast(hp.get('error_description'))}
  const desk=new URLSearchParams(location.search).get('desk');
  token().then(t=>t?(desk==='paper'?paperPage():desk==='picks'?picksPage():loadQueue()):signInForm());
}
function signInForm(msg){
  showPage(`<div class="pg">${pgTop('<b>Admin</b> · sign in','/admin')}<div class="desk" style="display:block"><form class="clip adm-form" id="adminIn" style="max-width:420px;margin:30px auto">
   <h2>Review desk</h2><p class="lede">${esc(msg||'Sign in with your GAAM login to review posts and add events.')}</p>
   <label class="f"><span>Email</span><input type="email" name="email" required autocomplete="username"></label>
   <label class="f"><span>Password</span><input type="password" name="password" required autocomplete="current-password"></label>
   <button class="go" type="submit">Sign in →</button><p class="fine"><a href="#" id="forgot" style="color:inherit">Forgot your password?</a></p></form></div></div>`,()=>{
    const fm=$('#adminIn');fm.email.focus();
    fm.onsubmit=async e=>{e.preventDefault();try{keep(await authCall('token?grant_type=password',{email:fm.email.value.trim(),password:fm.password.value}));loadQueue()}catch(err){toast(err.message)}};
    $('#forgot').onclick=async e=>{e.preventDefault();const em=fm.email.value.trim();if(!em){fm.email.focus();toast('Type your email first');return}
      try{await authCall('recover?redirect_to='+encodeURIComponent(location.origin+'/admin'),{email:em});toast('Check your email for a reset link')}catch(err){toast(err.message)}};
  });
}
function newPasswordForm(){
  showPage(`<div class="pg">${pgTop('<b>Admin</b> · new password','/admin')}<div class="desk" style="display:block"><form class="clip adm-form" id="adminPw" style="max-width:420px;margin:30px auto"><h2>Choose a new password</h2>
   <label class="f"><span>New password</span><input type="password" name="pw" required minlength="8" autocomplete="new-password"></label><button class="go" type="submit">Save →</button></form></div></div>`,()=>{
    const fm=$('#adminPw');fm.pw.focus();fm.onsubmit=async e=>{e.preventDefault();try{await authCall('user',{password:fm.pw.value},await token());toast('Password saved');const w=await who();if(w?.admin)loadQueue();else{await syncPins(true);go('/my-wall')}}catch(err){toast(err.message)}};
  });
}
async function loadQueue(){
  try{const {queue}=await api('/api/admin/queue');
    rvQueue=queue.map(e=>{const s=new Date(e.start),en=e.end?new Date(e.end):new Date(s.getTime()+3*3600e3);const ev={...e,start:s,end:en,key:e.id,id:'rv-'+e.id};byId.set(ev.id,ev);return ev});
    rvDone={ok:0,no:0};reviewPage();
  }catch(err){if(err.status===401){sess.set(null);signInForm(err.message)}else if(err.status===403)signInForm("You're signed in, but this login can't open the review desk. Use an admin login.");else toast(err.message)}
}
function reviewPage(){
  showPage(`<div class="pg">${pgTop('<b>Review queue</b> · admin','/admin')}<div class="adm-bar"><button class="btn" id="addLink">+ Add from a link</button><button class="btn" id="picksBtn">Staff picks</button><button class="btn" id="paperBtn">Paper styles</button><a class="btn" href="/email">Weekly email sign-up</a><button class="btn" id="signOut">Sign out</button></div><div class="desk"><div class="pile" id="pile"></div><div class="rv-stage" id="stage"></div><div id="rvc"></div></div><div id="addBox"></div></div>`,()=>{
    drawReview(true);$('#paperBtn').onclick=paperPage;$('#picksBtn').onclick=picksPage;$('#signOut').onclick=async()=>{await signOut();signInForm('Signed out.')};$('#addLink').onclick=addFromLink;
  });
}
function drawReview(first){
  const pile=$('#pile'),stage=$('#stage'),card=$('#rvc');if(!stage)return;
  pile.innerHTML=rvQueue.slice(1,5).map((e,i)=>`<div class="pc" style="--r:${(i%2?2:-3)+i}deg;--y:${i*22}px;z-index:${10-i}"><small>${esc(e.source||'Submitted')}</small><b>${esc(e.title)}</b>${F.dow(e.start)} ${F.mon(e.start)} ${F.day(e.start)}</div>`).join('')+`<div class="pile-n">${rvQueue.length} in the pile</div>`;
  const e=rvQueue[0];
  if(!e){stage.innerHTML=`<div class="rv-done">Pile's empty.<br><small style="font-size:18px">${rvDone.ok} approved · ${rvDone.no} rejected</small></div>`;card.innerHTML='';return}
  stage.innerHTML='';const n=posterNode(e,0,!e.paper);n.querySelector('.pin')?.remove();n.classList.add('enter');stage.append(n);
  const checks=e.checks||[];
  card.innerHTML=`<div class="rv-card"><div class="src">${esc(e.source||'')}${e.source_url?` · <a href="${esc(e.source_url)}" target="_blank" rel="noopener">source</a>`:''}${e.ticket?` · <a href="${esc(e.ticket)}" target="_blank" rel="noopener">tickets</a>`:''}</div><h3>${esc(e.title)}</h3><dl><dt>When</dt><dd>${fmtLong(e)}</dd><dt>Where</dt><dd>${esc(e.venue)}${e.area?', '+esc(e.area):''}, ${esc(e.city)}</dd><dt>Price</dt><dd>${esc(e.price)}</dd><dt>About</dt><dd>${esc(e.description||e.sub||'—')}</dd>${e.repeat?`<dt>Repeats</dt><dd>${esc(e.repeat)} (add the next dates by hand)</dd>`:''}${e.note?`<dt>Note</dt><dd>${esc(e.note)}</dd>`:''}</dl><ul class="checks">${checks.map(([c,t])=>`<li class="${c}">${esc(t)}</li>`).join('')}</ul>
   <label class="f"><span>Paper</span>${paperSelect(e.paper,'id="rvPaper"')}</label>
   <div class="rv-act"><button class="btn ok" onclick="reviewAct('ok')">Approve<span class="kbd">A</span></button><button class="btn no" onclick="reviewAct('no')">Reject<span class="kbd">R</span></button><button class="btn sk" onclick="reviewAct('skip')">Skip for now<span class="kbd">S</span></button></div><p class="fine">Approving puts it on the wall, the sitemap and the weekly email (live within about 5 minutes).${e.wantsEmail?' The submitter asked to be emailed when it goes up.':''}</p></div>`;
  $('#rvPaper').onchange=ev=>{e.paper=ev.target.value||undefined;const n=posterNode(e,0,!e.paper);$('.pw',stage).replaceWith(n)};
}
let rvBusy=false;
async function reviewAct(kind){
  const stage=$('#stage');if(rvBusy||!stage||!rvQueue.length)return;rvBusy=true;const e=rvQueue[0],pw=$('.pw',stage);
  if(kind==='skip'){rvQueue.push(rvQueue.shift());rvBusy=false;drawReview();return}
  try{const r=await api('/api/admin/act',{method:'POST',body:JSON.stringify({id:e.key,action:kind==='ok'?'approve':'reject',paper:e.paper})});if(r.emailed)toast('Approved and the submitter was emailed')}
  catch(err){rvBusy=false;toast(err.message);if(err.status===401||err.status===403)signInForm(err.message);return}
  stage.append(el('div','big-stamp '+(kind==='ok'?'ok':'no'),kind==='ok'?'APPROVED':'REJECTED'));
  setTimeout(()=>{pw&&pw.classList.add(kind==='ok'?'fly':'crumple');const b=$('.big-stamp',stage);if(b){b.style.transition='opacity .3s';b.style.opacity=0}},420);
  setTimeout(()=>{rvQueue.shift();rvDone[kind]++;rvBusy=false;drawReview()},RM()?50:1000);
}
function addFromLink(){
  const box=$('#addBox');
  box.innerHTML=`<form class="clip adm-form" id="imp"><h2>Add an event</h2><p class="lede">Paste an event page (Eventbrite, a venue's site, a ticket page) and I'll fill in what it says. Check it, then save.</p>
   <div class="row2"><label class="f" style="flex:3"><span>Event link</span><input type="url" name="url" placeholder="https://"></label><button class="btn" type="button" id="impGo" style="align-self:end">Read it</button></div>
   <label class="f"><span>Title *</span><input name="title" required maxlength="120"></label>
   <label class="f"><span>About</span><textarea name="description" rows="3"></textarea></label>
   <div class="row2"><label class="f"><span>Starts *</span><input type="datetime-local" name="start" required></label><label class="f"><span>Ends</span><input type="datetime-local" name="end"></label></div>
   <div class="row2"><label class="f"><span>Venue</span><input name="venue"></label><label class="f"><span>City</span><select name="city"><option>Jacksonville</option><option>Jacksonville Beach</option><option>St. Augustine</option><option>Gainesville</option></select></label></div>
   <label class="f"><span>Address (new venues)</span><input name="address"></label>
   <div class="row2"><label class="f"><span>Lane</span><select name="cat"><option value="gaming">Gaming</option><option value="tabletop">Tabletop</option><option value="video">Video games</option><option value="art">Art</option><option value="music">Music</option></select></label><label class="f"><span>Price from</span><input name="price_min" inputmode="decimal"></label></div>
   <label class="chk"><input type="checkbox" name="is_free"> Free</label>
   <label class="f"><span>Image link</span><input type="url" name="image"></label><label class="f"><span>Ticket link</span><input type="url" name="ticket"></label><input type="hidden" name="source_url">
   <div class="rv-act"><button class="btn ok" type="submit">Save and put on the wall</button><button class="btn sk" type="button" id="impPend">Save to the pile</button></div><p class="fine" id="impNote"></p></form>`;
  const fm=$('#imp');box.scrollIntoView({behavior:'smooth'});fm.url.focus();
  const local=iso=>{if(!iso)return'';const d=new Date(iso);if(isNaN(d))return'';return isoLocal(d).slice(0,16)};
  $('#impGo').onclick=async()=>{if(!fm.url.value)return;$('#impNote').textContent='Reading…';try{const r=await api('/api/admin/import',{method:'POST',body:JSON.stringify({url:fm.url.value})});
    for(const k of['title','description','venue','address','image','ticket','source_url'])if(r[k])fm[k].value=r[k];fm.start.value=local(r.start);fm.end.value=local(r.end);if(r.price_min!=null)fm.price_min.value=r.price_min;fm.is_free.checked=!!r.is_free;
    if(r.city){const o=[...fm.city.options].find(o=>o.value.toLowerCase()===String(r.city).toLowerCase());if(o)fm.city.value=o.value}
    $('#impNote').textContent='Found: '+r.found+'. Check everything before saving.'}catch(err){$('#impNote').textContent=err.message}};
  const save=async status=>{if(!fm.title.value||!fm.start.value){toast('Title and start are required');return}
    const b={title:fm.title.value,description:fm.description.value,start:new Date(fm.start.value).toISOString(),end:fm.end.value?new Date(fm.end.value).toISOString():null,venue:fm.venue.value,city:fm.city.value,address:fm.address.value,cat:fm.cat.value,price_min:fm.price_min.value?+fm.price_min.value:null,price_max:fm.price_min.value?+fm.price_min.value:null,is_free:fm.is_free.checked,image:fm.image.value,ticket:fm.ticket.value,source_url:fm.source_url.value||fm.url.value,status};
    try{const r=await api('/api/admin/save',{method:'POST',body:JSON.stringify(b)});toast(status==='pending'?'Added to the pile':'Saved: live within about 5 minutes');box.innerHTML='';if(status==='pending')loadQueue();else $('#impNote')}catch(err){toast(err.message)}};
  fm.onsubmit=e=>{e.preventDefault();save('approved')};$('#impPend').onclick=()=>save('pending');
}

/* ═════════ weekly email sign-up (+ preview) ═════════ */
function emailPage(){
  const wk=allLoaded().filter(e=>!e.pending&&e.start>=TODAY&&e.start-TODAY<7*864e5);
  showPage(`<div class="pg">${pgTop('<b>The weekly email</b>','/email')}
   <div class="desk" style="display:block"><form class="clip adm-form" id="sub" style="max-width:520px;margin:24px auto">
    <h2>Get the wall in your inbox</h2><p class="lede">Every Thursday morning: the week's gaming, art and music events around Jax, St. Aug and Gainesville. ${wk.length?`This week there are ${wk.length} on the wall.`:''}</p>
    <label class="f"><span>Email *</span><input type="email" name="email" required autocomplete="email" placeholder="you@example.com"></label>
    <fieldset><legend>Where</legend><div class="chips mchips" data-k="cities"><button type="button" data-v="jax">Jax</button><button type="button" data-v="staug">St. Aug</button><button type="button" data-v="gnv">Gainesville</button></div></fieldset>
    <fieldset><legend>What</legend><div class="chips mchips" data-k="cats"><button type="button" data-v="gaming">Gaming</button><button type="button" data-v="art">Art</button><button type="button" data-v="music">Music</button></div></fieldset>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="go" type="submit">Sign me up →</button><p class="fine">Pick nothing to get everything. We'll email a confirm link first; every email has a one-click unsubscribe.</p></form></div></div>`,()=>{
    const fm=$('#sub');
    $$('.mchips button',fm).forEach(b=>b.onclick=()=>b.classList.toggle('on'));
    fm.onsubmit=async e=>{e.preventDefault();if(!fm.email.checkValidity()){fm.email.focus();toast('Check your email address');return}
      const pick=k=>$$(`.mchips[data-k="${k}"] button.on`,fm).map(b=>b.dataset.v);const btn=$('.go',fm);btn.disabled=true;
      try{const r=await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:fm.email.value,cities:pick('cities'),cats:pick('cats'),website:fm.website.value})});const j=await r.json().catch(()=>({}));
        if(!r.ok)throw new Error(j.error||'Something went wrong');
        fm.outerHTML=`<div class="clip done" style="max-width:520px;margin:24px auto"><h2>${j.already?"You're already in!":'Check your inbox'}</h2><p>${j.already?'That email already gets the weekly wall.':`We sent a confirm link to <b>${esc(fm.email.value)}</b>. Tap it and you're in.`}</p></div>`}
      catch(err){toast(err.message);btn.disabled=false}};
  });
}

/* ═════════ accounts: one sign-in for everyone; pins follow you; admins get their desks ═════════ */
async function who(){
  const t=await token();if(!t)return null;const s=sess.get();
  if(s.email&&s.admin!==undefined)return s;
  try{
    const h={apikey:CFG.anon,Authorization:'Bearer '+t};
    const[u,a]=await Promise.all([fetch(`${CFG.sb}/auth/v1/user`,{headers:h}).then(r=>r.ok?r.json():{}),
      fetch(`${CFG.sb}/rest/v1/rpc/is_admin`,{method:'POST',headers:{...h,'Content-Type':'application/json','Content-Profile':'ilovegaam'},body:'{}'}).then(r=>{if(!r.ok)throw 0;return r.json()})]);
    const n={...sess.get(),email:u.email||s.email,admin:a===true};sess.set(n);return n;
  }catch(_){return s}
}
async function pinsApi(method,query='',body){
  const t=await token();if(!t)throw new Error('signed out');
  const r=await fetch(`${CFG.sb}/rest/v1/pins${query}`,{method,headers:{apikey:CFG.anon,Authorization:'Bearer '+t,'Content-Type':'application/json','Accept-Profile':'ilovegaam','Content-Profile':'ilovegaam',Prefer:'resolution=ignore-duplicates'},body:body&&JSON.stringify(body)});
  if(!r.ok)throw new Error('Pins '+r.status);return method==='GET'?r.json():null;
}
// Right after signing in, this device's pins join the account. After that the account is the source of truth.
async function syncPins(merge){
  if(!sess.get())return;
  try{
    const remote=(await pinsApi('GET','?select=key')).map(p=>p.key);
    if(merge){const add=[...saved].filter(k=>!remote.includes(k));if(add.length)await pinsApi('POST','?on_conflict=user_id,key',add.map(key=>({key})));remote.push(...add)}
    saved.clear();remote.forEach(k=>saved.add(k));persist();
    for(const b of $$('[data-save]')){const on=saved.has(b.dataset.save);b.classList.toggle('on',on);if(b.classList.contains('saveb'))b.textContent=on?'Pinned':'Pin it'}
    if(location.pathname==='/my-wall')myWallPage();
    return true;
  }catch(_){return false}
}
function pushPin(id,on){
  if(!sess.get())return;
  (on?pinsApi('POST','?on_conflict=user_id,key',[{key:id}]):pinsApi('DELETE','?key=eq.'+encodeURIComponent(id))).catch(()=>toast("Couldn't save that to your account. It's still on this device."));
}
async function signOut(){
  const t=await token();
  // Pins are safe in the account, so clear them from a device someone else may use next.
  if(t&&await syncPins(true)){saved.clear();persist();for(const b of $$('[data-save].on'))b.classList.remove('on')}
  if(t)try{await authCall('logout?scope=local',{},t)}catch(_){}
  sess.set(null);
}
function signInPage(){
  if(sess.get()){who().then(w=>{if(w)go('/my-wall');else signInPage()});return}
  showPage(`<div class="pg">${pgTop('<b>Sign in</b>','/sign-in')}<div class="desk" style="display:block"><form class="clip adm-form" id="signIn" style="max-width:420px;margin:30px auto" novalidate>
   <h1 class="clip-h">Sign in</h1><p class="lede">Use your GAAM login. Your pins come with you to every device.</p>
   <p class="ferr" id="siErr" role="alert"></p>
   <label class="f"><span>Email</span><input type="email" name="email" required autocomplete="username" aria-describedby="siErr"></label>
   <label class="f"><span>Password</span><input type="password" name="password" required autocomplete="current-password" aria-describedby="siErr"></label>
   <button class="go" type="submit">Sign in →</button><p style="margin:16px 0 0"><button type="button" class="linkbtn" id="siForgot">Forgot your password?</button></p></form></div></div>`,()=>{
    const fm=$('#signIn'),say=(m,f)=>{$('#siErr').textContent=m;for(const i of [fm.email,fm.password])i.toggleAttribute('aria-invalid',i===f);if(f)f.focus()};
    fm.email.focus();
    fm.onsubmit=async e=>{e.preventDefault();
      if(!fm.email.value.trim()||!fm.email.checkValidity())return say('Enter your email address, like you@example.com.',fm.email);
      if(!fm.password.value)return say('Enter your password.',fm.password);
      const b=$('.go',fm);b.disabled=true;
      try{keep(await authCall('token?grant_type=password',{email:fm.email.value.trim(),password:fm.password.value}));const w=await who();await syncPins(true);toast('Signed in');if(w?.admin){history.replaceState(null,'','/admin');loadQueue()}else go('/my-wall')}
      catch(err){say(/invalid/i.test(err.message)?"That email and password don't match. Check both and try again.":err.message,fm.password)}
      b.disabled=false};
    $('#siForgot').onclick=async()=>{if(!fm.email.value.trim()||!fm.email.checkValidity())return say('Type your email address first, then press "Forgot your password?" again.',fm.email);
      try{await authCall('recover?redirect_to='+encodeURIComponent(location.origin+'/admin'),{email:fm.email.value.trim()});say('Check your email for a reset link.')}catch(err){say(err.message)}};
  });
}

/* ═════════ admin: paper styles ═════════ */
const PAPER_NAMES={fresh:'Fresh',worn:'Worn',battered:'Battered'};
const paperSelect=(v,attrs)=>`<select ${attrs}><option value="">Follow the wall</option>${Object.entries(PAPER_NAMES).map(([k,n])=>`<option value="${k}"${v===k?' selected':''}>${n}</option>`).join('')}</select>`;
async function paperPage(){
  let cur;try{cur=await api('/api/admin/paper')}catch(err){if(err.status===401||err.status===403)signInForm(err.message);else toast(err.message);return}
  history.replaceState(null,'','/admin?desk=paper');
  paperMode=cur.mode;for(const e of byId.values())e.paper=cur.locked[e.slug];
  const evs=REAL.up,modes=[['random','Random','Each poster gets fresh or worn'],['fresh','All fresh','Just pasted up'],['worn','All worn','Creased, a few torn corners'],['battered','All battered','Ripped and faded']];
  showPage(`<div class="pg">${pgTop('<b>Paper styles</b> · admin','/admin')}<div class="adm-bar"><button class="btn" id="toQueue">← Review desk</button></div>
   <h1 class="pp-h">Paper styles</h1><p class="pp-sub" id="ppMsg" role="status">Visitors can't change these. Updates show on the wall within about 5 minutes.</p>
   <fieldset class="pp-modes"><legend>The whole wall</legend>${modes.map(([v,n,d])=>`<label class="pp-mode"><input type="radio" name="ppMode" value="${v}"${v===cur.mode?' checked':''}><span class="pp-demo" data-demo="${v}" aria-hidden="true"></span><b>${n}</b><small>${d}</small></label>`).join('')}</fieldset>
   <h2>Single events</h2><p class="pp-sub">Lock one event to a style and it ignores the setting above.</p>
   <ul class="pp-list">${evs.map((e,i)=>`<li><span class="pp-th" data-slug="${esc(e.slug)}" aria-hidden="true"></span><label for="pp${i}"><b>${esc(e.title)}</b><small>${fmtLong(e)}</small></label>${paperSelect(e.paper,`id="pp${i}" data-slug="${esc(e.slug)}"`)}</li>`).join('')||'<li>No upcoming events.</li>'}</ul></div>`,()=>{
    const pic=(ev,w)=>{const n=posterNode(ev,0);n.querySelector('.pin')?.remove();n.querySelector('.pick')?.remove();n.querySelector('a').tabIndex=-1;n.inert=true;n.style.width=w+'px';n.style.height=w/(ev.ar||AR[ev.tpl])+'px';return n};
    const demo=evs.find(e=>!e.img)||evs[0];
    if(demo)for(const h of $$('[data-demo]')){const m=h.dataset.demo;for(const p of m==='random'?['fresh','worn']:[m])h.append(pic({...demo,paper:p},m==='random'?62:78))}
    const thumbs=()=>{for(const h of $$('.pp-th'))h.replaceChildren(pic(byId.get(h.dataset.slug),52))};thumbs();
    const say=m=>{$('#ppMsg').textContent=m;toast(m)};
    $('#toQueue').onclick=()=>{history.replaceState(null,'','/admin');loadQueue()};
    for(const r of $$('[name=ppMode]'))r.onchange=async()=>{const was=paperMode;try{await api('/api/admin/paper',{method:'POST',body:JSON.stringify({mode:r.value})});paperMode=r.value;thumbs();render(true);say('Saved: '+modes.find(m=>m[0]===r.value)[1])}catch(err){$(`[name=ppMode][value=${was}]`).checked=true;say(err.message)}};
    for(const s of $$('.pp-list select'))s.onchange=async()=>{const ev=byId.get(s.dataset.slug),was=ev.paper;try{await api('/api/admin/paper',{method:'POST',body:JSON.stringify({slug:s.dataset.slug,paper:s.value})});ev.paper=s.value||undefined;thumbs();render(true);say(`Saved: ${ev.title}`)}catch(err){s.value=was||'';say(err.message)}};
  });
}

/* ═════════ admin: staff pick order ═════════ */
async function picksPage(){
  let cur;try{cur=await api('/api/admin/picks')}catch(err){if(err.status===401||err.status===403)signInForm(err.message);else toast(err.message);return}
  history.replaceState(null,'','/admin?desk=picks');
  const order=new Map(cur.picks.map(p=>[p.slug,p.order||undefined]));
  for(const e of REAL.up){e.featured=order.has(e.slug);e.pickOrder=order.get(e.slug)}
  const picks=()=>REAL.up.filter(e=>e.featured).sort((a,b)=>(a.pickOrder||1e9)-(b.pickOrder||1e9)||a.start-b.start);
  showPage(`<div class="pg">${pgTop('<b>Staff picks</b> · admin','/admin')}<div class="adm-bar"><button class="btn" id="toQueue">← Review desk</button><button class="btn" id="pkReset">Put all back to automatic</button></div>
   <h1 class="pp-h">Staff pick order</h1><p class="pp-sub">Automatic picks go up by date, soonest first, starting ${PICK_DAYS} days before the event. Give a pick a number to put it ahead of those, however far off it is.</p>
   <p class="pp-sub" id="pkMsg" role="status">Updates show on the wall within about 5 minutes.</p><ul class="pp-list" id="pkList"></ul></div>`,()=>{
    const say=m=>{$('#pkMsg').textContent=m;toast(m)};
    const numbered=()=>picks().filter(e=>e.pickOrder);
    const draw=()=>{
      const up=pickQueue(REAL.up),list=picks();$('#pkReset').hidden=!numbered().length;
      $('#pkList').innerHTML=list.map((e,i)=>{const max=numbered().length+(e.pickOrder?0:1),at=up.indexOf(e);
        const spot=at<0?`Waiting: moves up ${PICK_DAYS} days before`:`Pick ${at+1} in line`;
        return `<li><span class="pp-th" data-slug="${esc(e.slug)}" aria-hidden="true"></span><label for="pk${i}"><b>${esc(e.title)}</b><small>${fmtLong(e)}<br>${spot}</small></label><select id="pk${i}" data-slug="${esc(e.slug)}"><option value="">Automatic</option>${Array.from({length:max},(_,n)=>`<option value="${n+1}"${e.pickOrder===n+1?' selected':''}>Number ${n+1}</option>`).join('')}</select></li>`}).join('')||'<li>No upcoming staff picks.</li>';
      for(const h of $$('#pkList .pp-th')){const ev=byId.get(h.dataset.slug),n=posterNode(ev,0,true);n.querySelector('a').tabIndex=-1;n.inert=true;n.style.width='52px';n.style.height=52/(ev.ar||AR[ev.tpl])+'px';h.append(n)}
      for(const s of $$('#pkList select'))s.onchange=()=>{const ev=byId.get(s.dataset.slug),next=numbered().filter(e=>e!==ev);if(s.value)next.splice(+s.value-1,0,ev);save(next,s.dataset.slug,`Saved: ${ev.title}`)};
    };
    const save=async(next,focus,msg)=>{
      for(const s of $$('#pkList select'))s.disabled=true;
      try{await api('/api/admin/picks',{method:'POST',body:JSON.stringify({order:next.map(e=>e.slug)})});for(const e of REAL.up)e.pickOrder=next.includes(e)?next.indexOf(e)+1:undefined;render(true);say(msg)}catch(err){say(err.message)}
      draw();($$('#pkList select').find(s=>s.dataset.slug===focus)||$('#toQueue')).focus();
    };
    $('#toQueue').onclick=()=>{history.replaceState(null,'','/admin');loadQueue()};
    $('#pkReset').onclick=()=>save([],null,'Saved: every pick is automatic');
    draw();
  });
}

/* ═════════ the full menu (a native dialog: focus stays inside, Esc closes, focus returns to the button) ═════════ */
const MENU=$('#menu'),menuBtn=$('#menuBtn');
function drawAccount(s){
  $('#mAcct').innerHTML=s?`<p>Signed in${s.email?` as <b>${esc(s.email)}</b>`:''}</p>${s.admin?'<a class="mn-act" href="/admin">Review desk</a><a class="mn-act" href="/admin?desk=picks">Staff picks</a><a class="mn-act" href="/admin?desk=paper">Paper styles</a>':''}<button type="button" class="mn-act" id="mOut">Sign out</button>`
    :`<p>Keep your pins on every device.</p><a class="mn-act pri" href="/sign-in" data-nav="signin">Sign in</a>`;
}
function openMenu(){
  setFilters(false);$('#mq').value=state.q;$('#mPins').innerHTML=saved.size?`${saved.size}<span class="sr"> saved</span>`:'';
  const at=PAGE.hidden?state.view:{'/my-wall':'pins','/email':'email'}[location.pathname];
  for(const a of $$('[data-nav]',MENU))a.dataset.nav===at?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  for(const b of $$('[data-city],[data-cat]',MENU))b.setAttribute('aria-pressed',b.dataset.city?state.city===b.dataset.city:state.cat===b.dataset.cat);
  drawAccount(sess.get());who().then(drawAccount);
  MENU.showModal();MENU.scrollTop=0;menuBtn.setAttribute('aria-expanded','true');
}
const closeMenu=()=>MENU.close();
function toWall(view){state.view=view;document.body.dataset.view=view;state.cycles=view==='list'?2:1;go('/');syncControls();layout();render()}
const landed=()=>{const f=document.activeElement;if(!f||f===document.body||f===menuBtn)(PAGE.hidden?(state.view==='list'?$('#list'):street):PAGE).focus({preventScroll:true})};
PAGE.tabIndex=-1;$('#list').tabIndex=-1;
menuBtn.onclick=openMenu;$('#menuX').onclick=closeMenu;
MENU.addEventListener('close',()=>menuBtn.setAttribute('aria-expanded','false'));
MENU.addEventListener('click',async e=>{
  const a=e.target.closest('a'),b=e.target.closest('button');
  if(a){if(e.metaKey||e.ctrlKey||e.shiftKey)return;const v=a.dataset.nav;if(!v){closeMenu();return}
    e.preventDefault();e.stopPropagation();closeMenu();if(v==='walk'||v==='list')toWall(v);else go(a.getAttribute('href'));landed();return}
  if(b?.id==='mOut'){b.disabled=true;await signOut();drawAccount(null);$('.mn-act',MENU).focus();$('#mPins').innerHTML='';toast('Signed out');if(location.pathname==='/admin')go('/');return}
  if(b?.dataset.city||b?.dataset.cat){const k=b.dataset.city?'city':'cat',v=b.dataset[k];state[k]=state[k]===v?'all':v;closeMenu();toWall(state.view==='map'?'walk':state.view);toast(`${state.count} event${state.count===1?'':'s'}`);landed()}
});
$('#mSearch').onsubmit=e=>{e.preventDefault();state.q=$('#mq').value.trim();$('#q').value=state.q;Object.assign(state,{city:'all',cat:'all',when:'all'});closeMenu();toWall(state.view==='map'?'walk':state.view);
  toast(state.q?`${state.count} match${state.count===1?'':'es'} for "${state.q}"`:'Showing everything');landed()};
syncPins(false);

/* the old site's offline copy: remove it if it is still registered */
try{navigator.serviceWorker&&navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister())).catch(()=>{})}catch(_){}

/* boot */
syncControls();layout();render();route();
document.fonts&&document.fonts.ready.then(()=>{if(layout()||state.view==='map')render(true)});
