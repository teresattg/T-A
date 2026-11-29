const weddingDate = new Date("2027-08-28T18:00:00+02:00").getTime();
function updateCountdown(){
  const distance = weddingDate - Date.now();
  const values = distance > 0 ? {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  } : {days:0,hours:0,minutes:0,seconds:0};
  Object.entries(values).forEach(([key,value])=>{
    const node=document.getElementById(key);
    if(node) node.textContent=String(value).padStart(2,"0");
  });
}
updateCountdown(); setInterval(updateCountdown,1000);
const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector("#nav");
toggle?.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
  toggle.textContent=open?"×":"☰";
});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded","false");
  if(toggle) toggle.textContent="☰";
}));
