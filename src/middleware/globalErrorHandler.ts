import { NextFunction, Request, Response } from "express";
import { TErrorSources } from "../interfaces/error";
import mongoose from "mongoose";
import { ZodError } from "zod";

const globalErrorHandler =  (err: any, req: Request, res: Response, next: NextFunction) => {
    let statusCode = 500;
    let message = "Internal Server error"
    let errorSources : TErrorSources[] = [];

    if(err.code === 11000){
        const dublicate = err.message.match(/"([^"]*)"/)[1];
        message = `${dublicate} email already exist`

    }else if (err instanceof mongoose.Error.ValidationError) {
        const errors = Object.values(err?.errors);
        errors.forEach((err) => {
            errorSources.push(
                {
                    path: err.path,
                    message: err.message
                })
        });
    }else if(err instanceof mongoose.Error.CastError){
        message = "Invalid Mongodb ObjectId"
    }else if(err instanceof ZodError){
      err.issues.forEach((issues) => {
            errorSources.push({
                path : issues.path[issues.path.length - 1 ] as string,
                message : issues.message
            })
        });
    }
    res.status(statusCode).json({
        success: false,
        message: message,
        error: errorSources,
        errorDetails: err
    })
};


export default globalErrorHandler;