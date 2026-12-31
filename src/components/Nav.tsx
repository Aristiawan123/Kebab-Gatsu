import { Link } from "react-router-dom";
import { Home, Package } from "lucide-react";

function Nav() {
  return (
    <nav className="sticky top-0 z-40 w-full flex items-center justify-between bg-white/90 backdrop-blur-md px-4 py-2.5 border-b border-gray-200 shadow-xs">
      <Link to="/" className="flex items-center gap-2.5">
        <img src="/logo.png" alt="Kebab Gatsu Logo" className="h-16" />
        <h1>
          Kebab <br />
          Gatsu
        </h1>
      </Link>

      <div className="flex items-center gap-6 font-medium text-gray-700">
        <Link to="/" className="flex items-center gap-1.5 transition">
          <span>Home</span>
        </Link>
        <Link to="/stock" className="flex items-center gap-1.5 transition">
          <span>Stock</span>
        </Link>
      </div>
    </nav>
  );
}

export default Nav;
