const express = require("express")
const { getAllProducts, getSingleProduct, addproduct } = require("../controllers/productControllers")
const isLoggedIn = require("../middlewares/isLoggedIn")
const isSubscribed = require("../middlewares/isSubscribed")
const productImageUploader = require("../middlewares/productImageUploader")
const productRouter = express.Router()

productRouter.get("/", getAllProducts)
productRouter.post("/", isLoggedIn, (req, res, next)=>{
    productImageUploader.single("image")(req, res, (err)=>{
        if(err){
            console.log("Upload Error: ", err)
            return res.status(500).json({
                success: false,
                message: err.message || err || "Image upload failed"
            })
        }
        next()
    })
}, addproduct);
productRouter.get("/:id", isLoggedIn, isSubscribed, getSingleProduct)

module.exports = productRouter

