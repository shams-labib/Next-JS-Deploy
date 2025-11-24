export default function ProductDetailsPage({ params }) {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-3xl font-bold mt-6">Product Title {params.id}</h1>
      <p className="text-gray-600 mt-2">
        Full description goes here. This is the product details page.
      </p>

      <p className="text-blue-600 font-bold text-xl mt-4">$50</p>

      <a
        href="/products"
        className="inline-block mt-6 bg-gray-800 text-white px-4 py-2 rounded"
      >
        Back
      </a>
    </div>
  );
}
