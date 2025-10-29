const cartModel = require("../models/cartModel")

const AddToCart = async (req, res) => {
    const user = req.user._id
    const { quantity, productPrice } = req.body;
    try {
        const cartItem = await cartModel.create({ user, ...req.body, amount: quantity * productPrice })
        res.status(201).json({
            message: "Item added to cart successfully",
            data: cartItem
        })
    } catch (error) {
        console.log(error)
    }
}
// 300 * 1 = 300, 2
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

const incrementCartItemQuantity = async (req, res) => {
    // collect the item id from req.params
    const itemId = req.params.id;
    try {
        // find the item in the cartModel using the id
        const cartItem = await cartModel.findById(itemId);
        if (!cartItem) {
            return res.status(404).json({ message: "Item not found in cart" });
        }
        // increment the quantity of the item by 1
        cartItem.quantity += 1;
        cartItem.amount = cartItem.quantity * cartItem.productPrice;
        // save the updated item back to the database
        await cartItem.save();
        // return the updated item in the response
        res.status(200).json({
            message: "Cart item quantity incremented successfully",
            data: cartItem
        });

    } catch (error) {
        console.log(error)
    }
}


module.exports = { AddToCart, getMyCartItems, incrementCartItemQuantity }