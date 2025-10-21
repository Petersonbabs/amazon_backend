const express = require("express")
const { signup, login, verificationUser, logout } = require("../controllers/authControllers")
const isLoggedIn = require("../middlewares/isLoggedIn")
const authRouter = express.Router()

authRouter.post("/signup", signup)
authRouter.post("/login", login)
authRouter.post("/logout", isLoggedIn, logout)
authRouter.post("/verify/:token", verificationUser)

module.exports = authRouter