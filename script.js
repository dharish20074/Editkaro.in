/* ============================
   DATA
   ============================ */
const PORT = [
  {id:1,title:"Viral Fashion Reel",cat:"short-form",client:"StyleBrand Co",grad:"linear-gradient(135deg,#a855f7,#ec4899)",ico:"✂️"},
  {id:2,title:"Epic Gaming Montage",cat:"gaming",client:"ProGamer Team",grad:"linear-gradient(135deg,#10b981,#06b6d4)",ico:"🎮"},
  {id:3,title:"Champions League Edit",cat:"football",client:"FC Barcelona Fan Page",grad:"linear-gradient(135deg,#f59e0b,#ef4444)",ico:"⚽"},
  {id:4,title:"Product Launch Ad",cat:"ecommerce",client:"ShopMax India",grad:"linear-gradient(135deg,#06b6d4,#3b82f6)",ico:"🛍️"},
  {id:5,title:"Nature Documentary",cat:"documentary",client:"NatGeo Partners",grad:"linear-gradient(135deg,#78716c,#d97706)",ico:"🌿"},
  {id:6,title:"Neon Cinema LUTs",cat:"color-grading",client:"Indie Films Ltd",grad:"linear-gradient(135deg,#6366f1,#ec4899,#06b6d4)",ico:"🎨"},
  {id:7,title:"Naruto Shippuden AMV",cat:"anime",client:"AnimeEdits Hub",grad:"linear-gradient(135deg,#f97316,#a855f7)",ico:"⚡"},
  {id:8,title:"Cinematic Logo Reveal",cat:"motion",client:"StartupBrands",grad:"linear-gradient(135deg,#22d3ee,#6366f1)",ico:"✨"},
  {id:9,title:"Corporate Brand Film",cat:"brand",client:"TechCorp Solutions",grad:"linear-gradient(135deg,#f59e0b,#ef4444)",ico:"🏢"},
  {id:10,title:"Instagram Reels Pack",cat:"short-form",client:"Influencer X",grad:"linear-gradient(135deg,#ec4899,#a855f7)",ico:"📱"},
  {id:11,title:"4-Hour Documentary",cat:"long-form",client:"HistoryVault",grad:"linear-gradient(135deg,#3b82f6,#8b5cf6)",ico:"📽️"},
  {id:12,title:"FIFA Season Highlights",cat:"football",client:"FIFA Fans India",grad:"linear-gradient(135deg,#10b981,#f59e0b)",ico:"🏆"},
  {id:13,title:"Skincare Campaign",cat:"ecommerce",client:"GlowUp Beauty",grad:"linear-gradient(135deg,#f9a8d4,#c084fc)",ico:"💄"},
  {id:14,title:"Travel Cinematic Film",cat:"long-form",client:"WanderLust TV",grad:"linear-gradient(135deg,#06b6d4,#10b981)",ico:"🌍"},
  {id:15,title:"Fortnite Kills Montage",cat:"gaming",client:"EliteGamers",grad:"linear-gradient(135deg,#8b5cf6,#3b82f6)",ico:"🎯"},
  {id:16,title:"YouTube Intro Pack",cat:"motion",client:"YT Creators Hub",grad:"linear-gradient(135deg,#a855f7,#06b6d4)",ico:"🎬"},
  {id:17,title:"One Piece Epic AMV",cat:"anime",client:"Otaku World",grad:"linear-gradient(135deg,#ef4444,#f59e0b)",ico:"⚔️"},
  {id:18,title:"Dark Cinematic Grade",cat:"color-grading",client:"Film Studios India",grad:"linear-gradient(135deg,#1e40af,#7c3aed)",ico:"🎞️"},
];

