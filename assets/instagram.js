const sc=document.getElementById("scrim");let lastFocus=null;
// INSTAGRAM contact sheet
const IG=[
 {n:1,c:"exhibitions",t:"What you need to know about AI art. Love it or question it, it is changing the art world.",d:"29 Nov 2026",u:"p/DgVZ9c2jR9I",pick:1},
 {n:2,c:"exhibitions",t:"From Ganbrood to Men & Machine: last month Ganbrood filled our walls, now digital art where human imagination meets technology.",d:"Nov 2026",u:"reel/DgH6y9ytm2e",r:1},
 {n:3,c:"moments",t:"A day at MINA: golden autumn light, fresh coffee and art on every wall.",d:"Nov 2026",u:"reel/DgGEhz5Nhll",r:1},
 {n:4,c:"coffee",t:"The best way to drink coffee: by the window, watching the street, inspired by the art around you.",d:"Nov 2026",u:"reel/DgDGt8kNlcq",r:1},
 {n:5,c:"coffee",t:"Breakfast & Art, every day from 8 am.",d:"19 Nov 2026",u:"p/Df7r3S7DZk_",pick:1},
 {n:6,c:"coffee",t:"Melted cheese, croissants and the house-made granola bowl, everyone's favourite.",d:"Nov 2026",u:"reel/Df5By6RNQMO",r:1},
 {n:7,c:"events",t:"A chill night at MINA: art talks and pizza. Everyone is welcome, whatever you know about art.",d:"Nov 2026",u:"p/Df2S0cVjX8a"},
 {n:8,c:"events",t:"Art talks & pizza: come and say what you think.",d:"Nov 2026",u:"reel/DfxJjzutthp",r:1},
 {n:9,c:"exhibitions",t:"Digital art lovers: Men & Machine at MINA Gallery, open every day 8:00 – 18:00.",d:"12 Nov 2026",u:"p/DfpijH5t-Pb",pick:1},
 {n:10,c:"space",t:"A meeting room that doesn't put anyone to sleep: MINA's Playground, up to 12 people, digital art on the walls.",d:"Nov 2026",u:"reel/DfmyEaptBA-",r:1},
 {n:11,c:"moments",t:"Open hours 08:00 – 18:00: fresh coffee, a place to work, free wifi.",d:"9 Nov 2026",u:"p/Dfha4TdtsTl"},
 {n:12,c:"coffee",t:"Where art and coffee collide.",d:"Nov 2026",u:"reel/DffU2nFtSPy",r:1}];
const pad2=n=>String(n).padStart(2,"0");
function renderIG(f){const g=document.getElementById("igGrid");g.innerHTML="";IG.filter(x=>f==="all"||x.c===f).forEach(x=>{
 const b=document.createElement("button");b.className="shot"+(x.pick?" pick":"");b.dataset.ig=x.n;b.setAttribute("aria-label",x.t);
 b.innerHTML=`<div class="im"><img src="/img/ig-${pad2(x.n)}.jpg" alt="" loading="lazy">${x.r?'<span class="play">▶ REEL</span>':""}<div class="cap"></div></div><div class="fr"><span>${pad2(x.n)}A</span><span>${x.d.toUpperCase()}</span></div>`;
 b.querySelector(".cap").textContent=x.t;b.querySelector("img").alt=x.t;g.appendChild(b)})}
document.querySelectorAll("[data-ig]").forEach(ch=>{if(ch.classList.contains("chip"))ch.addEventListener("click",()=>{document.querySelectorAll(".chip[data-ig]").forEach(c=>c.setAttribute("aria-pressed",c===ch));renderIG(ch.dataset.ig)})});
const igb=document.getElementById("igbox");
document.getElementById("igGrid").addEventListener("click",e=>{const t=e.target.closest(".shot");if(!t)return;const x=IG.find(y=>y.n==t.dataset.ig);lastFocus=t;
 document.getElementById("ig-no").textContent=`Frame ${pad2(x.n)}A · ${x.r?"Reel":"Post"} · ${x.d}`;const im=document.getElementById("ig-img");im.src=`/img/ig-${pad2(x.n)}.jpg`;im.alt=x.t;
 document.getElementById("ig-cap").textContent=x.t;document.getElementById("ig-meta").textContent="Category: "+x.c;document.getElementById("ig-link").href="https://www.instagram.com/minagallery.cafe/"+x.u+"/";
 igb.hidden=false;requestAnimationFrame(()=>{igb.classList.add("on");sc.classList.add("on");document.getElementById("igx").focus()})});
function closeIG(){igb.classList.remove("on");sc.classList.remove("on");setTimeout(()=>{igb.hidden=true},450);if(lastFocus)lastFocus.focus()}
document.getElementById("igx").onclick=closeIG;sc.addEventListener("click",()=>{if(!igb.hidden)closeIG()});addEventListener("keydown",e=>{if(e.key==="Escape"&&!igb.hidden)closeIG()});
renderIG("all");
