import express from "express";
import dotenv from "dotenv";
import connect from "./config/db.js";
import cookieParser from "cookie-parser";

import authRouter from "./routers/authRouter.js";
import coreRouter from "./routers/coreRouter.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
dotenv.config();

app.use("/", authRouter);
app.use("/", coreRouter);

connect()
    .then(() => {
        console.log("database success");
        app.listen(process.env.PORT, () => {
            console.log("server success");
        })
    })
    .catch((err) => {
        console.log(err);

    })


