import {v2 as cloudinary} from "cloudinary"

const connectCloudinary = async ()=>{

    // cloudinary might show 403 unexpected respsonse

    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_NAME,
        api_key:process.env.CLOUDINARY_API_KEY,
        api_secret:process.env.CLOUDINARY_SECRET_KEY,
        secure: true,
        timeout: 60000
    })

}

export default connectCloudinary;