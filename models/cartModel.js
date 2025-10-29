const mongoose = require("mongoose")


const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    name: {
        type: String,
        required: true
    },
    quantity: {
        type: Number
    },
    productPrice: {
        type: Number
    },
    amount: {
        type: Number
    },
    image: {
        type: String
    }
})

// -------   Nike Shoe
// |     |   fashion                                 ${cart.amount}
// -------    {cart.quantity} * {cart.productPrice}
// 


const cartModel = mongoose.model("cart", cartSchema)
module.exports = cartModel