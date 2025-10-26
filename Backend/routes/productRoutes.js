import express from "express";
import { addProduct, listProducts } from "../controllers/productController.js";
import { authMiddleware } from "../middleware/auth.js"; // optional, if only admin can add
import { addProductSchema } from "../validations/productValidation.js";

const router = express.Router();

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error)
    return res.status(400).json({
      error: error.details.map((e) => e.message),
    });
  next();
};

router.post("/add", authMiddleware, validate(addProductSchema), addProduct);
router.get("/", listProducts);

export default router;
