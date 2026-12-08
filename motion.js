(()=>{
"use strict";
const doc=document,body=doc.body;
if(!body)return;
const selectors=[
 ".hero-copy>*",".hero-art",".intro .eyebrow",".intro h2",".intro-text",
 ".section-head>*",".service-card",".product-card",".approach-title>*",
 ".step",".portfolio-card",".faq-list details",".contact-copy>*",".contact-form",
 ".portal-head>*",".about-copy>*",".about-pillar",".portal-card",".demo-intro>*",".demo-panel",".case-grid .case",
 ".legal-main>*"
];
const targets=[];
selectors.forEach(selector=>doc.querySelectorAll(selector).forEach(el=>{if(!targets.includes(el))targets.push(el)}));
targets.forEach((el,index)=>{
 el.classList.add("nx-reveal");
 const delay=el.matches(".service-card,.product-card,.portfolio-card,.about-pillar,.step,.faq-list details,.portal-card,.demo-panel,.case")?(index%4)*85:0;
 el.style.setProperty("--nx-delay",delay+"ms");
});
body.classList.add("nx-motion-ready");
const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduced||!("IntersectionObserver" in window)){targets.forEach(el=>el.classList.add("nx-visible"));}
else{
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("nx-visible");observer.unobserve(entry.target)}});
 },{threshold:.12,rootMargin:"0px 0px -4% 0px"});
 targets.forEach(el=>observer.observe(el));
}
const progress=doc.createElement("div");
progress.className="nx-scroll-progress";
progress.setAttribute("aria-hidden","true");
progress.innerHTML="<span></span>";
body.appendChild(progress);
const bar=progress.firstElementChild;
let scheduled=false;
const update=()=>{
 const max=doc.documentElement.scrollHeight-window.innerHeight;
 bar.style.transform="scaleX("+(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0)+")";
 scheduled=false;
};
window.addEventListener("scroll",()=>{if(!scheduled){scheduled=true;window.requestAnimationFrame(update)}},{passive:true});
window.addEventListener("resize",update,{passive:true});
update();
const sections=[...doc.querySelectorAll("main section[id]")];
const navLinks=[...doc.querySelectorAll('.site-header nav a[href^="#"]')];
if(sections.length&&navLinks.length&&"IntersectionObserver"in window){
 const navObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle("nx-nav-active",link.getAttribute("href")==="#"+entry.target.id));
  });
 },{rootMargin:"-25% 0px -65% 0px"});
 sections.forEach(section=>navObserver.observe(section));
}
})();