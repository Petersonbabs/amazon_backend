const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    name: {
        type: String,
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
    }

})

const userModel = mongoose.model("users", userSchema)
module.exports = userModel