import { z } from "zod";

export const loginSchema=z.object({
    email:z.email("Enter a valid email"),
    password:z.string().min(8,"Password must be at least 8 characters")
});

export const signUpSchema=z.object({
    name:z.string().trim().min(3,"Name must be at least 3 characters"),
    email:z.email("Enter a valid email"),
    password:z.string()
        .min(8,"Password must be at least 8 characters")
        .regex(/[A-Z]/,"Add at least one uppercase letter")
        .regex(/[a-z]/,"Add at least one lowercase letter")
        .regex(/[0-9]/,"Add at least one number"),
    confirmPassword:z.string().min(1,"Confirm your password")
}).refine((data)=>data.password===data.confirmPassword,{
    message:"Passwords do not match",
    path:["confirmPassword"]
});
