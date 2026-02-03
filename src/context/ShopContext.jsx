import { createContext, useState } from "react";

export const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState("");

  // 🔍 SEARCH STATE
  const [search, setSearch] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    showToast("🛒 Product added to cart");
  };

  const addToWishlist = (product) => {
    setWishlist([...wishlist, product]);
    showToast("❤️ Added to wishlist");
  };

  const placeOrder = () => {
    setOrders([...orders, ...cart]);
    setCart([]);
    showToast("✅ Order placed successfully");
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        addToCart,
        addToWishlist,
        placeOrder,
        toast,

        // 🔍 search values
        search,
        setSearch,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}