const userModel = require("../models/userModel")

// create
// find
// findById
// findOne
// findByIdAndUpdate
// findByIdAndDelete

const signup = async (req, res) => {
    try {
        const user = await userModel.create(req.body)
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Signup unsuccessful"
            })
        }

        res.status(201).json({
            success: true,
            message: "Signup successful"
        })

    } catch (error) {
        console.log(error)
    }
}

const login = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Login successful"
    })
}

module.exports = {
    signup,
    login
}