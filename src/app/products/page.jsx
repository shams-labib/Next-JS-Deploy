import ProductCard from "../components/ProductCard";

const dummyData = [
  {
    id: 1,
    title: "Product A",
    shortDesc: "Short A",
    price: 20,
    image: "/placeholder.png",
  },
  {
    id: 2,
    title: "Product B",
    shortDesc: "Short B",
    price: 40,
    image: "/placeholder.png",
  },
  {
    id: 3,
    title: "Product C",
    shortDesc: "Short C",
    price: 10,
    image: "/placeholder.png",
  },
];

export default function ProductsPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {dummyData.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
