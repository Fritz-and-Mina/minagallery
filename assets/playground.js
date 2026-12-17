const opts=document.getElementById("opts");const ostep=()=>{const f=opts.querySelector(".opt");return f?f.getBoundingClientRect().width+22:300};
document.getElementById("optNext").onclick=()=>opts.scrollBy({left:ostep(),behavior:"smooth"});document.getElementById("optPrev").onclick=()=>opts.scrollBy({left:-ostep(),behavior:"smooth"});
