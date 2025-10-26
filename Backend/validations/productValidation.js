import Joi from "joi";

export const addProductSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  stock: Joi.number().integer().min(0).required(),
  price: Joi.number().precision(2).positive().required(),
});
