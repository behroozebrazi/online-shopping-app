import { z } from "zod";

import { PAYMENT_METHODS } from "./constants";

// validation fetched data from database
export const insertProductSchema = z.object({
  name: z.string(),
  slug: z.string(),
  category: z.string(),
  brand: z.string(),
  description: z.string(),
  stock: z.number(),
  image: z.string(),
  price: z.coerce.number(),
});

// validation sign in form
export const signInFormSchema = z.object({
  email: z.string().email("Wrong email!"),
  password: z.string().min(5, "Password should be more 5 or more characters."),
});

// validation sign up form (register)
export const signUpFormSchema = z.object({
  name: z.string().min(2, "Name should be 2 or more characters."),
  email: z.string(),
  mobile: z.string(),
  password: z.string().min(5, "Password should be 5 or more characters."),
  confirmPassword: z
    .string()
    .min(5, "Password should be 5 or more characters."),
});

// validation one card item
export const cartItemSchema = z.object({
  productId: z.string(),
  name: z.string(),
  slug: z.string(),
  qty: z.number().int(),
  image: z.string(),
  price: z.coerce.number(),
});

// validation card items
export const insertCartSchema = z.object({
  items: z.array(cartItemSchema),
  itemsPrice: z.string(),
  shippingPrice: z.string(),
  totalPrice: z.string(),
  // define/manage card in session
  sessionCartId: z.string(),
  userId: z.string().optional().nullable(),
});

// validation order address
export const shippingAddressSchema = z.object({
  fullName: z.string().trim().min(3, "Name must be at least 3 characters"),
  streetAddress: z
    .string()
    .trim()
    .min(3, "Street must be at least 3 characters"),
  city: z.string().trim().min(2, "City must be at least 2 characters"),
  state: z.string().trim().min(2, "State is required"),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code"), // US format
});
// export const shippingAddressSchema = z.object({
//   fullName: z.string(),
//   streetAddress: z.string(),
//   city: z.string(),
//   state: z.string(),
//   postalCode: z.string(),
// });

// validation payment methods
export const paymentMethodSchema = z
  .object({ type: z.string() })
  .refine(
    (data) => (PAYMENT_METHODS as readonly string[]).includes(data.type),
    {
      path: ["type"],
      message: "Invalid payment method",
    },
  );

// validation orders
export const insertOrderSchema = z.object({
  userId: z.string(),
  itemsPrice: z.string(),
  shippingPrice: z.string(),
  totalPrice: z.string(),
  shippingAddress: shippingAddressSchema,
  paymentMethod: z.enum(PAYMENT_METHODS, {
    message: "Invalid payment method",
  }),
});

// validation one order
export const insertOrderItemSchema = z.object({
  productId: z.string(),
  name: z.string(),
  slug: z.string(),
  image: z.string(),
  price: z.string(),
  qty: z.number(),
});

// validation update user profile
export const updateProfileSchema = z.object({
  name: z.string(),
  email: z.string(),
});

// validation user's review
export const insertReviewSchema = z.object({
  title: z.string(),
  description: z.string(),
  productId: z.string(),
  userId: z.string(),
});
