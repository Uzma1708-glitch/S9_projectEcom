import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="center">
      <h1>Welcome to UZ</h1>
      <Link to="/store" className="btn">Shop Now</Link>
    </div>
  );
}