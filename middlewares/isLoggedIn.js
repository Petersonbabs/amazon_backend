const isLoggedIn = async (req, res, next) => {
    const isAuth = true
    if (!isAuth) {
        return res.status(403).json({ success: false, message: "Kindly login" })
    }
    req.user = { name: "jame", email: "jej@dev.com", role: "admin" }
    // req.added = "lololopop"
    next()
}

module.exports = isLoggedIn