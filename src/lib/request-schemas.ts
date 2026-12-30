import { z } from "zod";

export const contactInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  message: z.string().trim().min(10, "Please share a little more detail").max(2000),
  trap: z.string().max(200).optional(),
});

export const orderRequestInputSchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().max(40).optional(),
  notes: z.string().trim().max(1500).optional(),
  items: z
    .array(
      z.object({
        productId: z.string().trim().min(1).max(80),
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1, "Your bag is empty")
    .max(30),
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactInputSchema>;
export type OrderRequestInput = z.infer<typeof orderRequestInputSchema>;
