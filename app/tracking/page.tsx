"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { statusList } from "@/app/data/orders";

type Order = {
  id: number;
  name: string;
  phone: string;
  invoice: string;
  service: string;
  status: string;
  weight: string;
  price: string;
};

export default function TrackingPage() {
  const [invoice, setInvoice] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTrack = async () => {
    if (!invoice) {
      alert("Masukkan nomor invoice dulu.");
      return;
    }

    setLoading(true);
    setOrder(null);
    setNotFound(false);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .ilike("invoice", invoice)
      .single();

    if (error || !data) {
      setOrder(null);
      setNotFound(true);
    } else {
      setOrder(data);
      setNotFound(false);
    }

    setLoading(false);
  };

  const currentStatusIndex = order
    ? statusList.findIndex((status) => status === order.status)
    : -1;

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white">
      <nav className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
        <a href="/" className="flex items-center gap-3 font-bold text-blue-600">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow">
            👕
          </div>
          Shuttle Laundry
        </a>

        <div className="flex items-center gap-3">
          <a href="/" className="text-gray-600 hover:text-blue-600 font-semibold">
            Home
          </a>

          <a
            href="/admin/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-semibold shadow"
          >
            Admin
          </a>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-6 py-14">
        <div className="text-center mb-10">
          <p className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Laundry Tracking
          </p>

          <h1 className="text-4xl md:text-5xl font-black text-gray-950 mb-4">
            Track Your Laundry in Real-Time
          </h1>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Masukkan nomor invoice untuk melihat status terbaru pesanan laundry kamu.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-blue-50 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              value={invoice}
              onChange={(e) => {
                setInvoice(e.target.value);
                setNotFound(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleTrack();
                }
              }}
              placeholder="Masukkan invoice, contoh: SHL-001"
              className="flex-1 border border-blue-100 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            />

            <button
              onClick={handleTrack}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-8 py-4 rounded-2xl font-bold shadow"
            >
              {loading ? "Mencari..." : "Cek Status"}
            </button>
          </div>
        </div>

        {notFound && (
          <div className="bg-red-50 border border-red-100 text-red-600 rounded-2xl p-5 text-center font-semibold mb-8">
            Pesanan tidak ditemukan. Periksa kembali nomor invoice kamu.
          </div>
        )}

        {!order && !notFound && (
          <div className="grid md:grid-cols-3 gap-5">
            <div className="bg-white rounded-3xl p-6 shadow border border-blue-50">
              <div className="text-4xl mb-4">🧾</div>
              <h3 className="text-xl font-black text-gray-900 mb-2">
                Masukkan Invoice
              </h3>
              <p className="text-gray-600">
                Gunakan nomor invoice yang diberikan oleh admin laundry.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow border border-blue-50">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-xl font-black text-gray-900 mb-2">
                Cek Status
              </h3>
              <p className="text-gray-600">
                Status laundry akan muncul sesuai data dari database Supabase.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow border border-blue-50">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-black text-gray-900 mb-2">
                Ambil Laundry
              </h3>
              <p className="text-gray-600">
                Kalau status sudah siap diambil, pelanggan bisa datang mengambil laundry.
              </p>
            </div>
          </div>
        )}

        {order && (
          <div className="grid lg:grid-cols-3 gap-6">
            <section className="lg:col-span-1 bg-white rounded-3xl shadow-xl p-6 border border-blue-50 h-fit">
              <p className="text-gray-500 mb-1">Invoice</p>

              <h2 className="text-3xl font-black text-blue-600 mb-4">
                {order.invoice}
              </h2>

              <div className="bg-blue-100 text-blue-700 px-5 py-3 rounded-2xl font-bold w-fit mb-6">
                {order.status}
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-500 text-sm">Nama Pelanggan</p>
                  <p className="font-bold text-gray-900">{order.name}</p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Nomor HP</p>
                  <p className="font-bold text-gray-900">{order.phone}</p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Layanan</p>
                  <p className="font-bold text-gray-900">{order.service}</p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Berat</p>
                  <p className="font-bold text-gray-900">{order.weight}</p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Harga</p>
                  <p className="font-bold text-gray-900">{order.price}</p>
                </div>
              </div>
            </section>

            <section className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-6 border border-blue-50">
              <h3 className="text-2xl font-black text-gray-900 mb-6">
                Status Timeline
              </h3>

              <div className="space-y-5">
                {statusList.map((status, index) => {
                  const isActive = index <= currentStatusIndex;
                  const isCurrent = index === currentStatusIndex;

                  return (
                    <div key={status} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                            isActive
                              ? "bg-blue-600 text-white"
                              : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {isActive ? "✓" : index + 1}
                        </div>

                        {index !== statusList.length - 1 && (
                          <div
                            className={`w-1 h-10 ${
                              isActive ? "bg-blue-600" : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>

                      <div className="pb-3">
                        <h4
                          className={`font-bold ${
                            isActive ? "text-blue-700" : "text-gray-500"
                          }`}
                        >
                          {status}
                        </h4>

                        <p className="text-gray-500 text-sm">
                          {isCurrent
                            ? "Pesanan sedang berada di tahap ini."
                            : isActive
                            ? "Tahap ini sudah selesai diproses."
                            : "Menunggu proses berikutnya."}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </section>
    </main>
  );
}