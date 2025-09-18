import { Router } from "express";
import userRoute from "../user/user.route";
import mangoRoute from "../mango/mango.route";
import orderRoute from "../order/order.route";
import authRoutes from "../auth/auth.router";

const routes = Router();

routes.use("/user", userRoute);
routes.use("/mango", mangoRoute);
routes.use("/auth", authRoutes);
routes.use("/order", orderRoute);

export default routes;
