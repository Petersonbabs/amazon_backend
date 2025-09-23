const express = require("express")
const { getAllProducts, getSingleProduct } = require("../controllers/productControllers")
const productRouter = express.Router()

productRouter.get("/", getAllProducts)
productRouter.get("/:id", getSingleProduct)

module.exports = productRouter