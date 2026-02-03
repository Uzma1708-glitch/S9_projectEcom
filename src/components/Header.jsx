import { Link } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

export default function Header() {
  const { search, setSearch, cart, wishlist } = useContext(ShopContext);

  return (
    <>
      <style>
        {`
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 40px;
          background: radial-gradient(circle at top, #111 0%, #000 60%);
          color: #e5e5e5;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .header h2 {
          font-weight: 500;
          letter-spacing: 2px;
        }

        .search-box {
          width: 260px;
          padding: 8px 16px;
          background: #0f0f0f;
          border: 1px solid #2a2a2a;
          border-radius: 20px;
          color: #e5e5e5;
          outline: none;
        }

        .search-box::placeholder {
          color: #888;
        }

        .nav-links {
          display: flex;
          gap: 26px;
        }

        .nav-links a {
          text-decoration: none;
          color: #cfcfcf;
          font-size: 14px;
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-links a:hover {
          color: #d4af37;
        }

        .nav-item {
          position: relative;
        }

        .count-badge {
          position: absolute;
          top: -8px;
          right: -14px;
          background: linear-gradient(135deg, #d4af37, #f5e7b2);
          color: #000;
          font-size: 11px;
          font-weight: 600;
          min-width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        `}
      </style>

      <div className="header">
        <h2>UZ</h2>

        <input
          className="search-box"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="nav-links">
          <Link to="/">Landing</Link>
          <Link to="/home">Home</Link>
          <Link to="/store">Store</Link>

          <Link to="/cart" className="nav-item">
            Cart
            {cart.length > 0 && (
              <span className="count-badge">{cart.length}</span>
            )}
          </Link>

          <Link to="/wishlist" className="nav-item">
            Wishlist
            {wishlist.length > 0 && (
              <span className="count-badge">{wishlist.length}</span>
            )}
          </Link>

          <Link to="/orders">Orders</Link>
        </div>
      </div>
    </>
  );
}