const FEAT = [
  {title:"Epic Brand Campaign – PhonePay 2024",cat:"Brand Advertisement",client:"PhonePay India",tech:["VFX Compositing","Cinematic Color Grade","3D Text Animation","Dolby Sound Design"],grad:"linear-gradient(135deg,#7c3aed 0%,#06b6d4 100%)",ico:"📱"},
  {title:"UEFA Champions League Season Edit",cat:"Football Edits",client:"UEFA Champions League Fans",tech:["Ultra-Fast Cuts","Dynamic Music Sync","Slow-Motion Sequences","Stadium Ambience"],grad:"linear-gradient(135deg,#f59e0b 0%,#ef4444 100%)",ico:"⚽"},
  {title:"Attack on Titan — Final Season AMV",cat:"Anime Edits",client:"AoT India Community",tech:["Anime Frame Editing","VFX Overlays","Cinematic Color Palette","Epic Soundtrack Sync"],grad:"linear-gradient(135deg,#ef4444 0%,#7c3aed 100%)",ico:"⚡"},
];

const SVCS = [
  {ico:"fas fa-video",t:"Video Editing",d:"Professional editing with seamless cuts, transitions, and storytelling that keeps viewers captivated from start to finish."},
  {ico:"fas fa-mobile-alt",t:"Reels Editing",d:"Short-form vertical content optimized for Instagram, TikTok, and YouTube Shorts engineered to go viral."},
  {ico:"fab fa-youtube",t:"YouTube Content",d:"Long-form YouTube videos with compelling intros, perfect pacing, and audience retention techniques that grow channels."},
  {ico:"fas fa-hashtag",t:"Social Media Marketing",d:"Strategic content planning and management to organically grow your online presence and build a loyal community."},
  {ico:"fas fa-bullhorn",t:"Brand Promotions",d:"High-impact promotional campaigns that drive conversions, boost brand awareness, and generate measurable ROI."},
  {ico:"fas fa-magic",t:"Motion Graphics",d:"Eye-catching animated logos, lower thirds, and visual effects that elevate your content to a cinematic level."},
  {ico:"fas fa-palette",t:"Color Grading",d:"Cinematic color grading that sets the perfect mood and makes your footage look like it was shot by a Hollywood DP."},
  {ico:"fas fa-chart-line",t:"Content Strategy",d:"Data-driven content strategies tailored to your niche, audience demographics, and business growth objectives."},
];

const WHY = [
  {n:"01",ico:"fas fa-bolt",t:"Lightning Fast Delivery",d:"24–48 hour turnaround on every project without sacrificing a single frame of quality. Speed is our competitive advantage."},
  {n:"02",ico:"fas fa-lightbulb",t:"Creative Excellence",d:"Our passionate team brings fresh, innovative perspectives and cutting-edge techniques to every project we take on."},
  {n:"03",ico:"fas fa-award",t:"5+ Years Experience",d:"Half a decade crafting viral content across gaming, sports, lifestyle, fashion, and corporate verticals."},
  {n:"04",ico:"fas fa-fire",t:"Trending Edit Styles",d:"We live on the internet's creative edge — ensuring your content is always fresh, relevant, and algorithm-friendly."},
  {n:"05",ico:"fas fa-chart-bar",t:"High Engagement Focus",d:"Every edit is engineered for maximum audience retention, shares, and algorithmic performance across all platforms."},
  {n:"06",ico:"fas fa-gem",t:"Premium Quality Output",d:"Every frame is meticulously crafted — we never deliver anything we wouldn't be proud to put our name on."},
];

const TESTI = [
  {txt:"Editkaro.in completely transformed our brand's visual identity. Our Instagram engagement shot up by 300% in just 8 weeks. The quality, creativity, and turnaround speed are simply unmatched in the industry.",nm:"Priya Sharma",pos:"Founder, StyleBrand Co.",init:"P",col:"linear-gradient(135deg,#a855f7,#ec4899)"},
  {txt:"As a gaming content creator, I needed edits that captured the hype and energy of the moment. Editkaro delivered beyond expectations every time. My channel exploded from 10K to 100K subscribers in 6 months!",nm:"Rohan Mehta",pos:"Gaming YouTuber — 100K Subscribers",init:"R",col:"linear-gradient(135deg,#10b981,#06b6d4)"},
  {txt:"The football edits they created for our fan page went absolutely viral. One video hit 5 million views in 48 hours. These guys understand the edit game on a level that's rare to find.",nm:"Arjun Nair",pos:"Sports Page Manager, India",init:"A",col:"linear-gradient(135deg,#f59e0b,#ef4444)"},
  {txt:"Our eCommerce product ads saw a 5x improvement in click-through rates after switching to Editkaro. The color grading and storytelling in each ad is exceptional. Worth every rupee and more.",nm:"Sneha Gupta",pos:"Marketing Director, ShopMax India",init:"S",col:"linear-gradient(135deg,#06b6d4,#3b82f6)"},
];

