const mongoose = require('mongoose');

const CartSchema = new mongoose.Schema({


    userId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true
    },
    items: [
       {
          productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            require: true
          },
          quantity:{
            type: Number,
            require: true,
            min: 1
          }


       }

    ]
}, {timestamps: true});

module.exports = mongoose.model('Cart', CartSchema);

