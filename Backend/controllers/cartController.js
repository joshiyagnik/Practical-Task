import pool from "../config/db.js";

export const addToCart = async (req, res) => {
  const { product_id, qty } = req.body;
  const userId = req.user.id;

  try {
    const conn = await pool.getConnection();
    await conn.beginTransaction();

    const [[product]] = await conn.query("SELECT * FROM products WHERE id=?", [
      product_id,
    ]);
    if (!product) {
      await conn.rollback();
      conn.release();
      return res.status(404).json({ error: "Product not found" });
    }

    if (qty > product.stock) {
      await conn.rollback();
      conn.release();
      return res.status(400).json({ error: "Not enough stock available" });
    }

    const [[cart]] = await conn.query("SELECT * FROM carts WHERE user_id=?", [
      userId,
    ]);
    let cartId = cart?.id;
    if (!cartId) {
      const [newCart] = await conn.query(
        "INSERT INTO carts (user_id) VALUES (?)",
        [userId]
      );
      cartId = newCart.insertId;
    }

    const [[existingItem]] = await conn.query(
      "SELECT * FROM cart_items WHERE cart_id=? AND product_id=?",
      [cartId, product_id]
    );

    if (existingItem)
      await conn.query("UPDATE cart_items SET qty=qty+? WHERE id=?", [
        qty,
        existingItem.id,
      ]);
    else
      await conn.query(
        "INSERT INTO cart_items (cart_id, product_id, qty) VALUES (?,?,?)",
        [cartId, product_id, qty]
      );

    await conn.commit();
    conn.release();
    res.json({ message: "Item added to cart" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Add to cart failed" });
  }
};

export const getCart = async (req, res) => {
  const userId = req.user.id;
  try {
    const [cart] = await pool.query("SELECT id FROM carts WHERE user_id=?", [
      userId,
    ]);
    if (!cart.length) return res.json({ items: [], subtotal: 0, wallet: 0 });

    const cartId = cart[0].id;
    const [items] = await pool.query(
      `SELECT ci.id as cart_item_id, p.id as product_id, p.name, p.price, ci.qty, p.stock 
       FROM cart_items ci 
       JOIN products p ON p.id=ci.product_id 
       WHERE ci.cart_id=?`,
      [cartId]
    );

    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    const [[user]] = await pool.query("SELECT wallet FROM users WHERE id=?", [
      userId,
    ]);

    res.json({ items, subtotal, wallet: user.wallet });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load cart" });
  }
};
