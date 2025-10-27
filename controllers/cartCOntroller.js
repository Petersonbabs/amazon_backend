const cartModel = require("../models/cartModel")

const AddToCart = async (req, res) => {
    const user = req.user._id
    try {
        const cartItem = await cartModel.create({ user, ...req.body })
        res.status(201).json({
            message: "Item added to cart successfully",
            data: cartItem
        })
    } catch (error) {
        console.log(error)
    }
}

const getMyCartItems = async (req, res) => {
    const user = req.user._id
    try {
        const cartItems = await cartModel.find({ user })
        res.status(200).json({
            message: "Cart items fetched successfully",
            data: cartItems
        })
    } catch (error) {
        console.log(error)
    }
}

module.exports = { AddToCart, getMyCartItems }