import {z} from "zod";
export const phone=z.string().regex(/^(?:\+88|88)?01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর দিন");
export const application=z.object({student:z.string().trim().min(2).max(120),guardian:z.string().trim().min(2).max(120),phone,studentPhone:z.union([phone,z.literal("")]).optional(),class:z.enum(["6","7","8","9","10"]),course:z.string().max(120),school:z.string().trim().min(2).max(160),address:z.string().max(300).optional(),message:z.string().max(1000).optional(),consent:z.literal(true)});
export const contact=z.object({name:z.string().trim().min(2).max(120),phone,message:z.string().trim().min(3).max(1500),consent:z.literal(true)});
