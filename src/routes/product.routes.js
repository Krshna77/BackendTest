const { CreateProductController, getAllproductController } = require( "../controllers/product.controller");
const { authorizeRoles, verifyJWT } = require("../middlewares/Auth.middleware");

const express = require("express")


const router = express.Router();

router.get("/", getAllproductController);

router.post(
    "/create",
    verifyJWT,
    authorizeRoles("seller"),
    CreateProductController,
);

module.exports = router