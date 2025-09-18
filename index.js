const express = require("express")
const app = express()

// routes
const productRouter = require("./routers/productRouter")
const userRouter = require("./routers/userRouter")
const authRouter = require("./routers/authRouter")


app.listen(4000, () => {
    console.log('Server running on port 4000')
})

app.use(express.json()) // allow json data

app.get("/", (req, res) => {
    res.send("Welcome to Node class Api")
})

app.use("/api/products", productRouter)
app.use("/api/users", userRouter)
app.use("/api/auth", authRouter)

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
