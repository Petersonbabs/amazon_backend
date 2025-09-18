const express = require("express")
const productRouter = express.Router()

productRouter.get("/", (req, res) => {
    res.send("Fetching all products...")
})

productRouter.post("/", (req, res) => {
    res.status(201).json({
        success: true,
        message: "Product added successfully."
    })
})

module.exports = productRouter