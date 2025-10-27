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
// sendWelcomeEmail("Darely", "peter.babs.dev@gmail.com")

const PORT = process.env.PORT
// connectToDb()
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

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

// MONGOOSE
// MIDDLEWARE is a function that is invoked before the final request handler or the next middleware

// app.post("/products", (req, res) => {
//     // console.log(req.body)
//     // console.log(req.originalUrl)
//     // console.log(req.query)

//     res.status(201).json({
//         success: true,
//         message: `${req.body.name} has been added successfully!`
//     })
// })
// // products/{id}
// app.get("/products/:productId", (req, res) => {
//     // const { roductId } = req.params
//     // console.log(req.params);
//     // console.log(req.headers)

//     res.status(200).json({
//         success: true,
//         message: `Single product fetched!`
//     })
// })

// hICuUcZEPH9dTtVN
// mongodb+srv://peterbabsdev_db_user:hICuUcZEPH9dTtVN@cluster0.ymkstsa.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0


// body
// originalUrl
// query
// params
// headers

// MVC R => Model, View, Controller, Router

// baseUrl: http://localhost:4000/
// endpoint

// app.get('/route', requestHandler) requestHandler => request object, response object
// app.post("route", requestHandler)
// app.put("route", requestHandler)
// app.delete("route", requestHandler)
// app.patch("route", requestHandler)
