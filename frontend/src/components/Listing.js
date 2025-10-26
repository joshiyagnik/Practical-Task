import React, { useEffect, useState } from "react";
import { Eye, Edit, Trash2 } from "lucide-react";
import ProductViewModal from "./ProductViewModal";
import LoadingSpinner from "./LoadingSpinner";
import Pagination from "./Pagination";

export default function ProductListing({
  setEditProduct,
  setShowProductModal,
}) {
  const [products, setProducts] = useState([]);
  const [viewProduct, setViewProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      fetch("https://fakestoreapi.com/products").then((res) => res.json()),
      fetch("https://fakestoreapi.com/products/categories").then((res) =>
        res.json()
      ),
    ])
      .then(([productsData, categoriesData]) => {
        setProducts(productsData);
        setCategories(categoriesData);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleDelete = async (id) => {
    await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "DELETE",
    });
    alert("Product is deleted (check console)");
  };

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || p.category === category)
  );

  // Reset to first page when filters or products change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, products]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-blue-100">
      <h2 className="text-2xl font-bold text-amber-900 mb-6 flex items-center gap-2 border-b pb-2">
        Product Details
      </h2>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-amber-200 rounded-lg p-2 w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-amber-200"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-amber-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-200"
        >
          <option value="all">All Categories</option>
          {categories.map((c, i) => (
            <option key={i} value={c}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto border border-amber-100 rounded-lg">
        <table className="min-w-full text-sm text-gray-700">
          <thead className="bg-amber-100 text-amber-900">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Title</th>
              <th className="text-left px-4 py-3 font-semibold">Price</th>
              <th className="text-left px-4 py-3 font-semibold">Category</th>
              <th className="text-center px-4 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((p) => (
              <tr
                key={p.id}
                className="border-b hover:bg-amber-50 transition-all duration-200"
              >
                <td className="px-4 py-2">{p.title}</td>
                <td className="px-4 py-2 font-medium text-amber-600">
                  ${p.price}
                </td>
                <td className="px-4 py-2 capitalize">{p.category}</td>
                <td className="px-4 py-2 flex justify-center gap-2">
                  <button
                    onClick={() => setViewProduct(p)}
                    className="bg-gray-500  text-white px-3 py-1 rounded-md flex items-center gap-1 transition"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => {
                      setEditProduct(p);
                      setShowProductModal(true);
                    }}
                    className="bg-blue-400  text-white px-3 py-1 rounded-md flex items-center gap-1 transition"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500  text-white px-3 py-1 rounded-md flex items-center gap-1 transition"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {isLoading ? (
          <LoadingSpinner />
        ) : filtered.length === 0 ? (
          <p className="text-center py-6 text-gray-500">No products found.</p>
        ) : null}
      </div>

      {!isLoading && filtered.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalItems={filtered.length}
          itemsPerPage={itemsPerPage}
          onPageChange={(p) => setCurrentPage(p)}
        />
      )}

      <ProductViewModal
        product={viewProduct}
        onClose={() => setViewProduct(null)}
      />
    </div>
  );
}
