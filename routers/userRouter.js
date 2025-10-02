const express = require("express")
const { getAllUsers, getUserById, getUserByQuery, updateUser, deleteUser } = require("../controllers/userControllers")
const isLoggedIn = require("../middlewares/isLoggedIn")
const isAdmin = require("../middlewares/isAdmin")
const userRouter = express.Router()

userRouter.get("/", getAllUsers)

userRouter.get("/single", isLoggedIn, getUserByQuery)
userRouter.get("/:id", getUserById)
userRouter.put("/:id", updateUser)
userRouter.delete("/:id", isLoggedIn, isAdmin, deleteUser)


module.exports = userRouter