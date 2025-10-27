const express = require("express")
const { AddToCart, getMyCartItems } = require("../controllers/cartCOntroller")
const isLoggedIn = require("../middlewares/isLoggedIn")

const cartRouter = express.Router()
cartRouter.post("/", isLoggedIn, AddToCart)
cartRouter.get("/", isLoggedIn, getMyCartItems)

module.exports = cartRouter