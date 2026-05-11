
const mongoose = require('mongoose');



const connecttoDB = async()=>{

    try{

        await mongoose.connect(process.env.MongoDB_URL );

        console.log('MongoDB is connected successfully');
        


    }catch(err){
   console.error('MongoDB connection failed. Check MongoDB service and MongoDB_URL in .env');
   console.error('Current MongoDB_URL:', process.env.MongoDB_URL);
   console.error(err);
   throw err;


    }


}

module.exports = connecttoDB;
