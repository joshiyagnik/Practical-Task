import express from "express";
import { placeOrder } from "../controllers/orderController.js";
import { authMiddleware } from "../middleware/auth.js";
import { placeOrderSchema } from "../validations/orderValidators.js";

const router = express.Router();

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error)
    return res.status(400).json({
      error: error.details.map((e) => e.message),
    });
  next();
};

router.post("/place", authMiddleware, validate(placeOrderSchema), placeOrder);

export default router;
