import z from "zod";

export const registerSchema = z.object({
    name: z.string().min(2).max(100),
    email: z.string().email("invalid emaail format"),
    password: z.string().min(6)
})