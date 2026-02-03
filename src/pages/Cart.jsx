import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

export default function Cart() {
  const { cart, placeOrder } = useContext(ShopContext);

  return (
    <div className="scroll-area cart-list">
      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((p, i) => (
        <div className="cart-item" key={i}>
          <img src={p.image} alt={p.title} />
          <div className="cart-info">
            <h3>{p.title}</h3>
            <p>₹ {p.price}</p>
          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <button className="btn" onClick={placeOrder}>
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}