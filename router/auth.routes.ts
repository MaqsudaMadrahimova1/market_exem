import { Router, type RequestHandler } from "express";
import { login, signUp } from "../controller/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middlewares.js";

const authRouter: Router = Router();

authRouter.post("/signup", signUp as RequestHandler);
authRouter.post("/login", login as RequestHandler);
authRouter.get("/me", authMiddleware as RequestHandler, (req, res) => {
    res.status(200).json({
        message: "Siz himoyalangan hududdasiz!",
        user: (req as any).user
    });
});
export default authRouter;