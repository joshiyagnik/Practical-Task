import Joi from "joi";

export const addToCartSchema = Joi.object({
  product_id: Joi.number().integer().positive().required(),
  qty: Joi.number().integer().min(1).required(),
});
