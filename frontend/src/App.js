import { useState } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import products from "./data/products";

export default function App() {
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((i) => i.id === product.id);
      if (exist) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <>
      <Header count={cart.length} openCart={() => setOpen(true)} />

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} add={addToCart} />
        ))}
      </div>

      {open && <Cart cart={cart} setCart={setCart} close={() => setOpen(false)} />}
    </>
  );
}