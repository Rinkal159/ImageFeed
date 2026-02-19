import express from "express";
import authentication from "../middleware/authentication.js";
import errorHandler from "../middleware/errorHandler.js";

import uploadImage from "../controllers/core/uploadImage.js";
import feed from "../controllers/core/feed.js";
import { upload } from "../middleware/multer.js";

const coreRouter = express.Router();

coreRouter.post("/uploadImage", errorHandler(authentication), upload.single('image'), errorHandler(uploadImage));
coreRouter.get("/feed", errorHandler(authentication), errorHandler(feed));

export default coreRouter;