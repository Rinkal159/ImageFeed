import Image from "../../model/Image.js";
import User from "../../model/User.js";
import uploadImageOnCloudinary from "../../utils/cloudinary.js";

const uploadImage = async (req, res) => {

    if (!req.file) {
        throw new Error("No image uploaded.");
    }

    const localImagePath = req.file.path;
    const imageUrl = await uploadImageOnCloudinary(localImagePath);

    const id = req.id;
    const { caption } = req.body;

    if (!caption) {
        throw new Error("Image and caption are required.");
    }

    const newImage = new Image({
        userId: id, image: imageUrl, caption
    });

    newImage.save();

    await User.updateOne({ _id: id }, { $push: { posts: newImage._id } }, { runValidators: true });

    res.status(201).send("New image is successfully uploaded.")
}

export default uploadImage;