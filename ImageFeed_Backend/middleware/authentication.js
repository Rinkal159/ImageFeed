import jwt from "jsonwebtoken";
import User from "../model/User.js";

const authentication = async (req, res, next) => {
    const { token } = req.cookies;
    if (!token) {
        throw new Error("Please log in.")
    }

    const id = await jwt.verify(token, process.env.SECRET_KEY);
    if (!id) {
        throw new Error("Cookie is invalid.");
    }

    const user = await User.findById(id._id);
    if (!user) {
        throw new Error("User not found.");
    }

    req.id = id;
    req.user = user;

    next();

}

export default authentication;