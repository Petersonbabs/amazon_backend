const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")
const generateString = require("../utils/randomStrings")
const sendWelcomeEmail = require("../mailtemplates/welcomeEmail")
const sendVerificationEmail = require("../mailtemplates/sendVerificationEmail")


// create
// find
// findById
// findOne
// findByIdAndUpdate
// findByIdAndDelete

// cors

// SEP-16
// 1. created a sendVerificationEmail Template & used it in signup controller
// 2. created the verifyUser controller
// 3. used the verifyUser controller in /auth/verify/:token route

// FRONTEND
// 1. create a verifyAccount component
// 2. retrieved the token from the route
// 3. sent it to /auth/verify/{token}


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
        sendVerificationEmail(name, email, verificationToken)

        // send welcome email
        // sendWelcomeEmail(name, user.email)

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

const verificationUser = async (req, res) => {
    console.log(req.params)
    const { token } = req.params
    try {
        // find the user with the token
        const user = await userModel.findOne({ verificationToken: token })
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Token is invalid or has been verified"
            })
        }

        // check if it hasn't expired
        if (Date.now() > user.verificationExp) {
            return res.status(400).json({
                success: false,
                message: "Token has expired"
            })
        }

        // await userModel.findByIdAndUpdate(user._id, {verificationExp: null, verificationToken: null, isVerified: true})

        user.verificationToken = null
        user.verificationExp = null
        user.isVerified = true
        await user.save()

        res.status(200).json({
            success: true,
            message: "Account verified succesfully!"
        })
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    signup,
    login,
    verificationUser
}