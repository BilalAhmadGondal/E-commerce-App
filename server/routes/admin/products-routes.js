const express = require("express");

const {handleImageUpload,  addProduct, UpdateProduct, fetchProduct, deleteProduct} = require("../../controllers/admin/products-controller");


const router = express.Router();

const {upload} = require("../../helpers/cloudinary");





router.post("/upload-image", upload.single('my_file'), handleImageUpload);

router.post("/add", addProduct);
router.put("/update/:id", UpdateProduct);
router.get("/get" , fetchProduct);
router.delete("/delete/:id", deleteProduct);

 













module.exports = router;
