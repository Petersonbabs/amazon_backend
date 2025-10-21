

const getAllProducts = (req, res) => {
    res.status(200).json({
        success: true,
        message: "All products fetched!"
    })
}

const getSingleProduct = (req, res) => {
    console.log(req.user)
    res.status(200).json({
        success: true,
        message: "Single product fetched!"
    })
}

module.exports = {
    getAllProducts,
    getSingleProduct
}