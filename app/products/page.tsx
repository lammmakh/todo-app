"use client";

import axios from "axios";
import { FormEvent, useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
};

export default function ProductsPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState("");
  const [products, setProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedToken = localStorage.getItem("token");

    if (savedToken) {
      setToken(savedToken);
      getProducts(savedToken);
    }
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "https://localhost:7222/api/Auth/login",
        {
          email,
          password,
        }
      );

      const newToken = response.data.token;

      localStorage.setItem("token", newToken);
      setToken(newToken);

      await getProducts(newToken);
    } catch {
      setError("Email or password is incorrect");
    } finally {
      setLoading(false);
    }
  }

  async function getProducts(jwtToken: string) {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://localhost:7222/api/Product",
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        }
      );

      setProducts(response.data);
    } catch {
      setError("Unable to load products");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setToken("");
    setProducts([]);
    setEmail("");
    setPassword("");
  }

  if (!token) {
    return (
      <main className="min-h-screen bg-gray-100 px-4 py-10">
        <form
          onSubmit={login}
          className="mx-auto max-w-md rounded-xl bg-white p-6 shadow"
        >
          <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
            Login
          </h1>

          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            required
            className="mb-4 w-full rounded-lg border px-4 py-2 text-black"
          />

          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            required
            className="mb-4 w-full rounded-lg border px-4 py-2 text-black"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {error && (
            <p className="mt-4 text-center text-red-600">{error}</p>
          )}
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">
            Products
          </h1>

          <button
            onClick={logout}
            className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {loading && (
          <p className="text-center text-blue-600">
            Loading products...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600">{error}</p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="text-center text-gray-500">
            No products found
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-gray-200 text-gray-800">
                  <th className="border p-3">ID</th>
                  <th className="border p-3">Name</th>
                  <th className="border p-3">Description</th>
                  <th className="border p-3">Price</th>
                  <th className="border p-3">Quantity</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="text-gray-800">
                    <td className="border p-3">{product.id}</td>
                    <td className="border p-3">{product.name}</td>
                    <td className="border p-3">
                      {product.description || "No description"}
                    </td>
                    <td className="border p-3">{product.price}</td>
                    <td className="border p-3">{product.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}