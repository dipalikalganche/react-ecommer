import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import CartPopup from "./CartPopup";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <>
      <Navbar cartCount={cart.length} openCart={() => setShowCart(true)} />

      <Home products={products} addToCart={addToCart} />

      {showCart && (
        <CartPopup cart={cart} closeCart={() => setShowCart(false)} />
      )}
    </>
  );
}

export default App;
