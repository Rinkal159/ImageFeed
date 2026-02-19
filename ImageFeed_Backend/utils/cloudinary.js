import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import { cloudinaryConfig } from "../config/cloudinaryConfig.js";


const uploadImageOnCloudinary = async (localImagePath) => {
    try {
        cloudinaryConfig();

        if (!localImagePath) {
            throw new Error("No image path found.");
        }

        const imageURL = await cloudinary.uploader.upload(localImagePath, {
            overwrite: false,
            resource_type: "image",
            quality: "auto",
            fetch_format: "auto",
            timeout: 120000
        });

        fs.unlinkSync(localImagePath);

        return imageURL.secure_url;

    } catch (error) {
        console.log(error.message);

        if (fs.existsSync(localImagePath)) {
            fs.unlinkSync(localImagePath);
        }

        return null;
    }
}

export default uploadImageOnCloudinary;