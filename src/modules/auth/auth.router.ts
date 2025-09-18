
import { Router } from "express";
import { authController } from "./auth.controller";
import { auth } from "../../middleware/auth";
import { userRole } from "../user/user.constrain";

const authRoutes = Router(); 

authRoutes.post("/change-password",auth(Object.values(userRole)) , authController.changePassword);
authRoutes.post("/reset-password", authController.resetPassword);
authRoutes.post("/logout", authController.logout)

export default authRoutes; 
