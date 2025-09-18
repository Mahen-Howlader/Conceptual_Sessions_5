import express, { Application, NextFunction, Request, Response } from "express";
import cors from 'cors';
import routes from "./modules/routes";
import cookieParser from "cookie-parser";
import { ZodError } from "zod";
import mongoose from "mongoose";
import { TErrorSources } from "./interfaces/error";
import globalErrorHandler from "./middleware/globalErrorHandler";
const app: Application = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api", routes);

app.get("/", (req, res) => {
    res.send({ success: true, message: "I am here " });
});


// global error handler 
app.use(globalErrorHandler)
// cust error 
// dublicate error 


export default app;