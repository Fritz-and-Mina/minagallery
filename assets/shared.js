// FORMULIEREN -> /forms/send.php -> info@ (alleen op minagallery.nl; elders wordt niets verstuurd)
const LIVE=/^(www\.)?minagallery\.nl$/.test(location.hostname);
document.querySelectorAll('form[action="/forms/send.php"] input[name="t"]').forEach(i=>i.value=Date.now());
function wireForm(id,okId,thanks){const f=document.getElementById(id);if(!f)return;f.addEventListener("submit",async e=>{e.preventDefault();const ok=document.getElementById(okId);
 if(!f.name.value.trim()||!/^\S+@\S+\.\S+$/.test(f.email.value)){ok.textContent="Add your name and a valid email address.";return}
 const first=f.name.value.trim().split(" ")[0];
 if(!LIVE){ok.textContent="Preview: nothing was sent. The form sends on minagallery.nl.";return}
 const bt=f.querySelector('button[type="submit"]');bt.disabled=true;ok.textContent="Sending…";
 try{const r=await fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});const j=await r.json();
  if(j.ok){ok.textContent=`Thanks, ${first}. ${thanks}`;f.reset();f.t.value=Date.now()}else ok.textContent="Please check your name and email address and try again."}
 catch(err){ok.textContent="Sorry, that didn't go through. Please try again, or call +31 6 2036 8280."}
 bt.disabled=false})}
wireForm("prop","ok","Your proposal is in. We reply to every proposal by email.");
wireForm("book","bok","Your request is in. We'll get back to you by email with availability.");
if(new URLSearchParams(location.search).get("sent")==="1"){const o=document.getElementById("bok")||document.getElementById("ok");if(o)o.textContent="Thanks, your message is in. We'll reply by email."}


// Mobile menu: toggle the nav under the header, close it after choosing a link
{const top=document.querySelector(".top"),btn=top.querySelector(".menu-btn");
 const set=o=>{top.classList.toggle("open",o);btn.setAttribute("aria-expanded",String(o));btn.textContent=o?"Close":"Menu"};
 btn.addEventListener("click",()=>set(!top.classList.contains("open")));
 top.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>set(false)))}
