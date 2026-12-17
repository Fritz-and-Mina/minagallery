const SHOWS=[
 {id:"menmachine",y:2026,k:["group","digital"],artist:"Digital artists",title:"Men & Machine",dates:"Nov 2026",medium:"Digital art",text:"Digital art where human imagination meets technology. Taking over from Ganbrood's show in October.",url:"instagram.com/minagallery.cafe",img:"ig-09",tbc:"Artist names and end date"},
 {id:"ganbrood",y:2026,k:["solo","digital"],artist:"Ganbrood",title:"Ganbrood",dates:"Oct 2026",medium:"Exhibition",text:"Ganbrood's work filled MINA's walls in October 2026.",url:"instagram.com/minagallery.cafe",c:["#1C34D9","#0E1022","#C98B4E"],tbc:"Title, dates and poster"},
 {id:"dutchtide",y:2025,k:["solo","digital"],artist:"Dutchtide",title:"Crypto Art Museum — Exhibition Nr. 2",dates:"10 Oct – 10 Nov 2025",medium:"Digital art on screens across two floors; permanent collection in Copernicus Sphere #1",text:"The second Crypto Art exhibition at MINA, with new work by Dutchtide, creator of Midnight Breeze, about absence, waves and storms. Screens showed digital art every day; visitors could set up a Base wallet with Lisanne Drost, collect art or become a Friend of the Museum. With Playground Amsterdam, Abbi3, Project Copernicus and Visueel Versterkt.",url:"/dutchtide-exhibition/"},
 {id:"telescore",y:2025,k:["solo"],artist:"Iyamari",title:"Telescore Project",dates:"5 Jul – 22 Aug 2025",medium:"Exhibition",text:"The Telescore Project began in Japan in 2016 and became a theatre performance with dancers in London in 2018. After the move to the Netherlands in 2019 it paused during lockdown; this exhibition opened a new chapter, rooted in nature and music.",url:"/telescore-project-exhibition-amsterdam/"},
 {id:"echoes",y:2025,k:["group"],artist:"Rebecca Engels & Sravani Panchavati",title:"Echoes of the Wild",dates:"6 – 27 Jun 2025",medium:"Two-person exhibition",text:"Rebecca Engels and Sravani Panchavati take you on a trip through nature and the wild.",url:"/echos-in-the-wild/"},
 {id:"mimi",y:2025,k:["solo"],artist:"Mimi Yamanaka",title:"Mimi Yamanaka",dates:"24 May 2025",medium:"Ten new paintings",text:"Born in Tokyo and trained in oil painting at Tama Art University, Mimi worked for over ten years in film and advertising and as an illustrator for clients such as Shiseido and UNIQLO. She moved to the Netherlands in 2021 and returned to her own practice with ten new works for this show.",url:"/mimi-yamanaka/",tbc:"Name spelling (Yamanaka or Tanaka) and year"},
 {id:"orange",y:2025,k:["group"],artist:"Eight international artists",title:"Orange Feest",dates:"25 Apr 2025",medium:"Group exhibition",text:"A colourful group show around King's Day with Andra Bercea, Gaely Miran, Guillermo Balboa, Marcela Perrusquía, Mihai Kirilla, Rika Maja Duevel, Tamara Shachar and Wessam Matouk: international artists living in the Netherlands who found inspiration in Dutch culture.",url:"/orange-feest/"},
 {id:"szilvia",y:2025,k:["solo"],artist:"Szilvia Medgyesi",title:"Emotional Landscapes",dates:"28 Mar – 18 Apr 2025",medium:"Solo exhibition",text:"Hungarian-born and based in Amsterdam, Szilvia Medgyesi turns her experiences into visual stories about the full range of emotion, from love to loss.",url:"/szilvia-medgyesi-emotional-landscapes/"},
 {id:"saeed",y:2025,k:["solo"],artist:"Saeed ZamZam",title:"Point of Stability",dates:"24 Jan – 22 Feb 2025",medium:"Solo exhibition",text:"Saeed ZamZam is a multidisciplinary designer and artist in Amsterdam, working across interior design, scenography and fine art, trained in Aleppo and Damascus.",url:"/point-of-stability-saeed-zam-zam/"},
 {id:"dmytro",y:2024,k:["solo"],artist:"Dmytro Trach",title:"Dmytro Trach",dates:"Oct 2024",medium:"Exhibition",text:"Dmytro Trach is a Ukrainian multidisciplinary artist based in Amsterdam, who started making art at the age of ten.",url:"/dmytro-exposition"},
 {id:"emelly",y:2024,k:["solo"],artist:"Emelly Velasco",title:"Emelly Velasco",dates:"7 Sep – 4 Oct 2024",medium:"Solo exhibition",text:"A search for feminine energy shown with power and aesthetics, in a visual language full of royalty and its hierarchies.",url:"/emelly-velasco"},
 {id:"beading",y:2024,k:["workshop"],artist:"Workshop",title:"Beading Workshop",dates:"10 Aug 2024 · 10:00 – 13:00",medium:"Hands-on workshop",text:"A morning beading workshop for beginners and experienced jewellery makers alike, with guidance from expert instructors.",url:"/beading-workshop",tbc:"Year",sq:1},
 {id:"roxxane",y:2024,k:["solo"],artist:"Roxxane",title:"Roxxane",dates:"2 – 30 Aug 2024",medium:"Solo exhibition",text:"",url:"/roxxane-exhibition"},
 {id:"wessam",y:2024,k:["solo"],artist:"Wessam Matouk",title:"Wessam Matouk",dates:"15 Jun – 27 Jul 2024",medium:"Solo exhibition",text:"",url:"/wessam-matouk",tbc:"Artist text (the old page shows another artist's bio)"},
 {id:"oana",y:2024,k:["solo"],artist:"Oana Maria",title:"Oana Maria",dates:"Jun 2024",medium:"Solo exhibition",text:"",url:"/oana-maria",tbc:"Artist text (the old page shows another artist's bio)"},
 {id:"kirillai",y:2024,k:["solo"],artist:"Kirillai Mihai",title:"Three perspectives",dates:"Feb 2024",medium:"Exhibition",text:"A collection that shows the three major perspectives through which the artist sees the world working, starting with the abstract that represents time.",url:"/kirilla-mihai-exposition",sq:1},
 {id:"ioana",y:2024,k:["solo"],artist:"Ioana Zberea",title:"Ioana Zberea",dates:"Feb 2024",medium:"Exhibition",text:"Born in Romania in 1985 and trained at the University of Fine Arts in Bucharest, Ioana Zberea works in Amsterdam. She turned to art after a career in software development.",url:"/ioana-exposition",sq:1},
 {id:"petemoei",y:2024,k:["solo"],artist:"Anouk Andriessen (Petemoei)",title:"Dreamscape",dates:"Jan 2024",medium:"Intuitive abstract mixed media",text:"Anouk Andriessen makes intuitive abstract mixed-media work under the name Petemoei, old Dutch for fairy godmother.",url:"/petemoei-exposition",sq:1}
];
const pad=n=>String(n).padStart(2,"0");
function seed(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return()=>((h=Math.imul(h^h>>>15,2246822507),h=Math.imul(h^h>>>13,3266489909),(h^=h>>>16)>>>0)/4294967296)}
function poster(cv,s){
  const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),W=Math.max(200,r.width),H=W*4/3;
  cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext("2d");g.scale(dpr,dpr);
  const rnd=seed(s.id),[a,b,c]=s.c;g.fillStyle=b;g.fillRect(0,0,W,H);
  const mode=Math.floor(rnd()*3);
  if(mode===0){for(let i=0;i<7;i++){g.fillStyle=[a,c,a][i%3];g.globalAlpha=.85;g.beginPath();g.arc(rnd()*W,rnd()*H*.75,W*(.08+rnd()*.32),0,7);g.fill()}}
  else if(mode===1){for(let i=0;i<12;i++){g.fillStyle=i%2?a:c;g.globalAlpha=.9;const x=rnd()*W,y=rnd()*H*.7;g.fillRect(x,y,W*(.1+rnd()*.5),H*(.02+rnd()*.12))}}
  else{g.translate(W/2,H*.38);for(let i=0;i<18;i++){g.rotate(.35);g.fillStyle=i%3?a:c;g.globalAlpha=.75;g.fillRect(0,-3,W*(.15+rnd()*.3),6+rnd()*14)}g.setTransform(dpr,0,0,dpr,0,0)}
  const lum=h=>{const n=parseInt(h.slice(1),16);return .2126*(n>>16&255)+.7152*(n>>8&255)+.0722*(n&255)};
  const tc=[a,c].sort((p,q)=>Math.abs(lum(q)-lum(b))-Math.abs(lum(p)-lum(b)))[0];
  g.globalAlpha=1;g.fillStyle=b;g.globalAlpha=.78;g.fillRect(0,H*.62,W,H*.38);g.globalAlpha=1;g.fillStyle=tc;g.font=`800 ${W*.11}px Archivo, Arial Narrow, sans-serif`;
  const t=s.title.split("—")[0].trim().toUpperCase();wrapText(g,t,W*.07,H*.8,W*.86,W*.11);
  g.font=`400 ${W*.045}px JetBrains Mono, monospace`;g.fillText(s.dates.toUpperCase(),W*.07,H*.94);
}
function wrapText(g,txt,x,y,max,lh){const w=txt.split(" ");let line="",lines=[];for(const word of w){const t=line?line+" "+word:word;if(g.measureText(t).width>max&&line){lines.push(line);line=word}else line=t}lines.push(line);lines=lines.slice(-3);lines.forEach((l,i)=>g.fillText(l,x,y-(lines.length-1-i)*lh))}

