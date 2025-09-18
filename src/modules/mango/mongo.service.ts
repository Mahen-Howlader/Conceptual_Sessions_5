import { IMango } from "./mango.interface";
import Mango from "./mango.model"

const createMongoIntoDB = async (payload : IMango) => {
    const data = await Mango.create(payload)
    return data;
};

const getMongoDbIdFromDB = async (payload : string) => {
    console.log("mongo service", payload)
    const data = await Mango.findById(payload)
    return data;
};

export const mongoService = {
    createMongoIntoDB,
    getMongoDbIdFromDB
};