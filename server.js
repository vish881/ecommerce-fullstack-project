const express = require("express")
const cors = require("cors")

const app = express()

// middleware
app.use(cors())
app.use(express.json())

// temporary storage
let users = []
let carts = []
let orders = []


// HOME
app.get("/", (req,res)=>{
res.send("Backend running successfully 🚀")
})


// REGISTER
app.post("/register",(req,res)=>{

let {name,email,password} = req.body

if(!name || !email || !password){
return res.send("All fields required")
}

let existingUser = users.find(u => u.email === email)

if(existingUser){
return res.send("User already exists")
}

users.push({name,email,password})

res.send("User registered successfully")

})


// LOGIN
app.post("/login",(req,res)=>{

let {email,password} = req.body

let user = users.find(
u => u.email === email && u.password === password
)

if(user){
res.send("Login successful")
}else{
res.send("Invalid email or password")
}

})


// ADD TO CART
app.post("/cart",(req,res)=>{

let cartItem = req.body

carts.push(cartItem)

res.send("Item added to cart")

})


// GET CART
app.get("/cart",(req,res)=>{
res.json(carts)
})


// PLACE ORDER
app.post("/order",(req,res)=>{

let order = req.body

orders.push(order)

carts = [] // clear cart after order

res.send("Order placed successfully")

})


// GET ORDERS
app.get("/orders",(req,res)=>{
res.json(orders)
})


// START SERVER
const PORT = 3000

app.listen(PORT, ()=>{
console.log("Server running on port " + PORT)
})