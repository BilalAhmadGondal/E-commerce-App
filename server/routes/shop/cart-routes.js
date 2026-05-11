const express = require('express');


const {addToCart, fetchCartItems, UpdateCartItems, DeleteCartItems} = require('../../controllers/shop/cart-controllers');

const router = express.Router();


router.post('/add' , addToCart);
router.get('/get/:userId', fetchCartItems);
router.put('/update', UpdateCartItems);
router.delete('/:userId/:productId', DeleteCartItems);


module.exports = router;