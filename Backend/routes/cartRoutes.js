import express from "express";
import { addToCart, getCart } from "../controllers/cartController.js";
import { authMiddleware } from "../middleware/auth.js";
import { addToCartSchema } from "../validations/cartValidation.js";

const router = express.Router();

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error)
    return res.status(400).json({
      error: error.details.map((e) => e.message),
    });
  next();
};

router.post("/add", authMiddleware, validate(addToCartSchema), addToCart);
router.get("/", authMiddleware, getCart);

export default router;
