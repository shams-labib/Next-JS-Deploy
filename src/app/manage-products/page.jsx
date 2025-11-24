export default function ManageProducts() {
  const items = [
    { id: 1, title: "Product A", price: 30 },
    { id: 2, title: "Product B", price: 40 },
  ];

  return (
    <div className="max-w-5xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">Manage Products</h1>

      <table className="w-full bg-gray-900 rounded shadow">
        <thead className="bg-blue-400">
          <tr>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id} className="border-b">
              <td className="p-3">{p.title}</td>
              <td className="p-3">${p.price}</td>
              <td className="p-3 flex gap-3">
                <a href={`/products/${p.id}`} className="text-blue-600">
                  View
                </a>
                <button className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
