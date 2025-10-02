// get user profile
// update user

const userModel = require("../models/userModel")

// model.find() => Get all documents in a collection
// model.find({age: gte: 18}) => Get all documents that match a query in a collection
// model.findById(787878787878787878787878) => Return a the document with the specified id
// model.findOne({query}) => Return a single document
// findByIdAndUpdate(9292299292, {})
// findByIdAndDelete(74747474747)

// MIDDLEWARE

const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find()
        if (!users) {
            return res.status(404).json({
                success: false,
                message: "Unable to fetch users"
            })
        }
        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            users
        })
    } catch (error) {
        console.log(error)
    }
}

const getUserById = async (req, res) => {
    const { id } = req.params
    try {
        // const user = await userModel.findById(id).select("+password -gender") // cast error
        const user = await userModel.findById(id) // cast error
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Unable to fetch user"
            })
        }
        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            user
        })
    } catch (error) {
        console.log(error)
    }
}

const getUserByQuery = async (req, res) => {
    const { email } = req.body
    try {
        const user = await userModel.findOne({ email, isVerified: true })
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Unable to fetch user"
            })
        }
        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            user
        })
    } catch (error) {
        console.log(error)
    }
}

const updateUser = async (req, res) => {
    const { id } = req.params
    try {
        const user = await userModel.findByIdAndUpdate(id, req.body)
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Unable to fetch user"
            })
        }
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            user
        })
    } catch (error) {
        console.log(error)
    }
}

const deleteUser = async (req, res) => {
    const { id } = req.params
    try {
        await userModel.findByIdAndDelete(id)
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        })
    } catch (error) {
        console.log(error)
    }
}


module.exports = {
    getAllUsers,
    getUserById,
    getUserByQuery,
    updateUser,
    deleteUser
}