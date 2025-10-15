const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")
const generateString = require("../utils/randomStrings")
const sendWelcomeEmail = require("../mailtemplates/welcomeEmail")


// create
// find
// findById
// findOne
// findByIdAndUpdate
// findByIdAndDelete

// cors

const signup = async (req, res) => {
    const { password, name, email } = req.body
    try {
        // hash the password
        const salt = await bcrypt.genSalt(10)
        const hasedPassword = await bcrypt.hash(password, salt)
        // generate token
        const verificationToken = generateString(8)
        // generat exptime
        const verificationExp = Date.now() + 1000 * 60 * 20
        const user = await userModel.create({ ...req.body, password: hasedPassword, verificationToken, verificationExp })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Signup unsuccessful"
            })
        }

        // send verification email

        // send welcome email
        sendWelcomeEmail(name, user.email)

        res.status(201).json({
            success: true,
            message: "Signup successful",
            user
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