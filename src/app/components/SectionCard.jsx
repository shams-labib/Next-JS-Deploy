export default function SectionCard({ title, desc }) {
  return (
    <div className="bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
