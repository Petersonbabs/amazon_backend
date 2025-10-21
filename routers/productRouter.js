const express = require("express")
const { getAllProducts, getSingleProduct } = require("../controllers/productControllers")
const isLoggedIn = require("../middlewares/isLoggedIn")
const isSubscribed = require("../middlewares/isSubscribed")
const productRouter = express.Router()

productRouter.get("/", getAllProducts)
productRouter.get("/:id", isLoggedIn, isSubscribed, getSingleProduct)

module.exports = productRouter