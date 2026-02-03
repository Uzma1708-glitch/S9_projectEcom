import { Link } from "react-router-dom";


export default function Landing() {
return (
<div className="center">
<h1>UZ</h1>
<p className="small">Modest • Elegant • Timeless</p>
<Link to="/login" className="btn">Enter Store</Link>
</div>
);
}