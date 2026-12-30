import { Link } from "react-router-dom";

interface NavProps {
  logoUrl?: string | null;
}

function Nav({ logoUrl }: NavProps) {
  return (
    <nav className="sticky top-0 z-40 w-full flex items-center justify-between bg-white/90 backdrop-blur-md px-4 py-2.5 border-b border-gray-200 shadow-xs">
      <Link to="/" className="flex items-center gap-2.5">
        {logoUrl && <img src={logoUrl} alt="Kebab Gatsu Logo" className="h-9" />}
        <h1>
          Kebab <br />
          Gatsu
        </h1>
      </Link>

      <div className="flex items-center gap-6 font-medium text-gray-700">
        <Link to="/" className=" transition">
          Home
        </Link>
        <Link to="/stock" className=" transition">
          Stock
        </Link>
      </div>
    </nav>
  );
}

export default Nav;
