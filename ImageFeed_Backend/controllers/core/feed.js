import Image from "../../model/Image.js";

const feed = async (req, res) => {
    const totalImage = await Image.countDocuments();
    const images = await Image.find().populate("userId", "name").select("image caption");

    res.status(200).json({
        Total_images: totalImage,
        Images: images
    });
}

export default feed;