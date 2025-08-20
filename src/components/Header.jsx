import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cart } = useCart();

  return (
    <header className="shadow bg-white fixed w-full z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-yellow-600">
          BreadSalt
        </Link>

        {/* Navigation */}
        <nav className="space-x-6 flex items-center font-medium">
          <Link to="/" className="hover:text-yellow-600 transition">Trang chủ</Link>
          <Link to="/menu" className="hover:text-yellow-600 transition">Menu</Link>
          <Link to="/store" className="hover:text-yellow-600 transition">Cửa hàng</Link>
          <Link to="/blog" className="hover:text-yellow-600 transition">Blog</Link>
          <Link to="/about" className="hover:text-yellow-600 transition">Giới thiệu</Link>
          <Link to="/contact" className="hover:text-yellow-600 transition">Liên hệ</Link>

          {/* Cart */}
          <Link to="/cart" className="ml-6 flex items-center gap-1 hover:text-yellow-600 transition">
            🛒 <span className="font-semibold">{cart.length}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
