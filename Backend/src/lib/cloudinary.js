import { v2 as cloudinary } from "cloudinary";
import { config } from "dotenv";
config()


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

//Turkish
//Japanese
//Korean
//Arabic
//Turkish
//Italian
//Dutch
//Polish
//Czech
//Hungarian
//Romanian
//Slovak


export default cloudinary