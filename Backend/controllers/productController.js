import pool from "../config/db.js";
export const addProduct = async (req, res) => {
  try {
    const { name, stock, price } = req.body;
    const [result] = await pool.query(
      "INSERT INTO products (name, stock, price) VALUES (?, ?, ?)",
      [name, stock, price]
    );
    res.status(201).json({
      message: "Product added successfully",
      product: { id: result.insertId, name, stock, price },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add product" });
  }
};

export const listProducts = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id,name,price,stock FROM products");
    res.json({ products: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to list products" });
  }
};
