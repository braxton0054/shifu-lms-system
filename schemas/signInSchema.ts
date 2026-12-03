import { z} from "zod";

export const signInSchema = z.object({
    email: z.string().min(1, { message: "Email is required" }).email({ message: "Invalid email address" }),
    password: z
    .string()
    .nonempty({ message: "Password is required" })
    .min(6, { message: "Password is at least 6 characters" }),
});

export type SignInType = z.infer<typeof signInSchema>;