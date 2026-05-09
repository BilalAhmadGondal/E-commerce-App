
const Product = require("../../models/Product");
const mongoose = require("mongoose");


const getFilteredProducts = async(req,res)=>{


   try {
        const { filters = {}, sort = null } = req.body || {};
        const query = {};

        if (filters?.category?.length) {
          query.category = { $in: filters.category };
        }

        if (filters?.brand?.length) {
          query.brand = { $in: filters.brand };
        }

        let sortConfig = {};
        switch (sort) {
          case "price-lowtohigh":
            sortConfig = { price: 1 };
            break;
          case "price-hightolow":
            sortConfig = { price: -1 };
            break;
          case "title-atoz":
            sortConfig = { title: 1 };
            break;
          case "title-ztoa":
            sortConfig = { title: -1 };
            break;
          default:
            sortConfig = { createdAt: -1 };
            break;
        }

        const products = await Product.find(query).sort(sortConfig);

     
         



        
        res.status(200).json({

            success: true,
            message: "Products fetched successfully",
            data: products

        })



   } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
         message: "Some error occurred "


      })


   }








}


 const getProductDetails = async(req, res)=>{

   try {
    const {id}=  req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product id",
      });
    }

    const productDetails = await Product.findById(id);

    if(!productDetails){
      return res.status(404).json({
        success: false,
        message: "Product not found"
      })
    }


    res.status(200).json({
      success: true,
      message: "Product Details fetched successfully",
      data: productDetails
    })
   } catch (error) {
      console.log(error);
      res.status(500).json({

        success: false,
        message: "Some error occurred while fetching product details"
      })
   }







}

module.exports = {getFilteredProducts, getProductDetails}