const FILTERS = [
  {v:"all",l:"All Work"},{v:"short-form",l:"Short Form"},{v:"long-form",l:"Long Form"},
  {v:"gaming",l:"Gaming Edits"},{v:"football",l:"Football Edits"},{v:"ecommerce",l:"eCommerce Ads"},
  {v:"documentary",l:"Documentary"},{v:"color-grading",l:"Color Grading"},
  {v:"anime",l:"Anime Edits"},{v:"motion",l:"Motion Graphics"},{v:"brand",l:"Brand Ads"},
];

/* ============================
   PRELOADER
   ============================ */
let prog = 0;
const plbar = document.getElementById('plbar');
const plpct = document.getElementById('plpct');
document.body.style.overflow = 'hidden';
const plInt = setInterval(() => {
  prog += Math.random() * 18;
  if (prog >= 100) {
    prog = 100; clearInterval(plInt);
    setTimeout(() => {
      document.getElementById('preloader').classList.add('gone');
      document.body.style.overflow = '';
      setTimeout(initReveal, 100);
    }, 350);
  }
  plbar.style.width = prog + '%';
  plpct.textContent = Math.floor(prog);
}, 70);

/* script.js — cursor: */

const cur = document.getElementById('cur');
const ring = document.getElementById('cur-ring');
const mglow = document.getElementById('mouse-glow');

document.addEventListener('mousemove', e => {
  const x = e.clientX+'px', y = e.clientY+'px';
  cur.style.left=x;   cur.style.top=y;
  ring.style.left=x;  ring.style.top=y; // instant!
  mglow.style.left=x; mglow.style.top=y;
});

document.querySelectorAll(
  'a,button,.fb,.pi,.fc,.svc,.wc,.tnbtn,.tdot,.lb-nav,.lb-x'
).forEach(el => {
  el.addEventListener('mouseenter',()=>{
    cur.classList.add('big'); ring.classList.add('big');
  });
  el.addEventListener('mouseleave',()=>{
    cur.classList.remove('big'); ring.classList.remove('big');
  });
});

/* ============================
   CANVAS PARTICLES
   ============================ */
const canvas = document.getElementById('hcanvas');
const ctx = canvas.getContext('2d');
function resizeCv() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCv(); window.addEventListener('resize', resizeCv);

