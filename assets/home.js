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
drawSpot();
