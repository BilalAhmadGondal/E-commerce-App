
const mongoose = require('mongoose');



const connecttoDB = async()=>{

    try{

        await mongoose.connect(process.env.MongoDB_URL );

        console.log('MongoDB is connencted successfully');
        


    }catch(err){
   console.error('MongoDB connection failed. Check MongoDB service and MongoDB_URL in .env');
   console.error('Current MongoDB_URL:', process.env.MongoDB_URL);
   console.error(err);
   process.exit(1);


    }


}

module.exports = connecttoDB;
