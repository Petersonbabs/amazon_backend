const transporter = require("../config/nodemailer")

const sendWelcomeEmail = (name, email) => {
    transporter.sendMail({
        to: email,
        from: "Temu LTD",
        subject: `Welcome ${name}`,
        html: `<div style=" padding: 1rem;">
        <h2>Hello, ${name}</h2>

        <p>Welcome to Temu app. A place of authentic products. Start exploring our exclusinve Deals</p>

        <a href="http://localhost:5173/products"
            style="background: black; width: fit-content; color: white; display: block; padding: .5rem 1rem; border-radius: 8px; border: none; text-decoration: none;">Start
            exploring</a>
    </div>`
        // text: "Welcome to temu app"
    }, (err, info) => {
        if (err) {
            console.log(err)
        } else {
            console.log(`Email sent to ${email}`)
            // consoole.log(info.accepted)
            // consoole.log(info.messageId)
        }
    })
}

module.exports = sendWelcomeEmail