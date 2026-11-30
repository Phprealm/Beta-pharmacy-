const products = [
  {name:"Vitamin C Supplement",category:"Wellness",symbol:"✳",tag:"Daily wellness",desc:"Sample catalogue item"},
  {name:"Daily Multivitamins",category:"Wellness",symbol:"◉",tag:"Wellness",desc:"Sample catalogue item"},
  {name:"Digital Thermometer",category:"Health essentials",symbol:"♨",tag:"Health essentials",desc:"Sample catalogue item"},
  {name:"First Aid Kit",category:"Health essentials",symbol:"✚",tag:"Everyday care",desc:"Sample catalogue item"},
  {name:"Hand Sanitiser",category:"Personal care",symbol:"❋",tag:"Personal care",desc:"Sample catalogue item"},
  {name:"Gentle Skin Care",category:"Personal care",symbol:"✿",tag:"Skin care",desc:"Sample catalogue item"},
  {name:"Baby Care Essentials",category:"Baby & family",symbol:"♡",tag:"Baby & family",desc:"Sample catalogue item"},
  {name:"Oral Care Essentials",category:"Personal care",symbol:"☼",tag:"Personal care",desc:"Sample catalogue item"}
];
let selectedCategory="All";
const grid=document.getElementById("product-grid");
function enquiryLink(product){
  const cfg=window.BETA_CONFIG||{};
  const msg=`Hello ${cfg.pharmacyName||"Beta Pharmacy"}, I would like to enquire about ${product.name}. Please confirm availability and price.`;
  if(cfg.whatsapp) return `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(msg)}`;
  return `mailto:${cfg.email||""}?subject=${encodeURIComponent("Product enquiry: "+product.name)}&body=${encodeURIComponent(msg)}`;
}
function renderProducts(){
  const query=document.getElementById("search").value.trim().toLowerCase();
  const filtered=products.filter(p=>(selectedCategory==="All"||p.category===selectedCategory)&&(`${p.name} ${p.category} ${p.tag}`.toLowerCase().includes(query)));
  grid.innerHTML=filtered.length?filtered.map(p=>`<article class="product-card"><div class="product-art"><span class="product-tag">${p.tag}</span><span class="product-symbol">${p.symbol}</span></div><div class="product-info"><small>${p.category.toUpperCase()}</small><h3>${p.name}</h3><span>${p.desc}</span><div class="product-bottom"><span>Price on enquiry</span><a href="${enquiryLink(p)}" ${((window.BETA_CONFIG||{}).whatsapp)?"target='_blank' rel='noopener'":""}>Enquire ↗</a></div></div></article>`).join(""):`<div class="empty-state">No matching items. Try another search or contact the pharmacy team.</div>`;
}
document.getElementById("search").addEventListener("input",renderProducts);
document.getElementById("filters").addEventListener("click",e=>{const btn=e.target.closest("button[data-category]");if(!btn)return;selectedCategory=btn.dataset.category;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderProducts();});
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();