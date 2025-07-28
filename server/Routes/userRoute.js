// server/routes/userRoutes.js
import { Router } from "express";
import { forgotPassword, getAllClients, getAllSellers, getAllServiceProviders, getAllUsers, getUserProfile, loginUser, registerUser, resetPassword } from "../Controllers/userController.js";
import { protect } from "../Middleware/auth.js";
import { adminOnly } from "../Middleware/adminMiddleware.js";

const userRouter = Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
// userRouter.get("/:id", protect, getUserProfile);
userRouter.get("/profile", protect, getUserProfile);
userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/reset-password", resetPassword);

userRouter.get("/", protect, adminOnly, getAllUsers);

userRouter.get("/clients", protect, adminOnly, getAllClients);
userRouter.get("/sellers", protect, adminOnly, getAllSellers);
userRouter.get("/providers", protect, adminOnly, getAllServiceProviders);


export default userRouter;
