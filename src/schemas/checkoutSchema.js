import { z } from "zod";

export const customerSchema=z.object({
    fullName:z.string().trim().min(3,"Full name must be at least 3 characters"),
    email:z.email("Enter a valid email"),
    phone:z.string().regex(/^01[0125][0-9]{8}$/,"Enter a valid Egyptian mobile number"),
    city:z.string().trim().min(1,"City is required"),
    address:z.string().trim().min(10,"Address must be at least 10 characters"),
    paymentMethod:z.enum(["cash","card"],{error:"Choose a payment method"})
});
