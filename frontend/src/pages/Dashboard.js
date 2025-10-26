import React, { useState } from "react";
import ProductListing from "../components/Listing";
import ProductModal from "../components/ProductModal";

export default function Dashboard() {
  const [showProductModal, setShowProductModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-amber-900"></h2>
        <button
          onClick={() => {
            setEditProduct(null);
            setShowProductModal(true);
          }}
          className="bg-green-400 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Add Product
        </button>
      </div>

      <ProductListing
        setEditProduct={setEditProduct}
        setShowProductModal={setShowProductModal}
      />

      {showProductModal && (
        <ProductModal
          editProduct={editProduct}
          setShowProductModal={setShowProductModal}
        />
      )}
    </div>
  );
}
