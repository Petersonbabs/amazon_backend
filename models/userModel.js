const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        unique: true,
        required: true
    },
    email: {

        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minLength: 6, // minimum characters
        select: false
    },
    gender: {
        type: String,
        enum: ["male", "female"] // set of options
    },
    age: {
        type: Number
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isSubscribed: {
        type: Boolean,
        default: false
    },
    plan: {
        type: String,
        enum: ["free", "basic", "pro", "pro-plus"],
        default: "free"
    },
    verificationToken: {
        type: String,
        default: null
    },
    verificationExp: {
        type: Date, // 10-9-2025-09-53
        default: null
    }

})


// create the following middlewares
// isSubscribed => verify if a user is an active subscriber
// isBasicPlan
// isProPlan
// isProPlusPlan

const userModel = mongoose.model("users", userSchema)
module.exports = userModel

// 123456
