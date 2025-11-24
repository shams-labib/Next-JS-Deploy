export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto mt-20 bg-blue-300 p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

      <button className="w-full py-2 bg-red-600 text-white rounded mb-4">
        Login with Google
      </button>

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

      <button className="w-full bg-blue-600 text-white py-2 rounded">
        Login
      </button>
    </div>
  );
}
