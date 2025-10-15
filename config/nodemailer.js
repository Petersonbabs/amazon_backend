const nodemailer = require("nodemailer")
const dotenv = require("dotenv")
dotenv.config()


const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.APP_USER,
        pass: process.env.APP_PASS
    }
})

transporter.verify((err, success) => {
    if (success) {
        console.log("Nodemailer is ready to send emails")
    } else {
        {
            console.log(err)
        }
    }
})


module.exports = transporter