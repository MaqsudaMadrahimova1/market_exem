import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./router/auth.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(authRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server is running at " + PORT);
});