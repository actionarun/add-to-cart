import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartModal from "./components/CartModal";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (product) => {
  const exists = cart.find(item => item.id === product.id);

  if (exists) {
    alert("Item already added to cart !");
  } else {
    setCart([...cart, product]);
  }
};

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      <Navbar cart={cart} openModal={() => setShowModal(true)} />

      <div className="max-w-6xl mx-auto px-6 py-10">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {products.map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}

        </div>

      </div>

      {showModal && (
        <CartModal
          cart={cart}
          removeFromCart={removeFromCart}
          closeModal={() => setShowModal(false)}
        />
      )}

    </div>
  );
}

export default App;