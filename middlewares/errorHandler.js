// duplicate error
const handleDupError = (err) => {
    const dupKey = Object.keys(err.keyValue)[0]
    const dupValue = Object.values(err.keyValue)[0]
    return { statusCode: 400, message: `${dupKey} of ${dupValue} already exists.` }
}

const handleValError = (err) => {
    return {}
}


const errorHandler = (err, req, res, next) => {
    console.log(err.name)
    if (err.code === 11000) {
        const error = handleDupError(err)
        res.status(error.statusCode).json({
            success: false,
            message: error.message
        })
    } else if (err.name === "ValidationError") {
        const error = handleValError()
        res.status(400).json({
            success: false,
            message: "It's a validation error"
        })
    } else {
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            path: err.path,
            error: err.message
        })
    }

}

module.exports = errorHandler