const wall=document.getElementById("wall");let shown=SHOWS;
function render(){wall.innerHTML="";shown.forEach((s,i)=>{const b=document.createElement("button");b.className="work";b.dataset.open=s.id;b.setAttribute("aria-label",`${s.artist}, ${s.title}, ${s.dates}`);
 b.innerHTML=`<div class="frame${s.sq?" sq":""}">${s.c?"<canvas></canvas>":`<img src="/img/${s.img||s.id}.jpg" alt="Poster: ${s.title.replace(/"/g,"")}" loading="lazy">`}</div><div class="meta"><span class="who"></span><span class="what"></span><span class="when"></span><span class="tag"></span></div>`;
 b.querySelector(".who").textContent=s.artist;b.querySelector(".what").textContent=s.title;b.querySelector(".when").textContent=s.dates;b.querySelector(".tag").textContent=s.k.join(" · ");
 wall.appendChild(b);if(s.c)requestAnimationFrame(()=>poster(b.querySelector("canvas"),s))});
 document.getElementById("ctot").textContent=pad(shown.length);updCount()}
function updCount(){const items=[...wall.children];if(!items.length)return;const x=wall.scrollLeft;let idx=0;items.forEach((el,i)=>{if(el.offsetLeft-wall.offsetLeft<=x+20)idx=i});document.getElementById("cnum").textContent=pad(idx+1)}
wall.addEventListener("scroll",()=>requestAnimationFrame(updCount),{passive:true});
document.querySelectorAll("[data-f]").forEach(ch=>ch.addEventListener("click",()=>{document.querySelectorAll("[data-f]").forEach(c=>c.setAttribute("aria-pressed",c===ch));const f=ch.dataset.f;shown=f==="all"?SHOWS:SHOWS.filter(s=>String(s.y)===f||s.k.includes(f));wall.scrollLeft=0;render()}));
const step=()=>{const w=wall.children[0];return w?w.getBoundingClientRect().width+parseFloat(getComputedStyle(wall).columnGap||40):300};
document.getElementById("next").onclick=()=>wall.scrollBy({left:step(),behavior:"smooth"});
document.getElementById("prev").onclick=()=>wall.scrollBy({left:-step(),behavior:"smooth"});
wall.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){wall.scrollBy({left:step(),behavior:"smooth"})}if(e.key==="ArrowLeft"){wall.scrollBy({left:-step(),behavior:"smooth"})}});
// drag to scroll (mouse)
let down=false,sx=0,sl=0,moved=0;
wall.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;down=true;moved=0;sx=e.clientX;sl=wall.scrollLeft;wall.classList.add("drag")});
addEventListener("pointermove",e=>{if(!down)return;const d=e.clientX-sx;moved=Math.abs(d);wall.scrollLeft=sl-d});
addEventListener("pointerup",()=>{down=false;wall.classList.remove("drag")});
wall.addEventListener("click",e=>{if(moved>6){e.stopPropagation();e.preventDefault();moved=0}},true);

