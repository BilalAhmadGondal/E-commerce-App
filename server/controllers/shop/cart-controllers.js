const Cart = require('../../models/Cart');
const Product = require("../../models/Product");



const addToCart = async(req,res)=>{


    try {

         const {userId, productId, quantity} = req.body;

         if(!userId || !productId || quantity <= 0){

            return res.status(400).json({
                success: false,
                message: "Invalid input data"
            })
         }

      const product = await Product.findById(productId);
      if(!product){

        return res.status(404).json({

            success: false,
            message: "Product not found"
        })
      }

      let cart = await Cart.findOne({userId});

      if(!cart){
        cart = new Cart({
            userId, 
            items: []
        })
      }

      const CurrentProductIndex = cart.items.findIndex(item => item.productId.toString() === productId);

      if(CurrentProductIndex === -1){

        cart.items.push({productId, quantity});
      }

      else{

        cart.items[CurrentProductIndex].quantity += quantity;

      }

      await cart.save();

      res.status(200).json({
        success: true,
        message: "Item added to cart successfully",
        data: cart
      })



        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Failed to add item to cart"
        })
    }
}

const fetchCartItems = async(req,res)=>{


    try {

          const {userId} = req.params;
          if(!userId){

            res.status(400).json({
                success: false,
                message: "User id is manadatory"
            })
          }
        
          const cart = await Cart.findOne({userId}).populate({// this query actually fetches the actual product details 

            path: 'items.productId',
            select: 'image title price salePrice'  
            
          })


          if(!cart){
            return res.status(404).json({
                success: false,
                message: "Cart not found for the user"
            })
          }

          const validCartItems = cart.items.filter(productItem => productItem.productId );
          if(validCartItems.length < cart.items.length){

            cart.items = validCartItems;
            await cart.save();
          }
        
        const populateCartitems = validCartItems.map(item => ({

            productId: item.productId._id,
            image: item.productId.image,
            title: item.productId.title,
            price: item.productId.price,
            salePrice: item.productId.salePrice,
            quantity: item.quantity
  

        }))

        res.status(200).json({
            success: true,
            message: "Cart items fetched successfully",
            data: {
                ...cart._doc, 
                items: populateCartitems
            }
        })

    
      
    



    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Failed to add item to cart"
        })
    }
}

const UpdateCartItems = async(req,res)=>{


    try {

      const {userId, productId, quantity} = req.body;
         
      if(!userId || !productId || quantity < 0){
        return res.status(400).json({
            success: false,
            message: "Invalid input data"
        })
      }

      const cart = await Cart.findOne({userId});
      
      
          if(!cart){
            return res.status(404).json({
                success: false,
                message: "Cart not found for the user"
            })
          }

          const findCurrentProductIndex = cart.items.findIndex(item=> item.productId.toString() === productId)

          if(findCurrentProductIndex === -1){

            return res.status(404).json({
                success: false,
                message: 'Cart item is not present here!'
            })
          }



       cart.items[findCurrentProductIndex].quantity = quantity;

       await cart.save();

       await Cart.populate({

        path: 'items.productId',
        select: 'image title price salePrice'
       })


       const populateCartitems = cart.items.map(item => ({

            productId: item.productId ? item.productId._id: null,
            image: item.productId  ? item.productId.image : null,
            title: item.productId  ? item.productId.title : null,
            price: item.productId  ? item.productId.price : null,
            salePrice: item.productId  ? item.productId.salePrice: null,
            quantity:  item.quantity  
  

        }))

          res.status(200).json({
            success: true,
            message: "Cart items updated successfully",
            data: {
                ...cart._doc, 
                items: populateCartitems
            }
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Failed to add item to cart"
        })
    }
}

const DeleteCartItems = async(req,res)=>{


    try {

         const {userId, productId} = req.params;

     if(!userId || !productId) {

        return res.status(400).json({
            success: false,
            message: 'Invalid data provided'
        })


     }
        
     const cart = await Cart.findOne({userId}).populate({

        
        path: 'items.productId',
        select: 'image title price salePrice'
     })

         if(!cart){
            return res.status(404).json({
                success: false,
                message: "Cart not found for the user"
            })
          }

        const itemExists = cart.items.some(
            (item) => item.productId && item.productId._id.toString() === productId
        );

        if(!itemExists){
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            })
        }

        cart.items = cart.items.filter(
            (item) => item.productId && item.productId._id.toString() !== productId
        )

        await cart.save();


         await cart.populate({

        
        path: 'items.productId',
        select: 'image title price salePrice'
     })



  

       const populateCartitems = cart.items.map(item => ({

            productId: item.productId ? item.productId._id: null,
            image: item.productId  ? item.productId.image : null,
            title: item.productId  ? item.productId.title : null,
            price: item.productId  ? item.productId.price : null,
            salePrice: item.productId  ? item.productId.salePrice: null,
            quantity:  item.quantity  
  

        }))

          res.status(200).json({
            success: true,
            message: "Cart items deleted successfully",
            data: {
                ...cart._doc, 
                items: populateCartitems
            }
        })




        
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Failed to add item to cart"
        })
    }
}

module.exports = {addToCart, fetchCartItems, UpdateCartItems, DeleteCartItems};

