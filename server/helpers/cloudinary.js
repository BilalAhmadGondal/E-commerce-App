const cloudinary = require ('cloudinary').v2;

const multer = require('multer');

cloudinary.config({

cloud_name: 'dztcamhxy',
api_key: '641658559246857',
api_secret: '4Hxl5BPxDcQc7Hdbs_7u6kUs7BM'






})

const storage = new multer.memoryStorage();

async function ImageUploadUtil(file){

   const result = await cloudinary.uploader.upload(file, {resource_type: 'auto'})

    return result;

}

const upload = multer({storage});


module.exports = {

    upload, ImageUploadUtil
}