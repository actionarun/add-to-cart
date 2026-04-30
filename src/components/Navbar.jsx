import React from "react";

function Navbar({ cart, openModal }) {
  return (
    <div className="flex justify-between items-center px-10 py-4 bg-white shadow-sm">
      
      <h1 className="text-2xl font-semibold">My Store</h1>

      <button
        onClick={openModal}
        className="border px-4 py-1 rounded hover:bg-black hover:text-white transition"
      >
        Cart ({cart.length})
      </button>
    </div>
  );
}

export default Navbar;