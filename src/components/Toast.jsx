import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";


export default function Toast() {
const { toast } = useContext(ShopContext);
if (!toast) return null;


return <div className="toast">{toast}</div>;
}