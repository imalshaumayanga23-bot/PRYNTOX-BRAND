const products = [
  ...["Black","White","Red","Blue","Off White"].map((c,i)=>({name:`Oversized Plain Tee — ${c}`,category:"oversized",label:"OVERSIZED / PLAIN",colour:c,desc:"Relaxed oversized silhouette. A clean everyday essential.",image:["photo-1521572163474-6864f9cf17ab","photo-1576566588028-4147f3842f27","photo-1503341504253-dff4815485f1","photo-1523398002811-999ca8dec234","photo-1576566588028-4147f3842f27"][i]||"photo-1521572163474-6864f9cf17ab"})),
  ...["Black / White","White / Black","Red / White","Blue / White","Off White / Black"].map((c,i)=>({name:`Raglan Plain Tee — ${c}`,category:"raglan",label:"RAGLAN / PLAIN",colour:c,desc:"Classic contrast-sleeve styling with an easy everyday fit.",image:["photo-1503341504253-dff4815485f1","photo-1521572163474-6864f9cf17ab","photo-1523398002811-999ca8dec234","photo-1576566588028-4147f3842f27","photo-1576566588028-4147f3842f27"][i]||"photo-1521572163474-6864f9cf17ab"})),
  ...["Black","White","Navy","Olive","Stone"].map((c,i)=>({name:`Regular Line-up Shirt — ${c}`,category:"regular",label:"REGULAR / LINE-UP",colour:c,desc:"A timeless regular fit made for versatile daily styling.",image:["photo-1598033129183-c4f50c736f10","photo-1603252109303-2751441dd157","photo-1596755094514-f87e34085b2c","photo-1603252110481-7ba873bf42ab","photo-1620012253295-c15a3e5a5c2b"][i]||"photo-1598033129183-c4f50c736f10"})),
  ...["Studio Graphic","Essential Mark","Back Print","Minimal Type"].map((c,i)=>({name:`Hoodie — ${c}`,category:"hoodies",label:"HOODIE / DESIGN",colour:"Black / Neutral",desc:"A considered graphic hoodie design. Ask us about available colourways.",image:["photo-1556821840-3a63f95609a7","photo-1578681994506-b8f463449011","photo-1556821840-3a63f95609a7","photo-1578768079052-aa76e52ff62e"][i]})),
  ...["Black","Stone","Olive","Charcoal"].map((c,i)=>({name:`Cargo Pants — ${c}`,category:"cargo",label:"CARGO / SOLID",colour:c,desc:"Utility-inspired cargo styling in a versatile solid colour.",image:["photo-1517438476312-10d79c077509","photo-1473966968600-fa801b869a1a","photo-1515886657613-9f3515b0c78f","photo-1506629905607-d9d3a3d9e5c0"][i]||"photo-1473966968600-fa801b869a1a"}))
];
const photoUrl = id => `https://images.unsplash.com/${id.startsWith("photo-")?id:"photo-1521572163474-6864f9cf17ab"}?auto=format&fit=crop&w=750&q=82`;
const grid=document.getElementById("productGrid");
let selectedProduct=null, selectedSize="M";
function render(filter="all"){
  grid.innerHTML="";
  products.filter(p=>filter==="all"||p.category===filter).forEach((p,i)=>{
    const card=document.createElement("article");card.className="product-card";card.style.animationDelay=`${i*35}ms`;
    card.innerHTML=`<div class="product-photo"><img loading="lazy" src="${photoUrl(p.image)}" alt="${p.name}"><span class="product-badge">${p.label}</span><span class="quick-view">VIEW DETAILS + ORDER</span></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.colour}</p></div><span class="price">ENQUIRE</span></div>`;
    card.addEventListener("click",()=>openProduct(p));grid.appendChild(card);
  });
}
function openProduct(p){
 selectedProduct=p;document.getElementById("modalTitle").textContent=p.name;document.getElementById("modalCategory").textContent=p.label;document.getElementById("modalDescription").textContent=p.desc;document.getElementById("modalImage").style.backgroundImage=`url("${photoUrl(p.image)}")`;
 const colour=document.getElementById("modalColour");colour.innerHTML=`<option>${p.colour}</option><option>Ask for other available colours</option>`;
 document.getElementById("modalQty").value=1;selectedSize="M";document.querySelectorAll("#sizeOptions button").forEach(b=>b.classList.toggle("selected",b.textContent==="M"));
 document.getElementById("productModal").classList.add("open");document.getElementById("productModal").setAttribute("aria-hidden","false");
}
document.getElementById("sizeOptions").addEventListener("click",e=>{if(e.target.tagName==="BUTTON"){selectedSize=e.target.textContent;document.querySelectorAll("#sizeOptions button").forEach(b=>b.classList.toggle("selected",b===e.target));}});
document.getElementById("modalOrder").addEventListener("click",()=>{
 if(!selectedProduct)return;
 const qty=Math.max(1,Math.min(20,Number(document.getElementById("modalQty").value)||1));
 const colour=document.getElementById("modalColour").value;
 const msg=`Hello PRYNTOX! I would like to enquire about an order.%0A%0AProduct: ${encodeURIComponent(selectedProduct.name)}%0AColour: ${encodeURIComponent(colour)}%0ASize: ${selectedSize}%0AQuantity: ${qty}%0A%0APlease confirm the price, availability and payment/delivery details.`;
 window.open(`https://wa.me/94788703868?text=${msg}`,"_blank","noopener");
});
function closeModal(){document.getElementById("productModal").classList.remove("open");document.getElementById("productModal").setAttribute("aria-hidden","true")}
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("productModal").addEventListener("click",e=>{if(e.target.id==="productModal")closeModal()});
document.getElementById("categoryTabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;document.querySelectorAll(".category-tabs button").forEach(x=>x.classList.toggle("active",x===b));render(b.dataset.filter)});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
render();
let pct=0;const bar=document.getElementById("loaderBar"),pctText=document.getElementById("loaderPct"),intro=document.getElementById("intro");
const timer=setInterval(()=>{pct=Math.min(100,pct+Math.ceil(Math.random()*9));bar.style.width=pct+"%";pctText.textContent=String(pct).padStart(2,"0")+"%";if(pct>=100){clearInterval(timer);setTimeout(()=>intro.classList.add("done"),280)}},65);
