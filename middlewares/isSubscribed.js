const isSubscribed = (req, res, next) => {
    // console.log(req.user)
    if (!req.user.isSubscribed) {
        return res.status(403).json({
            success: false,
            mesasge: "You need an active subscription to perform this action."
        })
    }

    next()
}

module.exports = isSubscribed