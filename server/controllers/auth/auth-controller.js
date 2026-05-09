
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');


const User = require('../../models/User');


// login

const loginUser = async(req, res)=>{

    
    try{
             
           const {email, password} = req.body;

           const checkUser = await User.findOne({email});
           if(!checkUser){
            return res.json({
            success: false,
            message: 'User does not exist Please register first'

            })
           }

         const checkPassword = await bcrypt.compare(password, checkUser.password);
         if(!checkPassword){

              return res.json({
                success: false,
                message: 'Invalid Password'

              })             


         }
       const token = jwt.sign({
        id: checkUser._id , 
        role : checkUser.role,
        email: checkUser.email,
        userName: checkUser.userName, 
       }, process.env.JWT_SECRET, {expiresIn: '60m'});



        res.cookie('token', token, {httpOnly: true , secure: false, sameSite: "lax"}).json({
            success: true,
            message: 'Login Successfully',
            user:{

                email: checkUser.email,
                id: checkUser._id,
                role: checkUser.role,
                userName: checkUser.userName, 


            }
        })
    }catch(err){

        
       console.log(err);
       res.status(500).json({

        success: false,
        message: 'Some error occurred'
       })

    }
}
// token = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5Y2NlYWY4ZWVmOTA0OTQ5MjZmOTE5YSIsInJvbGUiOiJ1c2VyIiwiZW1haWwiOiJiaWxhbGFobWFkZ29uZGFsMTIzQGdtYWlsLmNvbSIsImlhdCI6MTc3NTAzNzQ2NywiZXhwIjoxNzc1MDQxMDY3fQ.16x98QqtXuUFvIP4f3okVsu4r37IhSNAP6FAnkdOkz4;
//register

const registerUser = async(req, res)=>{

    const {username, email, password} = req.body;
  
    try{
           const checkUser = await User.findOne({email});
           if(checkUser){
            return res.json({
            success: false,
            message: 'User is registered already try with unique email'

            })
           }
        const salt = await bcrypt.genSalt(10);
         const hashedPassword = await bcrypt.hash(password , salt);
         
         const newUser = new User({

             userName: username,
             email: email, 
             password: hashedPassword

         })
      
         await newUser.save();

         res.status(200).json({

            success: true,
            message: 'User is registered successfully'

         })


    }catch(err){

        
       console.log(err);
       res.status(500).json({

        success: false,
        message: 'Some error occurred'
       })

    }







}



//logout

const logoutUser=(req,res)=>{

     res.clearCookie('token').json({
        success: true,
        message: "Logged out successfully"
     })



}



// auth-middleware

const authMiddleware =async(req,res,next)=>{

   const token = req.cookies.token;

   if(!token){

    return res.status(401).json({
        success: false,
        message: 'AuthMiddleware is not working well!'
    })
   }
   try{
   const decoded = jwt.verify(token, process.env.JWT_SECRET);

     req.user = decoded;

     next();


      
    


   }catch(err){

    return res.status(401).json({
        success: false,
        message: 'Unauthorized user!'
    })
   }


}


module.exports = {registerUser, loginUser, logoutUser, authMiddleware}



