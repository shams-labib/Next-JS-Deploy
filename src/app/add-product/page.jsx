"use client";
import { useForm } from "react-hook-form";

export default function AddProductPage() {
  const { register, handleSubmit } = useForm();

  return (
    <div className="max-w-xl mx-auto py-12 px-4 bg-blue-400 shadow rounded">
      <h1 className="text-3xl font-bold mb-6">Add Product</h1>

      <form className="space-y-3">
        <input
          {...register("title")}
          placeholder="Title"
          className="w-full border p-2 rounded"
        />
        <input
          {...register("shortDesc")}
          placeholder="Short Description"
          className="w-full border p-2 rounded"
        />
        <textarea
          {...register("fullDesc")}
          placeholder="Full Description"
          className="w-full border p-2 rounded"
        />
        <input
          {...register("price")}
          placeholder="Price"
          className="w-full border p-2 rounded"
        />
        <input
          {...register("image")}
          placeholder="Image URL"
          className="w-full border p-2 rounded"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
