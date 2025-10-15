const mongoose = require("mongoose")
const dotenv = require("dotenv")
dotenv.config()

const mongodbUri = process.env.MONGO_URI
const connectToDb = async () => {
    try {
        const connected = await mongoose.connect(mongodbUri)
        if (connected) {
            console.log("DATABASE CONNECTED")
        }
    } catch (error) {
        console.log(error)
    }
}

connectToDb()

module.exports = connectToDb