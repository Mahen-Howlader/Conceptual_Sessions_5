import z from "zod";
import { userRole } from "./user.constrain";


const userCreateZodSchema = z.object({
    name: z.string().min(4, "Must be 3 charecters").max(50, "Name can't be more that 50 charecters"),
    email: z.email({ error: "Invalid Error" }),
    phone: z.string(),
    password: z.string(),
    role: z.enum(userRole),
});

const userLoginZodSchema = z.object({
    email: z.email({ error: "Invalid Error" }),
    password: z.string(),
});

export const userZodSchema = {
    userCreateZodSchema,
    userLoginZodSchema
}