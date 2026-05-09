



const express = require("express");

const {getFilteredProducts, getProductDetails } = require("../../controllers/shop/shop-controllers");


const router = express.Router();


router.post("/get", getFilteredProducts);
router.get("/get/:id", getProductDetails);

 

 






module.exports = router;
