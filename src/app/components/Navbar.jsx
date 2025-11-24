"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-500 shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="font-bold text-xl">
          MyMarket
        </Link>

        <div className="hidden md:flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/add-product">Add Product</Link>
          <Link href="/manage-products">Manage Products</Link>
        </div>

        <div className="flex gap-4">
          <Link
            href="/login"
            className="px-4 py-1 bg-blue-600 text-white rounded"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-1 bg-green-600 text-white rounded"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}
