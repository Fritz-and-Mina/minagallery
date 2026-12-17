const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
// WAKE THE BEANS — one continuous coffee film (v5). Objects ride with the page; the stream connects them and drifts to the artwork's palette.
const bc=document.getElementById("brew"),stage=document.getElementById("brewStage"),cafe=document.getElementById("cafe"),chaps=[...stage.querySelectorAll(".chap")];
const art=new Image();art.src="/img/kirillai-work.jpg";
let W=1,H=1,DPR=1,FT=null,FTt=0,FH=1,CH=[],CC=[.12,.36,.6,.86],T=0,lastBg="";
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,mix=(a,b,t)=>a+(b-a)*t,sm=t=>(t=clamp(t),t*t*(3-2*t));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function ramp(st,t){t=clamp(t);for(let i=1;i<st.length;i++)if(t<=st[i][0]){const a=st[i-1],b=st[i],k=(t-a[0])/((b[0]-a[0])||1),A=hex(a[1]),B=hex(b[1]);return A.map((v,j)=>Math.round(mix(v,B[j],k)))}return hex(st[st.length-1][1])}
const rgba=(c,a=1)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`,shade=(c,k)=>c.map(v=>Math.round(clamp(v*k,0,255)));
// palettes: espresso and crème → saffron, turquoise, ultramarine-violet and carmine from Kirillai Mihai's painting
const BG=[[0,"#F2EADF"],[.3,"#EBDCC8"],[.5,"#F2D894"],[.7,"#EDB938"],[1,"#E6A817"]];
const ACC=[[0,"#8A4F24"],[.4,"#8A4F24"],[.6,"#3A2FB0"],[1,"#2E2590"]];
const STREAM=[[0,"#2A170D"],[.3,"#4A2A18"],[.44,"#7A4522"],[.54,"#A8601C"],[.64,"#C2243A"],[.76,"#1FB5B8"],[1,"#1FB5B8"]];
const STRIPE=[[0,"#C98B4E"],[.44,"#E2B57A"],[.56,"#22C2C4"],[.7,"#3A2FB0"],[.84,"#C2243A"],[1,"#F4EBD8"]];
const MOB=()=>W<760;
function sizeBrew(){const r=bc.parentElement.getBoundingClientRect();DPR=Math.min(2,devicePixelRatio||1);W=Math.max(1,r.width);H=Math.max(1,r.height);bc.width=Math.round(W*DPR);bc.height=Math.round(H*DPR);
 FH=Math.max(1,stage.offsetHeight);CH=chaps.map(c=>({top:c.offsetTop,h:c.offsetHeight}));CC=CH.map(c=>(c.top+c.h/2)/FH)}
function progress(){FTt=stage.getBoundingClientRect().top;if(FT===null||reduce)FT=FTt}
function anchorX(f){const V=MOB()?[.62,.38,.6,.5]:[.72,.3,.7,.66];if(f<=CC[0])return V[0];for(let i=1;i<4;i++)if(f<=CC[i])return mix(V[i-1],V[i],sm((f-CC[i-1])/(CC[i]-CC[i-1])));return V[3]}
const spiralA=f=>Math.exp(-Math.pow((f-CC[2])/.09,2));
const rnd=i=>((i*9301+49297)%233280)/233280;

function bean(g,x,y,s,rot,eye,split){
 const w=64*s,h=88*s,shape=()=>{g.beginPath();g.ellipse(0,0,w,h,0,0,7)};
 for(const side of split>0?[-1,1]:[0]){
  g.save();g.translate(x+side*split*80*s,y-split*24*s);g.rotate(rot+side*split*.7);
  if(side){g.beginPath();g.rect(side<0?-w-4:0,-h-4,w+4,2*h+8);g.clip()}
  const gr=g.createRadialGradient(-w*.35,-h*.4,4*s,0,0,h*1.05);gr.addColorStop(0,"#8B5A36");gr.addColorStop(.45,"#5A341E");gr.addColorStop(1,"#24130A");
  g.fillStyle=gr;shape();g.fill();
  g.strokeStyle="#1A0C05";g.lineWidth=7*s;g.lineCap="round";g.beginPath();g.moveTo(0,-h*.86);g.bezierCurveTo(w*.42,-h*.3,-w*.42,h*.3,0,h*.86);g.stroke();
  g.strokeStyle="rgba(255,220,180,.2)";g.lineWidth=2*s;g.beginPath();g.moveTo(5*s,-h*.84);g.bezierCurveTo(w*.48,-h*.28,-w*.36,h*.32,5*s,h*.84);g.stroke();
  g.fillStyle="rgba(255,236,210,.16)";g.beginPath();g.ellipse(-w*.42,-h*.38,w*.18,h*.3,-.35,0,7);g.fill();
  if(side){g.save();shape();g.clip();const ig=g.createLinearGradient(side<0?-8*s:8*s,0,0,0);ig.addColorStop(0,"rgba(156,106,67,0)");ig.addColorStop(1,"#B07A4E");g.fillStyle=ig;g.fillRect(side<0?-10*s:0,-h,10*s,2*h);g.restore()}
  // face: sleepy lids that open, gone once the bean splits
  const fa=clamp(1-split*3);if(fa>0){g.globalAlpha=fa;g.lineWidth=3*s;g.strokeStyle="#FFF4E6";g.fillStyle="#FFF4E6";
   for(const ex of [-w*.46,w*.46]){if(eye<.2){g.beginPath();g.arc(ex,-h*.1,9*s,.15*Math.PI,.85*Math.PI);g.stroke()}else{g.beginPath();g.ellipse(ex,-h*.1,9*s,9*s*eye,0,0,7);g.fill();g.fillStyle="#1A0C05";g.beginPath();g.arc(ex+2*s,-h*.08,4.4*s*eye,0,7);g.fill();g.fillStyle="#FFF4E6"}}
   if(eye>.6){g.beginPath();g.arc(0,h*.2,10*s,.15*Math.PI,.85*Math.PI);g.stroke()}g.globalAlpha=1}
  g.restore()}}
function miniBean(g,x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle="#3B2214";g.beginPath();g.ellipse(0,0,9*s,12*s,0,0,7);g.fill();g.strokeStyle="#140803";g.lineWidth=1.6*s;g.beginPath();g.moveTo(0,-10*s);g.quadraticCurveTo(4*s,0,0,10*s);g.stroke();g.restore()}
function kettle(g,x,y,s,tilt){
 g.save();g.translate(x,y);g.rotate(tilt);
 const st=g.createLinearGradient(-70*s,0,70*s,0);st.addColorStop(0,"#6E767D");st.addColorStop(.35,"#EEF1F2");st.addColorStop(.6,"#B8BFC4");st.addColorStop(1,"#5E666C");
 g.lineCap="round";g.strokeStyle="#262321";g.lineWidth=12*s;g.beginPath();g.moveTo(50*s,-48*s);g.bezierCurveTo(124*s,-62*s,124*s,42*s,60*s,40*s);g.stroke();
 g.strokeStyle=st;g.lineWidth=11*s;g.beginPath();g.moveTo(-56*s,38*s);g.bezierCurveTo(-122*s,40*s,-110*s,-70*s,-150*s,-92*s);g.stroke();
 g.fillStyle=st;g.beginPath();g.moveTo(-48*s,-58*s);g.lineTo(48*s,-58*s);g.bezierCurveTo(70*s,-10*s,74*s,40*s,66*s,56*s);g.lineTo(-66*s,56*s);g.bezierCurveTo(-74*s,40*s,-70*s,-10*s,-48*s,-58*s);g.fill();
 g.fillStyle="#2F2B28";g.fillRect(-66*s,52*s,132*s,8*s);
 g.fillStyle=st;g.beginPath();g.ellipse(0,-58*s,50*s,13*s,0,Math.PI,0);g.fill();g.fillStyle="#262321";g.beginPath();g.arc(0,-74*s,8*s,0,7);g.fill();
 g.restore();const tx=-154*s,ty=-94*s,c=Math.cos(tilt),sn=Math.sin(tilt);return [x+tx*c-ty*sn,y+tx*sn+ty*c]}
function dripper(g,x,y,s,bloom){
 const rw=86*s,bw=26*s,hh=96*s;
 const tg=g.createLinearGradient(x-rw,0,x+rw,0);tg.addColorStop(0,"#7E3218");tg.addColorStop(.4,"#D0744A");tg.addColorStop(.7,"#B4552E");tg.addColorStop(1,"#6E2A12");
 g.fillStyle="#9A4524";g.beginPath();g.ellipse(x,y+hh+8*s,72*s,13*s,0,0,7);g.fill();
 g.fillStyle="#C8683A";g.beginPath();g.ellipse(x,y+hh+3*s,68*s,11*s,0,0,7);g.fill();
 g.fillStyle=tg;g.beginPath();g.moveTo(x-rw,y);g.lineTo(x+rw,y);g.lineTo(x+bw,y+hh);g.lineTo(x-bw,y+hh);g.closePath();g.fill();
 g.strokeStyle="rgba(60,20,8,.3)";g.lineWidth=1.5*s;for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(x+k*rw/4.3,y+8*s);g.lineTo(x+k*bw/4.3,y+hh-4*s);g.stroke()}
 g.fillStyle="#D9835A";g.beginPath();g.ellipse(x,y,rw,16*s,0,0,7);g.fill();
 g.fillStyle="#5A2610";g.beginPath();g.ellipse(x,y+2*s,rw-8*s,12*s,0,0,7);g.fill();
 if(bloom>0){g.save();g.beginPath();g.ellipse(x,y+2*s,rw-9*s,11*s,0,0,7);g.clip();g.globalAlpha=bloom;g.fillStyle="#6B3B1C";g.fillRect(x-rw,y-20*s,2*rw,40*s);
  for(let i=0;i<16;i++){const r=rnd(i+3),bx=x+(r-.5)*rw*1.5,by=y+((i%3)-1)*4*s,br=(2+r*4)*s*(.7+.3*Math.sin(T*3+i));g.fillStyle="rgba(214,160,104,.85)";g.beginPath();g.arc(bx,by,br,0,7);g.fill()}g.restore()}
 return y+hh+10*s}
function paintedFrame(g,x,y,F,s,a){
 g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(-.018);g.lineJoin="round";
 g.strokeStyle="#3A2FB0";g.lineWidth=22*s;g.strokeRect(-F,-F,2*F,2*F);
 g.strokeStyle="#5546D8";g.lineWidth=7*s;g.strokeRect(-F+5*s,-F-5*s,2*F-8*s,2*F+8*s);
 g.fillStyle="#E0457B";const n=Math.round(F*8/(30*s));for(let i=0;i<n;i++){const t=i/n*4,sd=Math.floor(t),u=t-sd,P=[[-F+u*2*F,-F],[F,-F+u*2*F],[F-u*2*F,F],[-F,F-u*2*F]][sd];g.beginPath();g.arc(P[0],P[1],4.5*s,0,7);g.fill()}
 g.restore()}
function cupTop(g,x,y,s,artP,inP,ribbonOn){
 if(inP<=0)return;g.save();g.globalAlpha=inP;const R=190*s;
 if(artP>0)paintedFrame(g,x,y,250*s,s,inP*sm(artP*1.4));
 g.globalAlpha=inP;g.fillStyle="rgba(60,30,10,.2)";g.beginPath();g.ellipse(x+16*s,y+20*s,R,R*.96,0,0,7);g.fill();
 const sg=g.createRadialGradient(x-40*s,y-50*s,10,x,y,R);sg.addColorStop(0,"#FFFFFF");sg.addColorStop(.8,"#EEE8DE");sg.addColorStop(1,"#CFC7BA");g.fillStyle=sg;g.beginPath();g.arc(x,y,R,0,7);g.fill();
 g.strokeStyle="rgba(0,0,0,.06)";g.lineWidth=2*s;g.beginPath();g.arc(x,y,R*.8,0,7);g.stroke();
 g.fillStyle="#F6F1EA";g.strokeStyle="rgba(0,0,0,.08)";g.beginPath();if(g.roundRect)g.roundRect(x+118*s,y-20*s,74*s,40*s,20*s);else g.rect(x+118*s,y-20*s,74*s,40*s);g.fill();g.stroke();
 g.fillStyle="#FFFFFF";g.beginPath();g.arc(x,y,134*s,0,7);g.fill();
 g.strokeStyle="#1C34D9";g.lineWidth=5*s;g.beginPath();g.arc(x,y,130*s,0,7);g.stroke();
 const L=116*s;g.save();g.beginPath();g.arc(x,y,L,0,7);g.clip();
 const lg=g.createRadialGradient(x,y,4,x,y,L);lg.addColorStop(0,"#EBCDA5");lg.addColorStop(.55,"#B9773F");lg.addColorStop(1,"#6E3E1E");g.fillStyle=lg;g.fillRect(x-L,y-L,2*L,2*L);
 // latte swirl turning into paint
 const sw=sm(artP*2.2),rev=sm((artP-.3)/.55);
 if(sw>0){const cols=["#FFF4E6","#22C2C4","#E3A511","#C2243A","#3A2FB0"];g.lineCap="round";
  cols.forEach((c,k)=>{g.strokeStyle=c;g.globalAlpha=inP*(k?sw:1-sw*.3)*(1-rev*.6);g.lineWidth=(k?9:14)*s;g.beginPath();for(let r=4;r<L;r+=3){const a=r*.07/s+T*.5+k*1.25,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;r===4?g.moveTo(px,py):g.lineTo(px,py)}g.stroke()})}
 else{g.fillStyle="#FFF4E6";g.globalAlpha=inP*.9;const hs=38*s;g.beginPath();g.moveTo(x,y+hs*.45);g.bezierCurveTo(x-hs*1.2,y-hs*.1,x-hs*.5,y-hs*.75,x,y-hs*.2);g.bezierCurveTo(x+hs*.5,y-hs*.75,x+hs*1.2,y-hs*.1,x,y+hs*.45);g.fill()}
 if(rev>0&&art.complete&&art.naturalWidth){g.globalAlpha=inP*rev;g.translate(x,y);g.rotate((1-rev)*1.6);const k=Math.max(2*L/art.naturalWidth,2*L/art.naturalHeight)*1.08;g.drawImage(art,-art.naturalWidth*k/2,-art.naturalHeight*k*.48,art.naturalWidth*k,art.naturalHeight*k);g.setTransform(DPR,0,0,DPR,0,0)}
 if(ribbonOn>0&&!reduce){g.globalAlpha=inP*ribbonOn*.5;g.strokeStyle="#FFF4E6";g.lineWidth=2*s;for(let i=0;i<3;i++){const r=((T*.6+i/3)%1)*L;g.globalAlpha=inP*ribbonOn*.5*(1-r/L);g.beginPath();g.arc(x,y,r,0,7);g.stroke()}}
 g.restore();
 g.globalAlpha=inP;g.strokeStyle="rgba(255,248,238,.6)";g.lineWidth=5*s;g.beginPath();g.arc(x,y,L-2*s,0,7);g.stroke();
 g.fillStyle="rgba(255,255,255,.2)";g.beginPath();g.ellipse(x-52*s,y-62*s,42*s,16*s,-.6,0,7);g.fill();
 g.restore()}
function ribbon(g,ys,ye,s,fOf,xOf,ys0){
 if(ye-ys<4)return;const pts=[];for(let y=ys;y<ye;y+=4)pts.push(y);pts.push(ye);
 const P=pts.map(y=>{const f=fOf(y),x=xOf(y),tw=Math.cos(y*.019-T*2.6+f*6);let w=mix(9,30,sm((f-.25)/.45))*s*(.26+.74*Math.abs(tw));w*=sm((y-ys0)/(26*s));w*=mix(.45,1,sm((ye-y)/(70*s)));return {x,y,f,tw,w}});
 P.forEach((p,i)=>{const q0=P[Math.max(0,i-2)],q1=P[Math.min(P.length-1,i+2)],dx=q1.x-q0.x,dy=q1.y-q0.y,l=Math.hypot(dx,dy)||1;p.nx=-dy/l;p.ny=dx/l});
 for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];
  const col=shade(ramp(STREAM,a.f),a.tw<0?.78:1);
  const quad=(o1,o2,c)=>{g.fillStyle=c;g.strokeStyle=c;g.lineWidth=.8;g.beginPath();g.moveTo(a.x+a.nx*a.w*o1,a.y+a.ny*a.w*o1);g.lineTo(b.x+b.nx*b.w*o1,b.y+b.ny*b.w*o1);g.lineTo(b.x+b.nx*b.w*o2,b.y+b.ny*b.w*o2);g.lineTo(a.x+a.nx*a.w*o2,a.y+a.ny*a.w*o2);g.closePath();g.fill();g.stroke()};
  quad(-1,1,rgba(col));
  const sa=sm((a.f-.4)/.16);if(sa>0){const sc=ramp(STRIPE,a.f),sd=a.tw<0?-1:1;quad(sd*-.05,sd*.55,rgba(shade(sc,a.tw<0?.8:1),.95*sa))}
  const hl=.32*Math.abs(a.tw);if(hl>.04){g.strokeStyle=`rgba(255,255,255,${hl})`;g.lineWidth=1.6*s;const o=(a.tw<0?-.72:.72);g.beginPath();g.moveTo(a.x+a.nx*a.w*o,a.y+a.ny*a.w*o);g.lineTo(b.x+b.nx*b.w*o,b.y+b.ny*b.w*o);g.stroke()}}
 // drops thrown off where the stream spirals
 for(let i=0;i<34;i++){const r=rnd(i+11),y=ys+(((reduce?0:T*.22)+r)%1)*(ye-ys),f=fOf(y),A=spiralA(f);if(A<.08)continue;const x=xOf(y)+(rnd(i+40)-.5)*170*s*A;g.fillStyle=rgba(ramp(i%2?STREAM:STRIPE,f),.85*A);g.beginPath();g.arc(x,y,(2+r*5)*s,0,7);g.fill()}}

function drawBrew(){
 const g=bc.getContext("2d");g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);
 const ft=FT,mob=MOB(),S=Math.min(W/(mob?520:640),H/820,1.25),fOf=y=>(y-ft)/FH;
 const bg=ramp(BG,fOf(H/2)),ac=ramp(ACC,fOf(H/2)),key=bg.join()+ac.join();
 if(key!==lastBg){cafe.style.setProperty("--cbg",rgba(bg));cafe.style.setProperty("--cacc",rgba(ac));lastBg=key}
 if(ft>H||ft+FH<0||!CH.length)return;
 const at=(i,k)=>ft+CH[i].top+CH[i].h*k;
 // 1 bean
 const by=at(0,mob?.3:.42),bx=W*anchorX(fOf(by)),wake=sm((H*.95-by)/(H*.4)),split=sm((H*.52-by)/(H*.3));
 // 2 dripper + kettle
 const dy=at(1,mob?.3:.38),dx=W*anchorX(fOf(dy)),enter=sm((H*1.1-dy)/(H*.4)),pour=sm((H*.8-dy)/(H*.3));
 // 4 cup locks in place and becomes the painting
 const cxp=W*(mob?.5:.66),cRaw=ft+CH[3].top+H*.55,cy=Math.max(cRaw,H*(mob?.36:.47)),artP=sm((cy-cRaw)/(H*.38)),inP=sm((H*1.3-cy)/(H*.5));
 const drB=dy+(96+10)*S,ye0=cy<H+60?cy:H+60,ye=pour>=.999?ye0:Math.min(ye0,drB+pour*H*1.5),endP=sm((artP-.15)/.6),ys=mix(drB,ye0,endP);
 const xOf=y=>{const f=fOf(y);let x=W*anchorX(f)+(reduce?0:Math.sin(y*.011-T*1.3))*10*S+Math.sin(y*.024-T*2.1+1)*spiralA(f)*W*(mob?.18:.13);
  x=mix(dx,x,sm((y-drB)/(H*.2)));if(cy<H+60)x=mix(x,cxp,sm(1-(cy-y)/(H*.3)));return x};
 if(window.MINA3D){const zOf=y=>Math.cos(y*.024-T*2.1+1)*spiralA(fOf(y))*W*(mob?.18:.13)*.9;window.MINA3D.frame({W,H,S,mob,bx,by,wake,split,dx,dy,enter,pour,drB,ys,ye,xOf,fOf,zOf,cxp,cy,artP,inP,ribbonOn:pour*(1-endP)});return}
 cupTop(g,cxp,cy,S*(mob?.9:1),artP,inP,pour*(1-endP));
 if(pour>0)ribbon(g,ys,ye,S,fOf,xOf,drB);
 // grounds and tumbling beans fall from the split bean into the dripper
 if(split>0&&by<H+100){const x1=dx,y1=dy;g.fillStyle=`rgba(42,23,13,${.9*split})`;
  for(let i=0;i<90;i++){const r=rnd(i),p=((reduce?.5:T*.45)+i/90)%1;const x=mix(bx,x1,sm(p))+(r-.5)*mix(8,54,Math.sin(p*Math.PI))*S,y=mix(by,y1,p*p);if(y<-10||y>H+10)continue;g.beginPath();g.arc(x,y,(1.2+r*2.4)*S,0,7);g.fill()}
  for(let i=0;i<7;i++){const p=((reduce?.3:T*.28)+i/7)%1;const x=mix(bx,x1,sm(p))+(rnd(i+90)-.5)*60*S,y=mix(by,y1,p*p);if(y>-20&&y<H+20){g.globalAlpha=split*clamp((1-p)*4);miniBean(g,x,y,S*1.1,T*2+i);g.globalAlpha=1}}}
 if(enter>0&&dy<H+300&&drB>-40){
  const kx=dx+(mob?150:200)*S+(1-ease(enter))*W*.5,ky=dy-150*S,tip=kettle(g,kx,ky,S,-.6*pour);
  if(pour>.04){g.strokeStyle=`rgba(225,240,248,${.85*pour})`;g.lineWidth=3.4*S;g.lineCap="round";g.beginPath();g.moveTo(tip[0],tip[1]);g.quadraticCurveTo(tip[0]-4*S,(tip[1]+dy)/2,dx+8*S,dy);g.stroke()}
  dripper(g,dx,dy,S,pour)}
 if(by>-200&&by<H+200)bean(g,bx,by-split*H*.04,S*(mob?1:1.15),reduce?0:Math.sin(T*.9)*.06,wake,split);
}
function brewLoop(){if(!reduce)T+=.016;if(FT===null)progress();FT+=(FTt-FT)*(reduce?1:.2);drawBrew();requestAnimationFrame(brewLoop)}
addEventListener("scroll",progress,{passive:true});addEventListener("resize",()=>{sizeBrew();progress()});
if(document.fonts)document.fonts.ready.then(()=>sizeBrew());
sizeBrew();progress();brewLoop();

// 3D LAYER — the same choreography rendered as real 3D objects with light, reflections and shadows (three.js).
// Falls back to the 2D canvas above when WebGL or the library is unavailable.
window.MINA3D=(()=>{try{
 if(!window.THREE)return null;const TH=THREE;const cv=document.getElementById("brew3d");if(!cv)return null;
 const R=new TH.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:"high-performance"});
 R.setClearColor(0x000000,0);R.outputColorSpace=TH.SRGBColorSpace;R.toneMapping=TH.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
 R.shadowMap.enabled=true;R.shadowMap.type=TH.PCFSoftShadowMap;
 const scene=new TH.Scene(),cam=new TH.PerspectiveCamera(30,1,10,20000);
 // studio environment for porcelain, steel and the glossy coffee
 const pm=new TH.PMREMGenerator(R),env=new TH.Scene();
 env.add(new TH.Mesh(new TH.SphereGeometry(100,48,24),new TH.ShaderMaterial({side:TH.BackSide,vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:"varying vec3 v;void main(){float t=v.y*.5+.5;vec3 c=mix(vec3(.22,.15,.1),vec3(1.,.95,.88),smoothstep(.15,.85,t));c+=vec3(2.2,2.,1.8)*smoothstep(.9,.985,dot(v,normalize(vec3(-.5,.65,.6))));c+=vec3(1.)*smoothstep(.93,.99,dot(v,normalize(vec3(.75,.25,.55))));gl_FragColor=vec4(c,1.);}"})));
 scene.environment=pm.fromScene(env,.03).texture;
 scene.add(new TH.HemisphereLight(0xfff4e6,0x5a3a24,.55));
 const key=new TH.DirectionalLight(0xfff0dc,2.4);key.castShadow=true;key.shadow.bias=-.0004;key.shadow.normalBias=1.5;scene.add(key,key.target);
 const shadowPlane=new TH.Mesh(new TH.PlaneGeometry(1,1),new TH.ShadowMaterial({opacity:.13}));shadowPlane.position.z=-140;shadowPlane.receiveShadow=true;scene.add(shadowPlane);
 const PM=o=>new TH.MeshPhysicalMaterial(o),col=h=>new TH.Color(h);
 const mat={bean:PM({color:0x5a341e,roughness:.4,clearcoat:.55,clearcoatRoughness:.3}),inner:PM({color:0xb07a4e,roughness:.75}),crease:PM({color:0x170a04,roughness:.6}),
  eye:PM({color:0xfff4e6,roughness:.25,clearcoat:1}),pupil:PM({color:0x120804,roughness:.15,clearcoat:1}),grounds:PM({color:0x2a170d,roughness:.8}),
  clay:PM({color:0xb4552e,roughness:.55,clearcoat:.35,clearcoatRoughness:.4}),bloom:PM({color:0x5a2e14,roughness:.35,clearcoat:.8}),foam:PM({color:0xd6a068,roughness:.4}),
  steel:PM({color:0xdfe3e6,metalness:1,roughness:.2}),dark:PM({color:0x262321,roughness:.45,clearcoat:.4}),water:PM({color:0xdff1fb,roughness:.05,transparent:true,opacity:.75,clearcoat:1}),
  porcelain:PM({color:0xffffff,roughness:.22,clearcoat:.9,clearcoatRoughness:.15}),ultra:PM({color:0x1c34d9,roughness:.35,clearcoat:.6}),
  ribbon:PM({vertexColors:true,roughness:.16,clearcoat:1,clearcoatRoughness:.08,side:TH.DoubleSide}),drop:PM({roughness:.15,clearcoat:1}),
  frame:PM({color:0x3a2fb0,roughness:.85,transparent:true}),dot:PM({color:0xe0457b,roughness:.6,transparent:true})};
 const shadowy=o=>{o.traverse(m=>{if(m.isMesh){m.castShadow=true}});return o};
 // ---- bean: two halves that open like a book, crease, waking eyes
 const RX=64,RY=88,RZ=46,bean=new TH.Group(),halves=[];
 const surfZ=(x,y)=>RZ*Math.sqrt(Math.max(0,1-(x/RX)**2-(y/RY)**2));
 for(const side of [-1,1]){const h=new TH.Group();
  const m=new TH.Mesh(new TH.SphereGeometry(1,56,40,side>0?Math.PI/2:-Math.PI/2,Math.PI),mat.bean);m.scale.set(RX,RY,RZ);h.add(m);
  const cap=new TH.Mesh(new TH.CircleGeometry(1,48),mat.inner);cap.scale.set(RZ*.97,RY*.97,1);cap.rotation.y=side>0?-Math.PI/2:Math.PI/2;h.add(cap);
  const ex=side*RX*.46,ey=RY*.1,ez=surfZ(ex,ey);const eye=new TH.Group();eye.position.set(ex,ey,ez-2);
  const w=new TH.Mesh(new TH.SphereGeometry(9,24,16),mat.eye);const p=new TH.Mesh(new TH.SphereGeometry(4.6,16,12),mat.pupil);p.position.set(side*1.5,-1,7.5);eye.add(w,p);h.add(eye);h.userData={side,eye};
  halves.push(h);bean.add(h)}
 const crv=[];for(let i=0;i<=40;i++){const t=-1+i/20,y=-t*RY*.84,x=-RX*.34*Math.sin(Math.PI*t*.95);crv.push(new TH.Vector3(x,y,surfZ(x,y)+1))}
 const crease=new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(crv),80,4.6,10,false),mat.crease);bean.add(crease);
 const mouth=new TH.Mesh(new TH.TorusGeometry(10,2.3,10,28,Math.PI*.7),mat.eye);mouth.rotation.z=Math.PI+Math.PI*.15;mouth.position.set(0,-RY*.2,surfZ(0,-RY*.2)+1);bean.add(mouth);
 scene.add(shadowy(bean));
 // grounds and small tumbling beans
 const grounds=new TH.InstancedMesh(new TH.IcosahedronGeometry(1,1),mat.grounds,90);grounds.castShadow=true;scene.add(grounds);
 const minis=new TH.InstancedMesh(new TH.SphereGeometry(1,14,10),mat.bean,7);minis.castShadow=true;scene.add(minis);
 // ---- dripper (terracotta V60 shape)
 const dr=new TH.Group(),drIn=new TH.Group();dr.add(drIn);
 const prof=[[0,6],[22,6],[84,96],[86,100],[93,101],[93,105],[82,105],[24,0],[0,0]].map(p=>new TH.Vector2(p[0],p[1]));
 drIn.add(new TH.Mesh(new TH.LatheGeometry(prof.reverse(),72),mat.clay));
 const foot=new TH.Mesh(new TH.CylinderGeometry(66,72,10,64),mat.clay);foot.position.y=-4;drIn.add(foot);
 for(let k=0;k<14;k++){const a=k/14*Math.PI*2,rib=new TH.Mesh(new TH.CylinderGeometry(1.6,1.6,98,6),mat.clay);rib.position.set(Math.cos(a)*53.5,50,Math.sin(a)*53.5);rib.lookAt(Math.cos(a)*115.5,140,Math.sin(a)*115.5);rib.rotateX(Math.PI/2);drIn.add(rib)}
 const bloomDisk=new TH.Mesh(new TH.CircleGeometry(78,48),mat.bloom);bloomDisk.rotation.x=-Math.PI/2;bloomDisk.position.y=92;drIn.add(bloomDisk);
 const bubbles=new TH.InstancedMesh(new TH.SphereGeometry(1,10,8),mat.foam,18);drIn.add(bubbles);
 scene.add(shadowy(dr));
 // ---- gooseneck kettle
 const ket=new TH.Group(),ketIn=new TH.Group();ket.add(ketIn);ketIn.position.y=-58;
 ketIn.add(new TH.Mesh(new TH.LatheGeometry([[0,0],[62,0],[67,5],[70,40],[63,88],[51,110],[48,116],[0,116]].map(p=>new TH.Vector2(p[0],p[1])),72),mat.steel));
 const band=new TH.Mesh(new TH.CylinderGeometry(67.5,66,8,64),mat.dark);band.position.y=5;ketIn.add(band);
 const lid=new TH.Mesh(new TH.SphereGeometry(49,40,12,0,Math.PI*2,0,Math.PI/2),mat.steel);lid.scale.y=.28;lid.position.y=115;ketIn.add(lid);
 const knob=new TH.Mesh(new TH.SphereGeometry(8,20,14),mat.dark);knob.position.y=132;ketIn.add(knob);
 const tube=(pts,r,m)=>new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(pts.map(p=>new TH.Vector3(p[0],p[1],p[2]||0))),64,r,12,false),m);
 ketIn.add(tube([[50,100],[100,118],[126,90],[122,40],[64,20]],6,mat.dark));
 ketIn.add(tube([[-56,22],[-104,16],[-118,70],[-126,126],[-150,150]],5.6,mat.steel));
 const tip=new TH.Object3D();tip.position.set(-153,152,0);ketIn.add(tip);
 scene.add(shadowy(ket));
 const water=new TH.Mesh(new TH.BufferGeometry(),mat.water);scene.add(water);
 // ---- the ribbon of coffee: a real twisting sheet with a painted stripe
 const ROWS=520,VPR=6,OFF=[-1,-.05,-.05,.55,.55,1];
 const rg=new TH.BufferGeometry(),rPos=new Float32Array(ROWS*VPR*3),rCol=new Float32Array(ROWS*VPR*3),idx=[];
 for(let i=0;i<ROWS-1;i++)for(const k of [0,2,4]){const a=i*VPR+k,b=a+1,c=a+VPR,d=c+1;idx.push(a,c,b,b,c,d)}
 rg.setIndex(idx);rg.setAttribute("position",new TH.BufferAttribute(rPos,3).setUsage(TH.DynamicDrawUsage));rg.setAttribute("color",new TH.BufferAttribute(rCol,3).setUsage(TH.DynamicDrawUsage));
 const rib=new TH.Mesh(rg,mat.ribbon);rib.castShadow=true;rib.frustumCulled=false;scene.add(rib);
 const drops=new TH.InstancedMesh(new TH.SphereGeometry(1,12,10),mat.drop,34);drops.castShadow=true;scene.add(drops);
 // ---- cup on saucer, latte surface painted live, painted frame behind
 const cup=new TH.Group(),cupIn=new TH.Group();cup.add(cupIn);
 cupIn.add(new TH.Mesh(new TH.LatheGeometry([[0,2],[50,0],[58,6],[96,52],[124,92],[134,110],[127,110],[116,92],[90,56],[54,13],[0,13]].map(p=>new TH.Vector2(p[0],p[1])).reverse(),96),mat.porcelain));
 const rimR=new TH.Mesh(new TH.TorusGeometry(130.5,2.6,12,120),mat.ultra);rimR.rotation.x=Math.PI/2;rimR.position.y=110.5;cupIn.add(rimR);
 const handle=new TH.Mesh(new TH.TorusGeometry(30,9,18,40,Math.PI*1.25),mat.porcelain);handle.position.set(128,60,0);handle.rotation.z=-Math.PI*.62;cupIn.add(handle);
 const saucer=new TH.Mesh(new TH.LatheGeometry([[0,-12],[150,-12],[186,-4],[194,2],[188,3],[146,-4],[0,-4]].map(p=>new TH.Vector2(p[0],p[1])).reverse(),96),mat.porcelain);cupIn.add(saucer);
 const lc=document.createElement("canvas");lc.width=lc.height=512;const ltex=new TH.CanvasTexture(lc);ltex.colorSpace=TH.SRGBColorSpace;ltex.anisotropy=4;
 const liquid=new TH.Mesh(new TH.CircleGeometry(117,72),PM({map:ltex,roughness:.3,clearcoat:.7,clearcoatRoughness:.2}));liquid.rotation.x=-Math.PI/2;liquid.position.y=99;cupIn.add(liquid);
 scene.add(shadowy(cup));
 const frame=new TH.Group();
 for(const [x,y,w,h] of [[0,1,2,0],[0,-1,2,0],[1,0,0,2],[-1,0,0,2]]){const b=new TH.Mesh(new TH.BoxGeometry(1,1,1),mat.frame);b.userData={x,y,w,h};frame.add(b)}
 const dots=new TH.InstancedMesh(new TH.SphereGeometry(1,10,8),mat.dot,64);frame.add(dots);scene.add(shadowy(frame));
 // live latte painting: crème → swirl in the artwork's colours → the artwork
 function paintLiquid(artP,flow){const g=lc.getContext("2d"),x=256,y=256,L=256;g.setTransform(1,0,0,1,0,0);
  const lg=g.createRadialGradient(x,y,4,x,y,L);lg.addColorStop(0,"#EBCDA5");lg.addColorStop(.55,"#B9773F");lg.addColorStop(1,"#6E3E1E");g.fillStyle=lg;g.fillRect(0,0,512,512);
  const sw=sm(artP*2.2),rev=sm((artP-.3)/.55);
  if(sw>0){g.lineCap="round";["#FFF4E6","#22C2C4","#E3A511","#C2243A","#3A2FB0"].forEach((c,k)=>{g.strokeStyle=c;g.globalAlpha=(k?sw:1-sw*.3)*(1-rev*.6);g.lineWidth=k?20:30;g.beginPath();for(let r=6;r<L;r+=5){const a=r*.032+T*.5+k*1.25,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;r===6?g.moveTo(px,py):g.lineTo(px,py)}g.stroke()})}
  else{g.fillStyle="#FFF4E6";g.globalAlpha=.92;const hs=84;g.beginPath();g.moveTo(x,y+hs*.45);g.bezierCurveTo(x-hs*1.2,y-hs*.1,x-hs*.5,y-hs*.75,x,y-hs*.2);g.bezierCurveTo(x+hs*.5,y-hs*.75,x+hs*1.2,y-hs*.1,x,y+hs*.45);g.fill()}
  if(rev>0&&art.complete&&art.naturalWidth){g.globalAlpha=rev;g.translate(x,y);g.rotate((1-rev)*1.6);const k=Math.max(2*L/art.naturalWidth,2*L/art.naturalHeight)*1.08;g.drawImage(art,-art.naturalWidth*k/2,-art.naturalHeight*k*.48,art.naturalWidth*k,art.naturalHeight*k);g.setTransform(1,0,0,1,0,0)}
  if(flow>0&&!reduce){g.strokeStyle="#FFF4E6";g.lineWidth=4;for(let i=0;i<3;i++){const r=((T*.6+i/3)%1)*L;g.globalAlpha=flow*.5*(1-r/L);g.beginPath();g.arc(x,y,r,0,7);g.stroke()}}
  g.globalAlpha=.5;g.strokeStyle="#FFF8EE";g.lineWidth=10;g.beginPath();g.arc(x,y,L-5,0,7);g.stroke();g.globalAlpha=1;ltex.needsUpdate=true}
 let lastW=0,lastH=0,lastLiquid="";
 const M4=new TH.Matrix4(),Q=new TH.Quaternion(),E=new TH.Euler(),V=new TH.Vector3(),SC=new TH.Vector3(),C=new TH.Color();
 const setI=(im,i,x,y,z,s,rx=0,ry=0,rz=0,sy=s,sz=s)=>{V.set(x,y,z);Q.setFromEuler(E.set(rx,ry,rz));SC.set(s,sy,sz);M4.compose(V,Q,SC);im.setMatrixAt(i,M4)};
 const srgb=(c,o)=>o.setRGB(c[0]/255,c[1]/255,c[2]/255,TH.SRGBColorSpace);
 function resize(W,H){R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(W,H,false);cam.aspect=W/H;cam.fov=30;const d=(H/2)/Math.tan(15*Math.PI/180);cam.position.set(0,0,d);cam.near=Math.max(10,d-3000);cam.far=d+3000;cam.updateProjectionMatrix();
  const sz=W<760?1024:2048;if(key.shadow.mapSize.x!==sz){key.shadow.mapSize.set(sz,sz);if(key.shadow.map){key.shadow.map.dispose();key.shadow.map=null}}
  const sc=key.shadow.camera;sc.left=-W;sc.right=W;sc.top=H;sc.bottom=-H;sc.near=10;sc.far=d*3;sc.updateProjectionMatrix();
  key.position.set(-W*.18,H*.55,d*1.1);key.target.position.set(0,0,-140);shadowPlane.scale.set(W*3,H*3,1);lastW=W;lastH=H}
 function frame3(o){const {W,H,S,mob}=o;if(W!==lastW||H!==lastH)resize(W,H);
  const wx=x=>x-W/2,wy=y=>H/2-y;
  // bean
  const bOn=o.by>-260&&o.by<H+260;bean.visible=bOn;
  if(bOn){bean.position.set(wx(o.bx),wy(o.by-o.split*H*.04),40);bean.scale.setScalar(S*(mob?1:1.15));bean.rotation.set(.12,(reduce?0:Math.sin(T*.9))*.38-.15,-.18);
   const fa=clamp(1-o.split*3);crease.visible=mouth.visible=o.split<.02;mouth.scale.setScalar(Math.max(.001,(o.wake>.6?1:0)*fa));
   halves.forEach(h=>{const s=h.userData.side;h.position.set(s*o.split*80,o.split*24,0);h.rotation.set(0,s*o.split*.65,-s*o.split*.7);const e=h.userData.eye;e.scale.set(Math.max(.001,fa),Math.max(.06,o.wake)*Math.max(.001,fa),Math.max(.001,fa))})}
  // grounds + small beans falling into the dripper
  const gOn=o.split>0&&bOn;grounds.visible=minis.visible=gOn;
  if(gOn){for(let i=0;i<90;i++){const r=rnd(i),p=((reduce?.5:T*.45)+i/90)%1,x=mix(o.bx,o.dx,sm(p))+(r-.5)*mix(8,54,Math.sin(p*Math.PI))*S,y=mix(o.by,o.dy,p*p);setI(grounds,i,wx(x),wy(y),(rnd(i+7)-.5)*60*S,(1.4+r*2.6)*S*o.split,r*6,r*3,0)}grounds.instanceMatrix.needsUpdate=true;
   for(let i=0;i<7;i++){const p=((reduce?.3:T*.28)+i/7)%1,x=mix(o.bx,o.dx,sm(p))+(rnd(i+90)-.5)*60*S,y=mix(o.by,o.dy,p*p),s=S*clamp((1-p)*4)*o.split;setI(minis,i,wx(x),wy(y),(rnd(i+3)-.5)*80*S,Math.max(.001,s*9),T*2+i,T*1.3+i,i,Math.max(.001,s*12),Math.max(.001,s*7))}minis.instanceMatrix.needsUpdate=true}
  // dripper + kettle + water
  const dOn=o.enter>0&&o.dy<H+300&&o.drB>-200;dr.visible=ket.visible=dOn;water.visible=dOn&&o.pour>.04;
  if(dOn){dr.scale.setScalar(S);dr.position.set(wx(o.dx),wy(o.dy)-100*S*Math.cos(.32),0);dr.rotation.set(.32,0,0);
   for(let i=0;i<18;i++){const r=rnd(i+3),a=r*Math.PI*2,rr=12+rnd(i+30)*58,s=(2.5+r*5)*o.pour*(.7+.3*Math.sin(T*3+i));setI(bubbles,i,Math.cos(a)*rr,94,Math.sin(a)*rr,Math.max(.001,s))}bubbles.instanceMatrix.needsUpdate=true;bloomDisk.visible=o.pour>.02;
   ket.scale.setScalar(S);ket.position.set(wx(o.dx+(mob?150:200)*S+(1-ease(o.enter))*W*.5),wy(o.dy-150*S),30);ket.rotation.set(.08,-.28,.62*o.pour);ket.updateMatrixWorld(true);
   if(water.visible){const t0=tip.getWorldPosition(new TH.Vector3()),t1=new TH.Vector3(wx(o.dx+6*S),wy(o.dy)-6*S,8);const mid=new TH.Vector3((t0.x+t1.x)/2-4*S,(t0.y+t1.y)/2,(t0.z+t1.z)/2);
    water.geometry.dispose();water.geometry=new TH.TubeGeometry(new TH.QuadraticBezierCurve3(t0,mid,t1),24,1.9*S*o.pour,8,false)}}
  // ribbon
  let n=0;
  if(o.pour>0&&o.ye-o.ys>4){const step=Math.max(3,(o.ye-o.ys)/(ROWS-2));const pts=[];for(let y=o.ys;y<o.ye&&pts.length<ROWS-1;y+=step)pts.push(y);pts.push(o.ye);n=pts.length;
   const P=pts.map(y=>{const f=o.fOf(y);let w=mix(9,30,sm((f-.25)/.45))*S;w*=sm((y-o.drB)/(26*S));w*=mix(.45,1,sm((o.ye-y)/(70*S)));return {x:wx(o.xOf(y)),y:wy(y),z:o.zOf(y),f,w,th:y*.019-T*2.6+f*6}});
   const t=new TH.Vector3(),nn=new TH.Vector3(),b=new TH.Vector3(),wv=new TH.Vector3();const mc=new TH.Color(),scc=new TH.Color();
   for(let i=0;i<n;i++){const p=P[i],q0=P[Math.max(0,i-1)],q1=P[Math.min(n-1,i+1)];t.set(q1.x-q0.x,q1.y-q0.y,q1.z-q0.z).normalize();nn.set(-t.y,t.x,0).normalize();b.crossVectors(t,nn).normalize();
    wv.copy(nn).multiplyScalar(Math.cos(p.th)).addScaledVector(b,Math.sin(p.th)).multiplyScalar(p.w);
    srgb(ramp(STREAM,p.f),mc);const sa=sm((p.f-.4)/.16);srgb(ramp(STRIPE,p.f),scc);scc.lerp(mc,1-sa*.95);
    for(let k=0;k<VPR;k++){const j=(i*VPR+k)*3,of=OFF[k];rPos[j]=p.x+wv.x*of;rPos[j+1]=p.y+wv.y*of;rPos[j+2]=p.z+wv.z*of;const cc=(k===2||k===3)?scc:mc;rCol[j]=cc.r;rCol[j+1]=cc.g;rCol[j+2]=cc.b}}
   rg.attributes.position.needsUpdate=true;rg.attributes.color.needsUpdate=true;rg.setDrawRange(0,Math.max(0,(n-1))*18);rg.computeVertexNormals();rg.computeBoundingSphere()}
  rib.visible=n>1;
  let dc=0;if(n>1){for(let i=0;i<34;i++){const r=rnd(i+11),y=o.ys+(((reduce?0:T*.22)+r)%1)*(o.ye-o.ys),f=o.fOf(y),A=spiralA(f);if(A<.08)continue;const x=o.xOf(y)+(rnd(i+40)-.5)*170*S*A;setI(drops,dc,wx(x),wy(y),o.zOf(y)+(rnd(i+60)-.5)*120*S*A,(2+r*5)*S*A);srgb(ramp(i%2?STREAM:STRIPE,f),C);drops.setColorAt(dc,C);dc++}}
  drops.count=dc;drops.instanceMatrix.needsUpdate=true;if(drops.instanceColor)drops.instanceColor.needsUpdate=true;
  // cup + frame
  const cOn=o.inP>.01&&o.cy<H+400;cup.visible=frame.visible=cOn;
  if(cOn){const cs=S*(mob?.9:1)*(.82+.18*o.inP);cup.scale.setScalar(cs);cup.position.set(wx(o.cxp),wy(o.cy),0);cupIn.position.y=-110;cup.rotation.set(Math.PI/2-.5,(reduce?0:Math.sin(T*.5))*.05,-.12+o.artP*.12);
   const key2=(o.artP*200|0)+":"+(((o.ribbonOn>0||(o.artP>0&&o.artP<1))&&!reduce)?(T*30|0):0);if(key2!==lastLiquid){paintLiquid(o.artP,o.ribbonOn);lastLiquid=key2}
   const fa=sm(o.artP*1.4)*o.inP,F=250*S*(mob?.9:1)*(.92+.08*fa);frame.visible=fa>.01;frame.position.set(wx(o.cxp),wy(o.cy),-120);frame.rotation.set(0,.16*(1-fa),-.018);mat.frame.opacity=mat.dot.opacity=fa;
   frame.children.forEach(m=>{if(!m.userData||m.isInstancedMesh)return;const u=m.userData;m.position.set(u.x*F,u.y*F,0);m.scale.set(u.w?2*F+22*S:22*S,u.h?2*F+22*S:22*S,10*S)});
   for(let i=0;i<64;i++){const t=i/64*4,sd=Math.floor(t),u=t-sd,P2=[[-F+u*2*F,F],[F,F-u*2*F],[F-u*2*F,-F],[-F,-F+u*2*F]][sd];setI(dots,i,P2[0],P2[1],7*S,4.8*S)}dots.instanceMatrix.needsUpdate=true}
  R.render(scene,cam)}
 return {frame:frame3}
}catch(err){console.warn("MINA 3D unavailable, using 2D",err);return null}})();
if(window.MINA3D)document.getElementById("brew").style.display="none";



// MENU tabs
document.querySelectorAll(".m-tabs button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".m-tabs button").forEach(x=>{const on=x===b;x.setAttribute("aria-selected",on);document.getElementById(x.getAttribute("aria-controls")).hidden=!on})}));
