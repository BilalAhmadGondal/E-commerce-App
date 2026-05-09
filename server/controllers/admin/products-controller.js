const { ImageUploadUtil } = require("../../helpers/cloudinary");
const Product = require("../../models/Product");

const handleImageUpload = async(req, res)=>{

     try {

         const b64 = Buffer.from(req.file.buffer).toString('base64');
         const url = "data:" + req.file.mimetype +  ";base64," + b64;

         const result = await ImageUploadUtil(url);

           


        res.json({

          success: true,
          result
        })


      
     } catch (error) {
      console.log(error);
      res.json({
         success: false,
         message: "Image upload failed" 

      })
     }


}

// CRUD Operations for products 
//add a new product 

const addProduct = async(req, res)=>{

try {
   
  const {title, description, price , image, category, brand , salePrice, totalStock } = req.body;

 const newlyCreatedProduct = await Product.create({
title, description, price , image, category, brand , salePrice, totalStock

 })

 await newlyCreatedProduct.save();

 res.status(201).json({
   success: true,
   data: newlyCreatedProduct,
   message: "Product added successfully"

 })




} catch (error) {
     res.status(500).json({
      success: false,
      message: "Failed to add product "
     })
}



}


// update a product 


const UpdateProduct = async(req, res)=>{

try {
   

  const {id} = req.params;
    const {title, description, price , image, category, brand , salePrice, totalStock} = req.body;

   
  const findProduct = await Product.findById(id);

  if(!findProduct){
   return res.status(404).json({

      success: false,
      message: "Product not found"

   })
  }

  findProduct.title = title || findProduct.title;
   findProduct.description = description || findProduct.description;
  findProduct.price = price === '' ? 0 : price || findProduct.price;
  findProduct.image = image || findProduct.image;
  findProduct.category = category || findProduct.category;
  findProduct.brand = brand || findProduct.brand;
  findProduct.salePrice = salePrice === '' ? 0 : salePrice || findProduct.salePrice;
  findProduct.totalStock = totalStock || findProduct.totalStock;



   await findProduct.save();

   res.status(200).json({

       success: true,
       data: findProduct,
       message: "Product updated successfullly"

   })

} catch (error) {
     res.status(500).json({
      success: false,
      message: "Failed to update product "
     })
}



}



// fetch all products 



const fetchProduct = async(req, res)=>{

try {
   
  const listofProducts = await Product.find({});

  res.status(200).json({

   success: true, 
   data: listofProducts,
   message: "Products fetched successfully"
  })


} catch (error) {
     res.status(500).json({
      success: false,
      message: "Failed to fetch product "
     })
}



}


// delete a product 

const deleteProduct = async(req, res)=>{

try {
    
     const {id} = req.params;

     const deleteProduct = await Product.findByIdAndDelete(id); 
     
     if(!deleteProduct){

      return res.status(404).json({
         success: false,
         data: deleteProduct,
         message: "Product not found"
      })

     }

    res.status(200).json({
         success: true,
         message: "Product deleted successfully"

    })


} catch (error) {
     res.status(500).json({
      success: false,
      message: "Failed to delete product "
     })
}



}
module.exports = { handleImageUpload, addProduct, UpdateProduct, fetchProduct, deleteProduct};
