import React from "react";
import { X, Tag } from "lucide-react";

export default function ProductViewModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-[#FFE082] text-amber-800 px-6 py-3 flex justify-between items-center">
          <h3 className="text-lg font-semibold truncate" title={product.title}>
            {product.title}
          </h3>
          <button onClick={onClose} className="hover:scale-110 transition">
            <X size={22} />
          </button>
        </div>

        <div className="flex justify-center p-4 bg-amber-50">
          <img
            src={product.image}
            alt={product.title}
            className="h-48 object-contain"
          />
        </div>

        <div className="p-6 text-gray-700 space-y-3">
          <p>{product.description}</p>
          <div className="flex justify-between items-center border-t pt-3">
            <span className="font-semibold text-amber-800 text-lg">
              ${product.price}
            </span>
            <span className="text-sm text-gray-600 capitalize flex items-center gap-1">
              <Tag size={16} className="text-amber-500" /> {product.category}
            </span>
          </div>
        </div>

        <div className="bg-gray-100 p-4 text-center">
          <button
            onClick={onClose}
            className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-2 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
