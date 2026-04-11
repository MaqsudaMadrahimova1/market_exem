import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./router/auth.routes.js";
import userOptionRouter from "./router/userOption.routes.js";
import cartRouter from "./router/cart.routes.js";
import categoryRouter from "./router/category.routes.js";
import orderRouter from "./router/order.routes.js";
import productRouter from "./router/product.routes.js";
import wishlistRouter from "./router/wishlist.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(authRouter)
app.use(userOptionRouter);
app.use(cartRouter);
app.use(categoryRouter);
app.use(orderRouter);
app.use(productRouter);
app.use(wishlistRouter);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server is running at " + PORT);
});