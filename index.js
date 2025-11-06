const express = require("express")
const cors = require("cors")
const app = express()
require("./config/connectToDb")
require("./config/nodemailer")


const dotenv = require("dotenv")
dotenv.config()



const productRouter = require("./routers/productRouter")
const cartRouter = require("./routers/cartRouter")
const userRouter = require("./routers/userRouter")
const sendWelcomeEmail = require("./mailtemplates/welcomeEmail")
const authRouter = require("./routers/authRouter")
const errorHandler = require("./middlewares/errorHandler")
// sendWelcomeEmail("Darely", "peter.babs.dev@gmail.com")

const PORT = process.env.PORT
// connectToDb()
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

// BACKEND
// 1. MIDDLEWARE-CHAIN
// 2. CLOUDINARY + MULTER

app.use(express.json()) // allow json data

app.use(cors())

// MVC R => Model, View, Controller, Router

app.get("/", (req, res) => {
    res.send("Welcome to Node class Api")
})


app.use("/api/products", productRouter)
app.use("/api/users", userRouter)
app.use("/api/auth", authRouter)
app.use("/api/cart", cartRouter)

app.use("/{*any}", errorHandler)

app.all("/{*any}", (req, res) => {
    res.status(404).json({
        success: false,
        message: `${req.method} ${req.originalUrl} is not an endpoint on this server`
    })
})

// WEB SOCKET => Chat app, gaming app, 
// START A PROJECT => 
    // 1. Generate a book with Ai
    // 2. List it for sale
    // 3. Purchase the book



// 1. find something unique about the error: code


// 1. 404 endpoint
// 2. duplicate error: email already exist
// 3. Validation Error: email is required
// 4. CastError : id is invalid