import pool from "../config/db.js";
import { processPayment } from "../utils/paymentSimulator.js";
import { v4 as uuidv4 } from "uuid";

export const placeOrder = async (req, res) => {
  const userId = req.user.id;
  const { use_wallet_points, payment_method } = req.body;

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [[cart]] = await conn.query("SELECT id FROM carts WHERE user_id=?", [
      userId,
    ]);
    if (!cart) throw new Error("Cart not found");
    const cartId = cart.id;

    const [items] = await conn.query(
      "SELECT ci.product_id, ci.qty, p.price, p.stock FROM cart_items ci JOIN products p ON p.id=ci.product_id WHERE ci.cart_id=?",
      [cartId]
    );
    if (!items.length) throw new Error("Cart is empty");

    let total = 0;
    for (const item of items) {
      if (item.qty > item.stock)
        throw new Error(`Insufficient stock for product ${item.product_id}`);
      total += item.qty * item.price;
    }

    const [[user]] = await conn.query(
      "SELECT wallet  FROM users WHERE id=? FOR UPDATE",
      [userId]
    );

    const walletUsed = Math.min(use_wallet_points, user.wallet, total);
    const paidAmount = total - walletUsed;

    // Deduct wallet
    await conn.query("UPDATE users SET wallet=wallet-? WHERE id=?", [
      walletUsed,
      userId,
    ]);

    // Deduct stock
    for (const item of items)
      await conn.query("UPDATE products SET stock=stock-? WHERE id=?", [
        item.qty,
        item.product_id,
      ]);

    // Create order
    const orderUUID = uuidv4();
    const [order] = await conn.query(
      "INSERT INTO orders (order_uuid, user_id, total_amount, wallet_used, status) VALUES (?,?,?,?,?)",
      [orderUUID, userId, total, walletUsed, "pending"]
    );

    for (const item of items)
      await conn.query(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?,?,?,?)",
        [order.insertId, item.product_id, item.qty, item.price]
      );

    // Simulate payment
    const payment = await processPayment(paidAmount);

    if (payment.status === "failure") {
      await conn.rollback();
      conn.release();
      return res.status(402).json({
        error: "Payment failed",
        reason: "Payment gateway failure",
      });
    }

    await conn.query("UPDATE orders SET status='success' WHERE id=?", [
      order.insertId,
    ]);
    await conn.query("DELETE FROM cart_items WHERE cart_id=?", [cartId]);

    await conn.commit();
    conn.release();

    res.json({
      message: "Order placed successfully",
      order_uuid: orderUUID,
      paid_amount: paidAmount,
      transaction: payment.transactionId,
    });
  } catch (err) {
    await conn.rollback();
    conn.release();
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
