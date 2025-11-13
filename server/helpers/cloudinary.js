const cloudinary = require("cloudinary").v2;
const multer = require("multer");

cloudinary.config({
    cloud_name: 'dgpvhnn9k',
    api_key: '586453927442242',
    api_secret: 'ptWJ_DeoyaCItiDR3228B367G9g'
});

const storage = new multer.memoryStorage();
async function imageUploadUtil (file) {
    const result = await cloudinary.uploader.upload(file, {
        resource_type: 'auto',
    })
    return result;
}

const upload = multer({storage});

module.exports = {upload, imageUploadUtil}