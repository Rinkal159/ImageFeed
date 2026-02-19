import mongoose from "mongoose";

const imageSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, "UserId is required"]
    },
    image: {
        type: String,
        required: [true, "Image is required."]
    },
    caption: {
        type: String,
        required: [true, "Caption is required."]
    }
}, { timestamps: true });

const Image = mongoose.model('Image', imageSchema);
export default Image;

