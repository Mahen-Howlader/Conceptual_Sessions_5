import { IUser } from "./user.interface"
import bcrypt from "bcrypt";
import User from "./user.model";
import AppError from "../../error/AppError";
import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import config from "../../config";

const registerUser = async (payload: IUser) => {
    payload.password = await bcrypt.hash(payload.password, 10);
    const data = await User.create(payload);
    return data;
};

const loginUser = async (payload: IUser) => {
    const isUserExist = await User.findOne({ email: payload.email });
    if (!isUserExist) throw new AppError(404, "User Not Found");

    const checkPassword = await bcrypt.compare(payload.password, isUserExist.password);
    if (!checkPassword) throw new AppError(403, "Password not matched");

    const jwtPayload = {
        email: payload.email,
        role: isUserExist.role
    };

    const accessToken = jwt.sign(
        jwtPayload,
        config.jwt.jwt_access_secret as string,
        { expiresIn: config.jwt.jwt_access_expires } as SignOptions
    );

    const refreshToken = jwt.sign(
        jwtPayload,
        config.jwt.jwt_refresh_secret as string,
        { expiresIn: config.jwt.jwt_refresh_expires } as SignOptions
    );

    return {
        accessToken,
        refreshToken
    }
};

const refressToken = async (refressToken: string) => {
    const verifyToken = jwt.verify(refressToken, config.jwt.jwt_refresh_secret!) as JwtPayload;

    const isUserExist = await User.findOne({ email: verifyToken.email });
    if (!isUserExist) throw new AppError(404, "User Not Found");

    const JwtPayload = {
        email: isUserExist.email,
        role: isUserExist.role
    };

    const accessToken = jwt.sign(JwtPayload, config.jwt.jwt_access_secret as string, { expiresIn: config.jwt.jwt_access_expires } as SignOptions);
    return {accessToken};
};

export const userService = {
    registerUser,
    loginUser,
    refressToken
}