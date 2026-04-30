import React from "react";

function CartModal({ cart, closeModal, removeFromCart }) {
  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
      
      <div className="bg-white p-6 rounded-xl w-[400px] max-h-[80vh] overflow-y-auto shadow-lg">
        
        <div className="flex justify-between mb-4">
          <h2 className="text-lg font-semibold">Cart</h2>
          <button onClick={closeModal}>✕</button>
        </div>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500">Empty</p>
        ) : cart.map((item) => (
  <div
    key={item.id}
    className="flex items-center justify-between mb-3 border-b pb-2"
  >
    
   
    <div className="flex items-center gap-3 w-[70%]">
      
      <img
        src={item.image}
        className="h-12 w-12 object-contain"
      />

      <p className="text-sm line-clamp-1">
        {item.title}
      </p>

    </div>

    <button
      onClick={() => removeFromCart(item.id)}
      className="text-sm border px-2 rounded hover:bg-red-500 hover:text-white"
    >
      Remove
    </button>

  </div>
))}

      </div>
    </div>
  );
}

export default CartModal;