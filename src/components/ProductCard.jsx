import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col">
      
      <img
        src={product.image}
        className="h-40 object-contain mb-4"
      />

      <h2 className="text-sm font-medium mb-2 line-clamp-2">
        {product.title}
      </h2>

      <p className="text-lg font-semibold mb-3">
        ₹ {product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto border border-black py-2 rounded hover:bg-black hover:text-white transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;