class Particle {
  constructor() { this.init(); }
  init() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.r = Math.random() * 1.8 + .4;
    this.vx = (Math.random() - .5) * .45;
    this.vy = (Math.random() - .5) * .45;
    this.a = Math.random() * .5 + .1;
    this.life = 0;
    this.maxL = Math.random() * 220 + 120;
    const cols = ['168,85,247','6,182,212','236,72,153','99,102,241','34,211,238'];
    this.col = cols[Math.floor(Math.random() * cols.length)];
  }
  update() {
    this.x += this.vx; this.y += this.vy; this.life++;
    const r = this.life / this.maxL;
    this.ca = r < .15 ? this.a * (r/.15) : r > .8 ? this.a * ((1-r)/.2) : this.a;
    if (this.life >= this.maxL) this.init();
  }
  draw() {
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(${this.col},${this.ca})`; ctx.fill();
  }
}

const PARTS = Array.from({length:90}, () => { const p = new Particle(); p.life = Math.floor(Math.random()*p.maxL); return p; });

function animParts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  PARTS.forEach(p => { p.update(); p.draw(); });
  for (let i = 0; i < PARTS.length; i++) {
    for (let j = i+1; j < PARTS.length; j++) {
      const dx = PARTS[i].x - PARTS[j].x, dy = PARTS[i].y - PARTS[j].y;
      const d = Math.sqrt(dx*dx+dy*dy);
      if (d < 110) {
        ctx.beginPath(); ctx.moveTo(PARTS[i].x, PARTS[i].y); ctx.lineTo(PARTS[j].x, PARTS[j].y);
        ctx.strokeStyle = `rgba(168,85,247,${(1-d/110)*.12})`; ctx.lineWidth = .5; ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animParts);
}
animParts();

/* ============================
   NAVIGATION
   ============================ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => { nav.classList.toggle('s', window.scrollY > 60); });

const ham = document.getElementById('ham'), mobNav = document.getElementById('mob-nav'), mobOv = document.getElementById('mob-ov');
function toggleMob() { ham.classList.toggle('on'); mobNav.classList.toggle('on'); mobOv.classList.toggle('on'); }
ham.addEventListener('click', toggleMob);
mobOv.addEventListener('click', toggleMob);
document.querySelectorAll('.ml').forEach(l => l.addEventListener('click', () => { if(mobNav.classList.contains('on')) toggleMob(); }));

/* ============================
   SCROLL REVEAL
   ============================ */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('up'); } });
  }, { threshold:.1, rootMargin:'0px 0px -40px 0px' });
  document.querySelectorAll('.rv').forEach(el => obs.observe(el));
}

/* ============================
   COUNTER
   ============================ */
let cntDone = false;
const cntObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !cntDone) {
    cntDone = true;
    document.querySelectorAll('.cnt').forEach(el => {
      const target = +el.dataset.t, start = performance.now();
      const dur = 2200;
      (function tick(now) {
        const t = Math.min((now-start)/dur, 1);
        const e = 1 - Math.pow(1-t, 3);
        el.textContent = Math.floor(e * target);
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      })(start);
    });
  }
}, {threshold:.5});
cntObs.observe(document.getElementById('stats'));

/* ============================
   PORTFOLIO
   ============================ */
function buildFilters() {
  const wrap = document.getElementById('filters');
  FILTERS.forEach(f => {
    const b = document.createElement('button');
    b.className = 'fb' + (f.v==='all' ? ' act' : '');
    b.dataset.f = f.v; b.textContent = f.l;
    b.addEventListener('click', () => {
      document.querySelectorAll('.fb').forEach(x => x.classList.remove('act'));
      b.classList.add('act'); renderPort(f.v);
    });
    wrap.appendChild(b);
  });
}

function renderPort(filter='all') {
  const g = document.getElementById('port-g'); g.innerHTML = '';
  const items = filter==='all' ? PORT : PORT.filter(p => p.cat===filter);
  const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('up'); obs.unobserve(e.target); } }), {threshold:.08});

  items.forEach((item, i) => {
    const d = document.createElement('div');
    d.className = 'pi rv'; d.style.transitionDelay = (i * .04) + 's';
    d.innerHTML = `
      <div class="pi-bg" style="background:${item.grad}; opacity:.85;"></div>
      <div class="pi-ico">${item.ico}</div>
      <div class="pi-play"><i class="fas fa-play"></i></div>
      <div class="pi-ov">
        <div class="pi-cat">${item.cat.replace(/-/g,' ')}</div>
        <div class="pi-title">${item.title}</div>
        <div class="pi-client">${item.client}</div>
      </div>`;
    d.addEventListener('click', () => openLb(item));
    d.addEventListener('mousemove', e => {
      const r = d.getBoundingClientRect();
      const rx2 = (e.clientY-r.top-r.height/2)/18, ry2 = (r.width/2-(e.clientX-r.left))/18;
      d.style.transform = `perspective(900px) rotateX(${rx2}deg) rotateY(${ry2}deg) scale3d(1.03,1.03,1.03)`;
    });
    d.addEventListener('mouseleave', () => { d.style.transform=''; });
    g.appendChild(d);
    setTimeout(() => { d.classList.add('up'); }, i*55);
    obs.observe(d);
  });
}

buildFilters(); renderPort();

/* ============================
   FEATURED
   ============================ */
function renderFeat() {
  const g = document.getElementById('feat-g');
  FEAT.forEach((item, i) => {
    const d = document.createElement('div');
    d.className = 'fc rv'; d.style.transitionDelay = (i*.14)+'s';
    d.innerHTML = `
      <div class="f-thumb">
        <div class="f-thumb-bg" style="background:${item.grad};"><div class="f-thumb-ico">${item.ico}</div></div>
        <div class="f-ov"></div>
      </div>
      <div class="f-info">
        <div class="f-cat">${item.cat}</div>
        <h3 class="f-title">${item.title}</h3>
        <p class="f-client"><i class="fas fa-user" style="color:var(--p4);margin-right:6px;"></i>${item.client}</p>
        <div class="f-tags">${item.tech.map(t=>`<span class="f-tag">${t}</span>`).join('')}</div>
        <a href="#" class="f-link" onclick="return false">View Project <i class="fas fa-arrow-right"></i></a>
      </div>`;
    d.addEventListener('mousemove', e => {
      const r = d.getBoundingClientRect();
      d.style.transform = `perspective(1000px) rotateX(${(e.clientY-r.top-r.height/2)/28}deg) rotateY(${(r.width/2-(e.clientX-r.left))/28}deg) translateY(-8px)`;
    });
    d.addEventListener('mouseleave', () => { d.style.transform=''; });
    g.appendChild(d);
  });
}
renderFeat();

/* ============================
   SERVICES
   ============================ */
function renderSvcs() {
  const g = document.getElementById('srv-g');
  SVCS.forEach((s, i) => {
    const d = document.createElement('div');
    d.className = 'svc rv'; d.style.transitionDelay = (i*.07)+'s';
    d.innerHTML = `
      <div class="svc-iw"><i class="${s.ico}"></i></div>
      <h3 class="svc-t">${s.t}</h3>
      <p class="svc-d">${s.d}</p>
      <div class="svc-arr">Learn More <i class="fas fa-arrow-right"></i></div>`;
    d.addEventListener('mousemove', e => {
      const r = d.getBoundingClientRect();
      d.style.transform = `perspective(800px) rotateX(${(e.clientY-r.top-r.height/2)/22}deg) rotateY(${(r.width/2-(e.clientX-r.left))/22}deg) translateY(-8px)`;
    });
    d.addEventListener('mouseleave', () => { d.style.transform=''; });
    g.appendChild(d);
  });
}
renderSvcs();

/* ============================
   WHY
   ============================ */
function renderWhy() {
  const g = document.getElementById('why-g');
  WHY.forEach((w, i) => {
    const d = document.createElement('div');
    d.className = 'wc rv'; d.style.transitionDelay = (i*.09)+'s';
    d.innerHTML = `<div class="wn">${w.n}</div><div class="wi"><i class="${w.ico}"></i></div><h3 class="wt">${w.t}</h3><p class="wd">${w.d}</p>`;
    g.appendChild(d);
  });
}
renderWhy();

/* ============================
   TESTIMONIALS
   ============================ */
let tCur = 0, tTimer;
function renderTesti() {
  const tr = document.getElementById('ttrack'), td = document.getElementById('tdots');
  TESTI.forEach((t, i) => {
    const sl = document.createElement('div');
    sl.className = 'tslide' + (i===0?' on':'');
    sl.innerHTML = `
      <div class="tcard">
        <div class="tstars">${'<i class="fas fa-star"></i>'.repeat(5)}</div>
        <p class="ttxt">${t.txt}</p>
        <div class="tauth">
          <div class="tavatar" style="background:${t.col};">${t.init}</div>
          <div><div class="tname">${t.nm}</div><div class="tpos">${t.pos}</div></div>
        </div>
      </div>`;
    tr.appendChild(sl);
    const dot = document.createElement('div');
    dot.className = 'tdot' + (i===0?' on':'');
    dot.addEventListener('click', () => goT(i));
    td.appendChild(dot);
  });
}

function goT(i) {
  document.querySelectorAll('.tslide').forEach(s=>s.classList.remove('on'));
  document.querySelectorAll('.tdot').forEach(d=>d.classList.remove('on'));
  tCur = ((i%TESTI.length)+TESTI.length)%TESTI.length;
  document.querySelectorAll('.tslide')[tCur].classList.add('on');
  document.querySelectorAll('.tdot')[tCur].classList.add('on');
  clearInterval(tTimer); tTimer = setInterval(() => goT(tCur+1), 5500);
}

renderTesti();
tTimer = setInterval(() => goT(tCur+1), 5500);
document.getElementById('tprev').addEventListener('click', () => goT(tCur-1));
document.getElementById('tnext').addEventListener('click', () => goT(tCur+1));

/* ============================
   LIGHTBOX
   ============================ */
let lbIdx = 0;
function openLb(item) {
  lbIdx = PORT.findIndex(p=>p.id===item.id);
  setLb(item);
  document.getElementById('lb').classList.add('on');
  document.body.style.overflow='hidden';
}
function setLb(item) {
  document.getElementById('lbt').textContent = item.title;
  document.getElementById('lbd').textContent = item.cat.replace(/-/g,' ') + ' · ' + item.client;
  document.getElementById('lbvt').textContent = item.title;
  const ph = document.getElementById('lbph');
  ph.innerHTML = `<i class="fas fa-film" style="background:${item.grad};-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;"></i><p>${item.title}</p><small>Video preview — click outside to close</small>`;
}
function closeLb() { document.getElementById('lb').classList.remove('on'); document.body.style.overflow=''; }
document.getElementById('lbx').addEventListener('click', closeLb);
document.getElementById('lb').addEventListener('click', e => { if(e.target===document.getElementById('lb')) closeLb(); });
document.getElementById('lbpv').addEventListener('click', () => { lbIdx=(lbIdx-1+PORT.length)%PORT.length; setLb(PORT[lbIdx]); });
document.getElementById('lbnx').addEventListener('click', () => { lbIdx=(lbIdx+1)%PORT.length; setLb(PORT[lbIdx]); });
document.addEventListener('keydown', e => {
  const lb = document.getElementById('lb');
  if(e.key==='Escape'&&lb.classList.contains('on')) closeLb();
  if(e.key==='ArrowLeft'&&lb.classList.contains('on')) { lbIdx=(lbIdx-1+PORT.length)%PORT.length; setLb(PORT[lbIdx]); }
  if(e.key==='ArrowRight'&&lb.classList.contains('on')) { lbIdx=(lbIdx+1)%PORT.length; setLb(PORT[lbIdx]); }
});

/* ============================
   MAGNETIC BUTTONS
   ============================ */
document.querySelectorAll('.mag').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${x*.28}px,${y*.28}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transition = 'transform .45s cubic-bezier(.4,0,.2,1)';
    btn.style.transform = '';
    setTimeout(() => btn.style.transition = '', 450);
  });
});

/* ============================
   PARALLAX HERO
   ============================ */
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  const hc = document.querySelector('.hcontent');
  if (hc && s < window.innerHeight) {
    hc.style.transform = `translateY(${s*.28}px)`;
    hc.style.opacity = 1 - s/700;
  }
}, {passive:true});

/* ============================
   RE-OBSERVE AFTER DYNAMIC RENDER
   ============================ */
setTimeout(() => {
  const obs2 = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('up'); obs2.unobserve(e.target); } });
  }, {threshold:.08, rootMargin:'0px 0px -30px 0px'});
  document.querySelectorAll('.rv:not(.up)').forEach(el => obs2.observe(el));
}, 200);
