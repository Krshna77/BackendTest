const ProductModel = require("../models/product.model");
const AsyncHandler = require("../utils/AsyncHandler");
const ApiError = require("../utils/ApiError");

const CreateProductController = AsyncHandler(async (req, res) => {
    let { name, amount, currency, description, category, quantity } = req.body;

    if (!name || amount === undefined || amount === null || quantity === undefined || quantity === null)
        throw new ApiError("All fields are required", 400);

    let newProduct = await ProductModel.create({
        seller_id: req.user._id,
        name,
        price: {
            amount,
            currency,
        },
        description,
        category,
        quantity,
    });

    return res.status(200).json({
        success: true,
        message: "Product created",
        data: newProduct,
    });
})

const getAllproductController = AsyncHandler(async (req, res) => {
    console.log("return products from DB");
    let products = await ProductModel.find();

    // await cacheInstance.set("products", JSON.stringify(products));

    return res.status(200).json({
        success: true,
        message: "products fetched successfully",
        data: products,
    });
})

module.exports = {
    CreateProductController,
    getAllproductController
}