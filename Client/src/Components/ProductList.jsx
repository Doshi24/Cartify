import React, { useContext, useState } from "react";
import ProductContext from "../Context/Products/ProductContext";
import { ShoppingCart, Plus, Minus, X, Filter, Search, RefreshCw } from "lucide-react";

function ProductList() {
  const {
    products,
    addToCart,
    cart,
    increment,
    decrement,
    search,
    setSearch,
  } = useContext(ProductContext);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 relative">
      {/* 🔝 Top bar: Filter + Cart */}
      <div className="mb-4 flex justify-between items-center">
        {/* Left side → Filter button */}
        <button
          onClick={() => setShowFilter(!showFilter)}
          className="flex items-center gap-2 border px-3 py-2 rounded"
        >
          <Filter size={18} /> Filter
        </button>

        {/* Right side → Cart button */}
        <button className="relative" onClick={() => setIsCartOpen(true)}>
          <ShoppingCart className="w-8 h-8 text-gray-700" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">
              {cart.reduce((acc, item) => acc + item.qty, 0)}
            </span>
          )}
        </button>
      </div>

      {/* 🔎 Filter Options */}
      {showFilter && (
        <div className="mb-4 p-4 border rounded-lg bg-gray-50 flex gap-3 items-center">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 flex-1 rounded"
          />
          <button
            onClick={() => setSearch("")}
            className="flex items-center gap-1 bg-gray-200 px-3 py-2 rounded"
          >
            <RefreshCw size={16} /> Reset
          </button>
          <button className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded">
            <Search size={16} /> Search
          </button>
        </div>
      )}

      {/* 🏷️ Product cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg"
          >
            <h2 className="text-lg font-bold">{product.name}</h2>
            <p className="text-gray-500">{product.category}</p>
            <p className="text-green-600 font-semibold">${product.price}</p>
            <button
              className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* 🛍️ Cart Drawer */}
      {isCartOpen && (
        <>
          {/* Light overlay (not blackout) */}
          <div
            className="fixed inset-0 bg-black/20"
            onClick={() => setIsCartOpen(false)}
          ></div>

          {/* Drawer */}
          <div className="fixed right-0 top-0 h-full w-96 bg-white p-6 shadow-lg overflow-y-auto z-50">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">My Cart</h2>
              <button onClick={() => setIsCartOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-gray-500">Your cart is empty</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b py-2"
                >
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-500">
                      ${item.price} × {item.qty}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decrement(item.id)}
                      className="p-1 border rounded"
                    >
                      <Minus size={16} />
                    </button>
                    <span>{item.qty}</span>
                    <button
                      onClick={() => increment(item.id)}
                      className="p-1 border rounded"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Total */}
            {cart.length > 0 && (
              <div className="mt-4 font-bold text-lg">
                Total: $
                {cart
                  .reduce((acc, item) => acc + item.price * item.qty, 0)
                  .toFixed(2)}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default ProductList;
