const express = require("express")
const { signup, login, verificationUser } = require("../controllers/authControllers")
const authRouter = express.Router()

authRouter.post("/signup", signup)
authRouter.post("/login", login)
authRouter.post("/verify/:token", verificationUser)

module.exports = authRouter