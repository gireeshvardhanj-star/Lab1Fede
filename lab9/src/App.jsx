import { useState } from "react";
import ProductList from "./components/ProductList";
import CartSummary from "./components/CartSummary";

function App() {

  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, title: "Phone", price: 500 },
    { id: 2, title: "Laptop", price: 1000 }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (

    <div>

      <h1>Product Store</h1>

      <CartSummary count={cart.length} />

      <ProductList
        products={products}
        addToCart={addToCart}
      />

    </div>

  );
}

export default App;