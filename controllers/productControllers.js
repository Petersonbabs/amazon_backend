const productModel = require("../models/productModel");

const addproduct = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No image found",
        });
    }
    console.log(req.file)
    try {
        const seller = req.user._id;
        const product = await productModel.create({
            ...req.body,
            image: req.file.path,
            seller,
        });

        if (!product) {
            return res.status(400).json({
                success: false,
                message: "product can not be find",
            });
        }

        res.status(201).json({
            success: true,
            message: "product added succefuly",
            product,
        });
    } catch (error) {
        console.log(error);
    }
};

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
    addproduct,
    getSingleProduct
}