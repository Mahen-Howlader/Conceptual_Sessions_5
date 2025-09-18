import { Router } from "express";
import { getUsers, loginUser, refreshToken, registerUser } from "./user.controller";
import { validateRequest } from "../../middleware/validaterequest";
import { userZodSchema } from "./user.validate";
import { auth } from "../../middleware/auth";
import { userRole } from "./user.constrain";
const userRoute = Router();

userRoute.post("/", 
    validateRequest(userZodSchema.userCreateZodSchema),
     registerUser);
userRoute.post("/login", validateRequest(userZodSchema.userLoginZodSchema), loginUser);
userRoute.get("/", auth([userRole.Admin, userRole.Customer]), getUsers);
userRoute.post("/refresh-token", refreshToken);

export default userRoute;
