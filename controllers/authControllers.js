const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")
const generateString = require("../utils/randomStrings")
const sendWelcomeEmail = require("../mailtemplates/welcomeEmail")
const sendVerificationEmail = require("../mailtemplates/sendVerificationEmail")
const jwt = require("jsonwebtoken")
const blacklistedTokenModel = require("../models/blackListedToken")


const signup = async (req, res, next) => {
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
        // console.log(error)
        next(error)
    }
}

const login = async (req, res) => {
    const { email, password } = req.body
    try {
        // find the user witht the email
        const user = await userModel.findOne({ email }).select("+password")
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Email or password is incorrect"
            })
        }

        // check if password is correct
        const isCorrectPassword = await bcrypt.compare(password, user.password)
        if (!isCorrectPassword) {
            return res.status(404).json({
                success: false,
                message: "Email or password is incorrect"
            })
        }
        // generate access token
        const token = jwt.sign({ email, id: user._id }, process.env.jwt_secret, {
            expiresIn: process.env.jwt_exp
        })

        res.status(200).json({
            success: true,
            token
        })
    } catch (error) {
        console.log(error)
    }
}

const logout = async (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    try {
        await blacklistedTokenModel.create({ token })
        res.status(200).json({
            success: true,
            message: "logout successfully!"
        })
    } catch (error) {
        console.log(error)

    }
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
    logout,
    verificationUser
}