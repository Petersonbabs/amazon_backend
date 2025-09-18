const express = require("express")
const authRouter = express.Router()

authRouter.post("/signup", (req, res) => {
    const { name } = req.body
    res.status(201).json({
        success: true,
        messgae: `Welcome onboard ${name}.`
    })
})

module.exports = authRouter