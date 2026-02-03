import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";


export default function Wishlist() {
const { wishlist } = useContext(ShopContext);


return (
<div className="scroll-area grid">
{wishlist.length === 0 && <p>Your wishlist is empty.</p>}


{wishlist.map((p, i) => (
<div className="card" key={i}>
<img src={p.image} alt={p.title} />
<h3>{p.title}</h3>
<p>₹ {p.price}</p>
</div>
))}
</div>
);
}