// drawer
const dr=document.getElementById("drawer"),sc=document.getElementById("scrim");let lastFocus=null;
function openShow(id){const s=SHOWS.find(x=>x.id===id);if(!s)return;lastFocus=document.activeElement;
 document.getElementById("d-no").textContent=`Wall label No. ${pad(SHOWS.indexOf(s)+1)} / ${SHOWS.length}`;
 document.getElementById("d-title").textContent=s.title;document.getElementById("d-artist").textContent=s.artist;
 const dl=document.getElementById("d-dl");dl.innerHTML="";[["Dates",s.dates],["Medium",s.medium],["Type",s.k.join(", ")],["Year",String(s.y)]].forEach(([k,v])=>{const dt=document.createElement("dt");dt.textContent=k;dt.style.opacity=".6";const dd=document.createElement("dd");dd.textContent=v;dd.style.margin="0";dl.append(dt,dd)});
 document.getElementById("d-text").textContent=s.text||"";
 document.getElementById("d-note").textContent=(s.url.startsWith("instagram")?"Source: Instagram @minagallery.cafe":"");
 dr.hidden=false;requestAnimationFrame(()=>{dr.classList.add("on");sc.classList.add("on");const di=document.getElementById("d-img");di.src=s.c?"":"/img/"+(s.img||s.id)+".jpg";di.hidden=!!s.c;di.alt="Poster: "+s.title;di.parentElement.style.aspectRatio=s.sq?"1/1":"3/4";document.getElementById("dx").focus()})}
