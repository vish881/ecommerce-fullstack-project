// CART SYSTEM
let cart = JSON.parse(localStorage.getItem("cart")) || []
let cartCount = cart.length

let cartDisplay = document.getElementById("cart-count")
cartDisplay.innerText = cartCount

let buttons = document.querySelectorAll(".product button")

buttons.forEach(function(btn){

btn.addEventListener("click", function(e){

e.stopPropagation()

let productName = btn.parentElement.querySelector("h3").innerText
let productPrice = btn.parentElement.querySelector("p").innerText

// FRONTEND CART
cart.push({
name: productName,
price: productPrice
})

localStorage.setItem("cart", JSON.stringify(cart))

cartCount++
cartDisplay.innerText = cartCount


// BACKEND CONNECTION
fetch("http://localhost:3000/cart",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({
name: productName,
price: productPrice
})
})
.then(res => res.text())
.then(data => console.log("Backend:", data))
.catch(err => console.log(err))


btn.innerText = "Added ✓"

setTimeout(function(){
btn.innerText = "Add to Cart"
},1000)

})

})



// SMOOTH SCROLL
let shopBtn = document.getElementById("shopBtn")

shopBtn.addEventListener("click", function(){

document.querySelector(".products").scrollIntoView({
behavior:"smooth"
})

})



// SEARCH PRODUCT
let search = document.getElementById("search")

search.addEventListener("keyup", function(){

let value = search.value.toLowerCase()

let products = document.querySelectorAll(".product")

products.forEach(function(product){

let name = product.querySelector("h3").innerText.toLowerCase()

if(name.includes(value)){
product.style.display="block"
}else{
product.style.display="none"
}

})

})



// PRODUCT FILTER
function filterProducts(category){

let products = document.querySelectorAll(".product")

products.forEach(function(product){

let name = product.querySelector("h3").innerText.toLowerCase()

if(category === "all"){
product.style.display="block"
}
else if(name.includes(category)){
product.style.display="block"
}
else{
product.style.display="none"
}

})

}



// DARK MODE
let darkBtn = document.getElementById("darkMode")

darkBtn.addEventListener("click", function(){

document.body.classList.toggle("dark")

})



// PRODUCT CLICK
let products = document.querySelectorAll(".product")

products.forEach(function(product){

product.addEventListener("click", function(e){

if(e.target.tagName !== "BUTTON"){

let name = product.querySelector("h3").innerText
let price = product.querySelector("p").innerText

alert(name + " | Price: " + price)

}

})

})



// LOAD CART FROM BACKEND (OPTIONAL)
function loadBackendCart(){

fetch("http://localhost:3000/cart")
.then(res => res.json())
.then(data => {

console.log("Backend Cart:", data)

})

}

loadBackendCart()