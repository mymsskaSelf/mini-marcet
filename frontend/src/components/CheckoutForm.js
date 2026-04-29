import { useState } from "react";
import axios from "axios";
import SuccessModal from "./SuccessModal";

export default function CheckoutForm({ cart, total, setCart }) {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    comment: "",
  });

  const submit = async () => {
    await axios.post("http://localhost:5000/api/orders", {
      customer: form,
      items: cart,
      totalPrice: total,
    });

    setCart([]);
    setDone(true);
  };

  if (done) return <SuccessModal />;

  return (
    <div>
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input placeholder="Address" onChange={(e) => setForm({ ...form, address: e.target.value })} />

      <button onClick={submit}>Order</button>
    </div>
  );
}