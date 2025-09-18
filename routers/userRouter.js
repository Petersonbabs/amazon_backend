const express = require("express")
const userRouter = express.Router()

userRouter.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "All users.."
    })
})

userRouter.get("/:id", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Single user.."
    })
})

module.exports = userRouter