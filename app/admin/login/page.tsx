"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const login = () => {
    if (username === "admin" && password === "shuttle123") {
      localStorage.setItem("adminLogin", "true");
      router.push("/admin/dashboard");
    } else {
      setError("Username atau password salah.");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-6">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">
        <section className="hidden md:block">
          <a href="/" className="flex items-center gap-3 font-bold text-blue-600 mb-8">
            <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center shadow">
              👕
            </div>
            Shuttle Laundry
          </a>

          <p className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            Admin Area
          </p>

          <h1 className="text-5xl font-black text-gray-950 leading-tight mb-5">
            Kelola Laundry dengan Lebih Mudah
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed max-w-md">
            Masuk ke dashboard untuk menambahkan pesanan, mengubah status laundry,
            dan membantu pelanggan melakukan tracking secara real-time.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
            <div className="bg-white rounded-2xl p-4 shadow border border-blue-50">
              <div className="text-3xl mb-2">🧺</div>
              <p className="font-bold text-gray-900">Order</p>
              <p className="text-sm text-gray-500">Kelola pesanan</p>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow border border-blue-50">
              <div className="text-3xl mb-2">📍</div>
              <p className="font-bold text-gray-900">Tracking</p>
              <p className="text-sm text-gray-500">Pantau status</p>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow border border-blue-50">
              <div className="text-3xl mb-2">⚡</div>
              <p className="font-bold text-gray-900">Cepat</p>
              <p className="text-sm text-gray-500">Update instan</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-2xl p-8 border border-blue-50">
          <div className="md:hidden mb-8">
            <a href="/" className="flex items-center gap-3 font-bold text-blue-600">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow">
                👕
              </div>
              Shuttle Laundry
            </a>
          </div>

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto text-3xl shadow-lg mb-4">
              🔐
            </div>

            <h2 className="text-3xl font-black text-gray-950">
              Login Admin
            </h2>

            <p className="text-gray-500 mt-2">
              Masuk untuk mengelola pesanan laundry.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Username
              </label>
              <input
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                placeholder="Masukkan username"
                className="w-full border border-blue-100 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      login();
                    }
                  }}
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  className="w-full border border-blue-100 rounded-2xl px-5 py-4 pr-24 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-blue-600"
                >
                  {showPassword ? "Sembunyi" : "Lihat"}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 rounded-2xl px-5 py-4 font-semibold">
                {error}
              </div>
            )}

            <button
              onClick={login}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold shadow-lg"
            >
              Masuk Dashboard
            </button>
          </div>



          <a
            href="/"
            className="block text-center mt-6 text-gray-500 hover:text-blue-600 font-medium"
          >
            Kembali ke Homepage
          </a>
        </section>
      </div>
    </main>
  );
}