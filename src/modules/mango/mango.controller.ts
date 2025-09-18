import { Request, Response } from "express";
import Mango from "./mango.model";
import { mongoService } from "./mongo.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import AppError from "../../error/AppError";

const createMango = catchAsync(async (req, res) => {
  const data = await mongoService.createMongoIntoDB(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Mongo created successful",
    data

  })
});

const getMangos = catchAsync(async (req, res) => {
  // throw new AppError(404, "Global Error");
  const data = await Mango.find();
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "All Data Find successful",
    data

  })
});

const getMangoById = async (req: Request, res: Response) => {
  try {
    const mongoId = req.params.mangoId;
    // console.log(mongoId)
    const data = await mongoService.getMongoDbIdFromDB(mongoId);
    res.send({
      success: true,
      message: "Mango getting Successfully",
      data,
    });
  } catch (error) {
    res.send({
      success: false,
      message: "Error",
      error,
    });
  }
};

const updateMango = async (req: Request, res: Response) => {
  try {
    const mangoId = req.params.mangoId;

    const data = await Mango.findByIdAndUpdate(mangoId, req.body, {
      new: true,
      runValidators: true,
    });
    res.send({
      success: true,
      message: "Mango updated Successfully",
      data,
    });
  } catch (error) {
    res.send({
      success: false,
      message: "Error",
      error,
    });
  }
};

const deleteMangoById = async (req: Request, res: Response) => {
  const mangoId = req.params.mangoId;

  const data = await Mango.findByIdAndDelete(mangoId);
  res.send({
    success: true,
    message: "Mango deleted Successfully",
    data,
  });
};

export const mangoController = {
  createMango,
  getMangos,
  getMangoById,
  updateMango,
  deleteMangoById,
};
