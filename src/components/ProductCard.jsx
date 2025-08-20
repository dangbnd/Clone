import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} className="w-full h-48 object-cover"/>
      </Link>
      <div className="p-4">
        <h3 className="font-semibold">{product.title}</h3>
        <p className="text-gray-600">{product.price.toLocaleString()} đ</p>
      </div>
    </div>
  );
}