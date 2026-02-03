import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";

export default function Store() {
  const { addToCart, addToWishlist, search } = useContext(ShopContext);

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const prodRes = await axios.get("https://fakestoreapi.com/products");
        const catRes = await axios.get("https://fakestoreapi.com/products/categories");

        setProducts(prodRes.data);
        setFiltered(prodRes.data);
        setCategories(catRes.data);
        setLoading(false);
      } catch (e) {
        console.log(e);
      }
    }
    loadData();
  }, []);

  // 🔁 Apply category + search filter together
  useEffect(() => {
    let data = products;

    if (selected !== "all") {
      data = data.filter(p => p.category === selected);
    }

    if (search.trim() !== "") {
      data = data.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(data);
  }, [search, selected, products]);

  function filterCategory(cat) {
    setSelected(cat);
  }

  return (
    <div className="scroll-area">

      {/* CATEGORY BAR */}
      <div className="category-bar">
        <button
          className={selected === "all" ? "cat active" : "cat"}
          onClick={() => filterCategory("all")}
        >
          All
        </button>

        {categories.map((c, i) => (
          <button
            key={i}
            className={selected === c ? "cat active" : "cat"}
            onClick={() => filterCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="grid">
          {filtered.map((p) => (
            <div className="card" key={p.id}>
              <img src={p.image} alt={p.title} />
              <h3>{p.title}</h3>
              <p>₹ {p.price}</p>

              <button className="btn" onClick={() => addToCart(p)}>
                Add to Cart
              </button>

              <button className="btn-outline" onClick={() => addToWishlist(p)}>
                Wishlist
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}