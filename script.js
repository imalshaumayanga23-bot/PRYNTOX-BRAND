const categories=[
 ["oversized","Oversized Plain T-Shirt",5],
 ["raglan","Raglan Plain T-Shirt",5],
 ["regular","Regular Line-up Shirt",5],
 ["hoodies","Printed Hoodie",4],
 ["cargo","Plain Cargo Pants",4]
];
const safeIds=["photo-1521572163474-6864f9cf17ab","photo-1503342217505-b0a15ec3261c","photo-1523381210434-271e8be1f52b","photo-1576566588028-4147f3842f27","photo-1529139574466-a303027c1d8b","photo-1551488831-00ddcb6c6bd3","photo-1551028719-00167b16eac5","photo-1512436991641-6745cdb1723f","photo-1525507119028-ed4c629a60a3","photo-1551232864-3f0890e580d9","photo-1542291026-7eec264c27ff","photo-1523398002811-999ca8dec234"];
const grid=document.getElementById("productGrid");
let products=[];
categories.forEach(([key,label,count])=>{for(let i=1;i<=count;i++){products.push({key,label,index:i,img:safeIds[(products.length)%safeIds.length]})}});
function render(filter="all"){
 grid.innerHTML="";
 products.filter(p=>filter==="all"||p.key===filter).forEach((p,n)=>{
  const card=document.createElement("article");card.className="product-card";
  card.innerHTML=`<div class="product-photo"><img loading="lazy" src="https://images.unsplash.com/${p.img}?auto=format&fit=crop&w=700&q=80" alt="${p.label} style ${p.index}"><span class="product-tag">${p.key.toUpperCase()}</span></div><div class="product-info"><div><h3>${p.label} — ${String(p.index).padStart(2,"0")}</h3><p>PRYNTOX STUDIO / STYLE ${String(n+1).padStart(2,"0")}</p></div><span>↗</span></div>`;
  card.addEventListener("click",()=>{document.querySelector("#order select[name=product]").value=p.label;document.querySelector("#order").scrollIntoView({behavior:"smooth"})});
  grid.appendChild(card);
 });
}
render();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active")?.classList.remove("active");btn.classList.add("active");render(btn.dataset.filter)}));
const menu=document.getElementById("menuToggle"),nav=document.getElementById("nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.getElementById("orderForm").addEventListener("submit",e=>{
 e.preventDefault();const d=new FormData(e.target);
 const msg=`Hello PRYNTOX! I would like to place an order.%0AName: ${encodeURIComponent(d.get("name"))}%0AProduct: ${encodeURIComponent(d.get("product"))}%0AColour: ${encodeURIComponent(d.get("colour"))}%0ASize: ${encodeURIComponent(d.get("size"))}%0APrint: ${encodeURIComponent(d.get("print"))}%0APosition: ${encodeURIComponent(d.get("position"))}%0ADetails: ${encodeURIComponent(d.get("notes")||"None")}`;
 window.open(`https://wa.me/94788703868?text=${msg}`,"_blank","noopener");
});
let progress=0;const bar=document.getElementById("loaderBar"),percent=document.getElementById("loaderPercent"),intro=document.getElementById("intro");
const timer=setInterval(()=>{progress=Math.min(progress+Math.ceil(Math.random()*9),100);bar.style.width=progress+"%";percent.textContent=String(progress).padStart(2,"0")+"%";if(progress===100){clearInterval(timer);setTimeout(()=>intro.classList.add("done"),450)}},95);
window.addEventListener("load",()=>{if(progress<75)progress=75});