function closeShow(){dr.classList.remove("on");sc.classList.remove("on");setTimeout(()=>{dr.hidden=true},450);if(lastFocus)lastFocus.focus()}
document.addEventListener("click",e=>{const t=e.target.closest("[data-open]");if(t)openShow(t.dataset.open)});
document.getElementById("dx").onclick=closeShow;sc.onclick=closeShow;addEventListener("keydown",e=>{if(e.key==="Escape"&&!dr.hidden)closeShow()});

// hero spotlight
const sp=document.getElementById("spot"),hero=sp.parentElement,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let mx=.72,my=.42,tx=mx,ty=my;
function drawSpot(){const r=hero.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);if(sp.width!==Math.round(r.width*dpr)){sp.width=r.width*dpr;sp.height=r.height*dpr}
 const g=sp.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);const W=r.width,H=r.height;g.clearRect(0,0,W,H);
 // plaster texture: faint vertical joins
 g.fillStyle="rgba(255,255,255,.025)";for(let x=0;x<W;x+=160)g.fillRect(x,0,1,H);
 mx+=(tx-mx)*.08;my+=(ty-my)*.08;const cx=mx*W,cy=my*H,R=Math.max(W,H)*.42;
 const gr=g.createRadialGradient(cx,cy,0,cx,cy,R);gr.addColorStop(0,"rgba(255,246,220,.20)");gr.addColorStop(.45,"rgba(255,246,220,.07)");gr.addColorStop(1,"rgba(255,246,220,0)");
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 // beam
 g.fillStyle="rgba(255,246,220,.035)";g.beginPath();g.moveTo(cx-40,0);g.lineTo(cx+40,0);g.lineTo(cx+R*.5,cy);g.lineTo(cx-R*.5,cy);g.closePath();g.fill();
 if(!reduce)requestAnimationFrame(drawSpot)}
hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height});
hero.addEventListener("pointerleave",()=>{tx=.72;ty=.42});
addEventListener("resize",()=>{sp.width=0;if(reduce)drawSpot();});


// TRAM 7: STARRY NIGHT ON THE WETERINGSCHANS (Fritz-animatie + Van Gogh): tram komt aan, stopt bij Rijksmuseum & MINA Gallery, rijdt door en kleurt de ultramarijn schets in
(function(){
 const ill=document.getElementById("ill");if(!ill)return;
 const pin=ill.closest(".street-pin"),view=document.getElementById("illView"),tram=document.getElementById("illTram"),brush=document.getElementById("illBrush"),pct=document.getElementById("illPct"),tu=document.getElementById("illTourist"),sps=[...ill.querySelectorAll(".ill-sp")];
 const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),eo=t=>1-Math.pow(1-cl(t),2.2),ei=t=>Math.pow(cl(t),2.2);
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 function draw(){const r=pin.getBoundingClientRect();if(!r.height)return;const W=ill.offsetWidth,TW=tram.offsetWidth||W*.3;
  const f=reduce?.45:cl((innerHeight*.6-r.top)/(r.height-innerHeight*.3));
  const STOP=W*880/2172-TW,A=.35,B=.62;let x;
  if(f<A)x=-TW-20+(STOP+TW+20)*eo(f/A);else if(f<B)x=STOP;else x=STOP+(W+40-STOP)*ei((f-B)/(1-B));
  tram.style.transform=`translateX(${x.toFixed(1)}px)`;
  const front=cl(x+TW,0,W),bw=brush.offsetWidth||W*.03;
  ill.style.setProperty("--front",front.toFixed(1)+"px");
  brush.style.transform=`translateX(${(front-bw*.5).toFixed(1)}px)`;brush.style.opacity=front>2&&front<W-2?1:0;
  pct.textContent=Math.round(front/W*100)+"%";
  if(tu){const t0=A+.06;if(f<t0){tu.style.opacity=0}else{const q=(f-t0)/(1-t0),door=STOP+TW*.82;tu.style.opacity=Math.min(1,q*12).toFixed(2);const mid=W*.5,a=.32,b=.62;let tx,fl='';if(q<a)tx=door+(mid-door)*(q/a);else if(q<b){tx=mid;if(q>a+.04&&q<b-.05)fl=' scaleX(-1)'}else tx=mid+(W*1.05-mid)*((q-b)/(1-b));tu.style.transform=`translateX(${tx.toFixed(1)}px)${fl}`}}
  sps.forEach(e=>{const d=+e.dataset.dir,o=+e.dataset.o,v=+e.dataset.v,ew=e.offsetWidth;const p=((o+f*v*d)%1+1)%1;const px=-ew+p*(W+ew);e.style.transform=`translateX(${px.toFixed(1)}px)${d<0?" scaleX(-1)":""}`});
  if(W>view.clientWidth+2){const vw=view.clientWidth;const sh=cl(f<B+.08?x+TW-vw*.38:W*.47-vw/2,0,W-vw);ill.style.transform=`translateX(${-sh.toFixed(1)}px)`}else ill.style.transform="";}
 addEventListener("scroll",()=>requestAnimationFrame(draw),{passive:true});addEventListener("resize",draw);addEventListener("hashchange",()=>setTimeout(draw,60));
 ill.querySelectorAll("img").forEach(im=>{if(!im.complete)im.addEventListener("load",draw,{once:true})});draw();
})();


render();drawSpot();
