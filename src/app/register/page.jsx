export default function RegisterPage() {
  return (
    <div className="max-w-md mx-auto mt-20 bg-blue-300 p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

      <input
        type="text"
        placeholder="Name"
        className="w-full border p-2 rounded mb-3"
      />
      <input
        type="email"
        placeholder="Email"
        className="w-full border p-2 rounded mb-3"
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full border p-2 rounded mb-3"
      />

      <button className="w-full bg-green-600 text-white py-2 rounded">
        Create Account
      </button>
    </div>
  );
}
