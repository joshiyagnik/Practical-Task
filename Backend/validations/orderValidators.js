import Joi from "joi";

export const placeOrderSchema = Joi.object({
  use_wallet_points: Joi.number().integer().min(0).default(0),
  payment_method: Joi.string().valid("card", "upi", "cod").required(),
});

export const paymentCallbackSchema = Joi.object({
  order_uuid: Joi.string().required(),
  status: Joi.string().valid("success", "failure").required(),
});
