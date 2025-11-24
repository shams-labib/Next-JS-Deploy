export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-28 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to MyMarket</h1>
      <p className="text-lg mb-6">
        The best place to buy and sell your products
      </p>
      <a
        href="/products"
        className="px-6 py-3 bg-white text-blue-700 font-semibold rounded shadow"
      >
        Explore Products
      </a>
    </div>
  );
}
