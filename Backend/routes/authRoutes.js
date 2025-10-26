import express from "express";
import { register, login } from "../controllers/authController.js";
import { registerSchema, loginSchema } from "../validations/authValidation.js";
import Joi from "joi";

const router = express.Router();

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error)
    return res.status(400).json({
      error: error.details.map((e) => e.message),
    });
  next();
};

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;
