export default function Header({ count, openCart }) {
  return (
    <div className="header">
      <div className="logo">MiniShop</div>
      <button onClick={openCart}>Cart ({count})</button>
    </div>
  );
}