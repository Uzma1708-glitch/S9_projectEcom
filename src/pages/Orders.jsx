import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

export default function Orders() {
  const { orders } = useContext(ShopContext);

  return (
    <div className="scroll-area grid">
      {orders.map((p, i) => (
        <div className="card" key={i}>
          <img src={p.image} alt="" />
          <h3>{p.title}</h3>
          <p>₹ {p.price}</p>
        </div>
      ))}
    </div>
  );
}