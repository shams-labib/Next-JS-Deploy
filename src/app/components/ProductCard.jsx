import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
      <h3 className="text-lg font-bold mt-3">{product.title}</h3>
      <p className="text-gray-500 line-clamp-2">{product.shortDesc}</p>
      <p className="text-blue-600 font-semibold mt-2">${product.price}</p>

      <Link
        href={`/products/${product.id}`}
        className="block text-center bg-blue-600 text-white px-4 py-2 mt-4 rounded"
      >
        Details
      </Link>
    </div>
  );
}
