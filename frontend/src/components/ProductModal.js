import React, { useState } from "react";

export default function ProductModal({
  setShowProductModal,
  editProduct,
  onSave,
}) {
  const [form, setForm] = useState(
    editProduct || {
      title: "",
      price: "",
      description: "",
      category: "",
      image: "https://i.pravatar.cc",
    }
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editProduct ? "PUT" : "POST";
    const url = editProduct
      ? `https://fakestoreapi.com/products/${editProduct.id}`
      : "https://fakestoreapi.com/products";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    console.log("Response:", data);
    alert(
      editProduct
        ? " Product is Updated (check Console)"
        : " Product Added In Console!"
    );

    if (onSave) onSave(data);
    setShowProductModal(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center px-4 z-50">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg transform transition-all scale-100 p-6">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-semibold text-amber-800">
            {editProduct ? "Update Product" : "Add New Product"}
          </h2>
          <button
            onClick={() => setShowProductModal(false)}
            className="text-gray-500 hover:text-red-500 text-lg font-bold"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            placeholder="Product Title"
            className="w-full border border-amber-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-300"
            value={form.title}
            onChange={handleChange}
            required
          />
          <input
            name="price"
            type="number"
            placeholder="Price"
            className="w-full border border-amber-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-300"
            value={form.price}
            onChange={handleChange}
            required
          />
          <input
            name="category"
            placeholder="Category"
            className="w-full border border-amber-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-300"
            value={form.category}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            className="w-full border border-amber-200 rounded-lg p-2 h-24 focus:outline-none focus:ring-2 focus:ring-amber-300 resize-none"
            value={form.description}
            onChange={handleChange}
            required
          />

          {/* Buttons */}
          <div className="flex gap-3 pt-3">
            <button
              type="submit"
              className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 rounded-lg transition"
            >
              {editProduct ? "Update Product" : "Add Product"}
            </button>
            <button
              type="button"
              onClick={() => setShowProductModal(false)}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
