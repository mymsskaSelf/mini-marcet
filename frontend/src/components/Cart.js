import CheckoutForm from "./CheckoutForm";

export default function Cart({ cart, setCart, close }) {
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const inc = (id) =>
    setCart((p) =>
      p.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
    );

  const dec = (id) =>
    setCart((p) =>
      p
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );

  return (
    <div className="cart">
      <button onClick={close}>Close</button>

      {cart.map((i) => (
        <div key={i.id}>
          <p>{i.name}</p>
          <p>{i.quantity}</p>
          <button onClick={() => inc(i.id)}>+</button>
          <button onClick={() => dec(i.id)}>-</button>
        </div>
      ))}

      <h3>Total: {total} ₸</h3>

      <CheckoutForm cart={cart} total={total} setCart={setCart} />
    </div>
  );
}