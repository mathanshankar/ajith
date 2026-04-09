
// let products = JSON.parse(localStorage.getItem("products")) || []

// const registerForm = document.getElementById("registerForm")
// if(registerForm){
// registerForm.addEventListener("submit",e=>{
// e.preventDefault()
// let user={
// email:document.getElementById("email").value,
// password:document.getElementById("password").value
// }
// localStorage.setItem("user",JSON.stringify(user))
// alert("Registered Successfully")
// window.location="login.html"
// })
// }

// const loginForm=document.getElementById("loginForm")
// if(loginForm){
// loginForm.addEventListener("submit",e=>{
// e.preventDefault()
// let email=document.getElementById("email").value
// let pass=document.getElementById("password").value
// let user=JSON.parse(localStorage.getItem("user"))
// if(user && user.email===email && user.password===pass){
// alert("Login success")
// window.location="seller-dashboard.html"
// }else{
// alert("Invalid login")
// }
// })
// }

// const productForm=document.getElementById("productForm")
// if(productForm){
// productForm.addEventListener("submit",e=>{
// e.preventDefault()

// let p={
// name:document.getElementById("pname").value,
// image:document.getElementById("pimage").value,
// price:document.getElementById("pprice").value,
// desc:document.getElementById("pdesc").value
// }

// products.push(p)
// localStorage.setItem("products",JSON.stringify(products))

// alert("Product Added")
// window.location="seller-dashboard.html"
// })
// }

// function loadProducts(){
// let container=document.getElementById("products")
// if(!container) return

// container.innerHTML=""

// products.forEach((p,index)=>{
// container.innerHTML+=`
// <div class="card">

// <img src="${p.image}" class="product-img">

// <h3>${p.name}</h3>

// <p class="price">₹${p.price}</p>

// <p class="desc">${p.desc}</p>

// </div>
// `
// })
// }

// function loadSellerProducts(){
// let container=document.getElementById("sellerProducts")
// if(!container) return

// container.innerHTML=""

// products.forEach((p,index)=>{
// container.innerHTML+=`
// <div class="card">

// <img src="${p.image}" class="product-img">

// <h3>${p.name}</h3>

// <p class="price">₹${p.price}</p>

// <button onclick="deleteProduct(${index})" class="delete-btn">Delete</button>

// </div>
// `
// })
// }

// function deleteProduct(index){

// if(confirm("Are you sure you want to delete this product?")){

// products.splice(index,1)

// localStorage.setItem("products",JSON.stringify(products))

// alert("Product Deleted")

// location.reload()

// }

// }

// loadProducts()
// loadSellerProducts()
// // ===========================
// function searchProducts(){

// let input = document.getElementById("searchInput").value.toLowerCase()
// let cards = document.querySelectorAll(".card")

// cards.forEach(card=>{

// let text = card.innerText.toLowerCase()

// if(text.includes(input)){
// card.style.display="block"
// }else{
// card.style.display="none"
// }

// })

// }
let products = JSON.parse(localStorage.getItem("products")) || []

// ================= REGISTER =================

const registerForm = document.getElementById("registerForm")

if(registerForm){
registerForm.addEventListener("submit",e=>{
e.preventDefault()

let user={
email:document.getElementById("email").value,
password:document.getElementById("password").value
}

localStorage.setItem("user",JSON.stringify(user))

alert("Registered Successfully")

window.location="login.html"
})
}

// ================= LOGIN =================

const loginForm=document.getElementById("loginForm")

if(loginForm){
loginForm.addEventListener("submit",e=>{
e.preventDefault()

let email=document.getElementById("email").value
let pass=document.getElementById("password").value

let user=JSON.parse(localStorage.getItem("user"))

if(user && user.email===email && user.password===pass){

alert("Login success")

window.location="seller-dashboard.html"

}else{

alert("Invalid login")

}

})
}

// ================= ADD PRODUCT =================

const productForm=document.getElementById("productForm")

if(productForm){

productForm.addEventListener("submit",e=>{
e.preventDefault()

let priceValue=document.getElementById("pprice").value

let p={

name:document.getElementById("pname").value,

image:document.getElementById("pimage").value,

price:priceValue,

desc:document.getElementById("pdesc").value,

category:"general"

}

products.push(p)

localStorage.setItem("products",JSON.stringify(products))

alert("Product Added")

window.location="seller-dashboard.html"

})

}

// ================= LOAD PRODUCTS =================

function loadProducts(){

let container=document.getElementById("products")

if(!container) return

container.innerHTML=""

products.forEach((p,index)=>{

container.innerHTML+=`

<div class="card">

<img src="${p.image}" class="product-img">

<h3>${p.name}</h3>

<p class="price">₹${p.price} / day</p>

<p class="desc">${p.desc}</p>

</div>

`

})

}

// ================= SELLER PRODUCTS =================

function loadSellerProducts(){

let container=document.getElementById("sellerProducts")

if(!container) return

container.innerHTML=""

products.forEach((p,index)=>{

container.innerHTML+=`

<div class="card">

<img src="${p.image}" class="product-img">

<h3>${p.name}</h3>

<p class="price">₹${p.price} / day</p>

<button onclick="deleteProduct(${index})" class="delete-btn">Delete</button>

</div>

`

})

}

// ================= DELETE PRODUCT =================

function deleteProduct(index){

if(confirm("Are you sure you want to delete this product?")){

products.splice(index,1)

localStorage.setItem("products",JSON.stringify(products))

alert("Product Deleted")

location.reload()

}

}

// ================= SEARCH PRODUCTS =================

function searchProducts(){

let searchInput=document.getElementById("searchInput")

if(!searchInput) return

let input = searchInput.value.toLowerCase()

let cards = document.querySelectorAll(".card")

cards.forEach(card=>{

let text = card.innerText.toLowerCase()

if(text.includes(input)){

card.style.display="block"

}else{

card.style.display="none"

}

})

}

// ================= LOAD ON PAGE =================

loadProducts()

loadSellerProducts()