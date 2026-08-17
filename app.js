const products=[
{id:1,name:"Apple iPhone 15",cat:"Mobiles",price:54999,old:69900,rating:4.6,emoji:"📱"},
{id:2,name:"Samsung Galaxy S24",cat:"Mobiles",price:58999,old:74999,rating:4.5,emoji:"📱"},
{id:3,name:"HP Pavilion Laptop",cat:"Electronics",price:62990,old:74990,rating:4.4,emoji:"💻"},
{id:4,name:"Sony Wireless Headphones",cat:"Electronics",price:2499,old:4999,rating:4.3,emoji:"🎧"},
{id:5,name:"boAt Smart Watch",cat:"Electronics",price:1799,old:3999,rating:4.2,emoji:"⌚"},
{id:6,name:"Men's Casual Sneakers",cat:"Fashion",price:1299,old:2499,rating:4.1,emoji:"👟"},
{id:7,name:"Women's Handbag",cat:"Fashion",price:999,old:1999,rating:4.4,emoji:"👜"},
{id:8,name:"Air Fryer 4.5L",cat:"Home",price:3499,old:5999,rating:4.5,emoji:"🍳"},
{id:9,name:"Smart LED TV 43"",cat:"Electronics",price:26999,old:39999,rating:4.3,emoji:"📺"},
{id:10,name:"Cotton Bedsheet Set",cat:"Home",price:799,old:1499,rating:4.0,emoji:"🛏️"},
{id:11,name:"Grocery Essentials Pack",cat:"Grocery",price:599,old:799,rating:4.2,emoji:"🛒"},
{id:12,name:"Mechanical Keyboard",cat:"Electronics",price:2199,old:3499,rating:4.6,emoji:"⌨️"}];
let cart=JSON.parse(localStorage.getItem("shopkart-cart")||"[]"),active="All",query="";
const cats=["All","Mobiles","Electronics","Fashion","Home","Grocery"];
document.getElementById("categories").innerHTML=cats.map(c=>`<button onclick="setCategory('${c}')">${c==="All"?"🏠":c==="Mobiles"?"📱":c==="Electronics"?"💻":c==="Fashion"?"👕":c==="Home"?"🏠":"🛒"} ${c}</button>`).join("");
function filtered(){return products.filter(p=>(active==="All"||p.cat===active)&&p.name.toLowerCase().includes(query.toLowerCase()))}
function renderProducts(){let arr=filtered(),s=document.getElementById("sort").value;if(s==="low")arr.sort((a,b)=>a.price-b.price);if(s==="high")arr.sort((a,b)=>b.price-a.price);if(s==="rating")arr.sort((a,b)=>b.rating-a.rating);document.getElementById("products").innerHTML=arr.length?arr.map(p=>`<article class="card"><div class="pic">${p.emoji}</div><h3>${p.name}</h3><div class="rating">★ ${p.rating} · ${p.cat}</div><div class="price">₹${p.price.toLocaleString("en-IN")} <span class="old">₹${p.old.toLocaleString("en-IN")}</span></div><div class="discount">${Math.round((1-p.price/p.old)*100)}% off</div><button onclick="addToCart(${p.id})">Add to Cart</button></article>`).join(""):`<div class="empty" style="grid-column:1/-1">No products found.</div>`}
function setCategory(c){active=c;document.getElementById("sectionTitle").textContent=c==="All"?"Trending Products":c+" Products";renderProducts();scrollToProducts()}
function searchProducts(){query=document.getElementById("search").value.trim();active="All";renderProducts();document.getElementById("sectionTitle").textContent=query?`Results for "${query}"`:"Trending Products";scrollToProducts()}
document.getElementById("search").addEventListener("keydown",e=>{if(e.key==="Enter")searchProducts()});
function addToCart(id){let x=cart.find(i=>i.id===id);x?x.qty++:cart.push({id,qty:1});save();toast("Added to cart 🛒")}
function changeQty(id,d){let x=cart.find(i=>i.id===id);if(!x)return;x.qty+=d;if(x.qty<=0)cart=cart.filter(i=>i.id!==id);save()}
function save(){localStorage.setItem("shopkart-cart",JSON.stringify(cart));renderCart();document.getElementById("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0)}
function renderCart(){let el=document.getElementById("cartItems");if(!cart.length){el.innerHTML='<div class="empty">Your cart is empty. Add something you love!</div>';document.getElementById("total").textContent="₹0";return}let total=0;el.innerHTML=cart.map(i=>{let p=products.find(x=>x.id===i.id);total+=p.price*i.qty;return `<div class="cartItem"><div class="cartPic">${p.emoji}</div><div class="cartInfo"><b>${p.name}</b><div>₹${p.price.toLocaleString("en-IN")}</div></div><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button> ${i.qty} <button onclick="changeQty(${p.id},1)">+</button></div></div>`}).join("");document.getElementById("total").textContent="₹"+total.toLocaleString("en-IN")}
function scrollToCart(){document.getElementById("cart").scrollIntoView({behavior:"smooth"})}function scrollToProducts(){document.getElementById("products").scrollIntoView({behavior:"smooth",block:"start"})}
function checkout(){if(!cart.length)return toast("Your cart is empty");document.getElementById("modalTitle").textContent="Checkout";document.getElementById("modalBody").innerHTML="<p>🎉 Demo checkout ready!</p><p>In a production app, this is where address, payment and order confirmation would appear.</p><button class='checkout' onclick='closeModal();toast("Order placed successfully 🎉")'>Place Demo Order</button>";document.getElementById("modal").classList.remove("hidden")}
function openAccount(){document.getElementById("modalTitle").textContent="Welcome to ShopKart";document.getElementById("modalBody").innerHTML="<p>Sign in to see your orders, saved addresses and wishlist.</p><input placeholder='Email or mobile number' style='width:100%;padding:12px;margin:10px 0;border:1px solid #ddd'><button class='checkout' onclick='closeModal();toast("Demo login successful")'>Continue</button>";document.getElementById("modal").classList.remove("hidden")}
function closeModal(){document.getElementById("modal").classList.add("hidden")}function toast(msg){let t=document.createElement("div");t.textContent=msg;t.style="position:fixed;bottom:25px;left:50%;transform:translateX(-50%);background:#172337;color:white;padding:12px 20px;border-radius:5px;z-index:30";document.body.appendChild(t);setTimeout(()=>t.remove(),1800)}
renderProducts();save();