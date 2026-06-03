"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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

export default function AdminDashboardPage() {
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [invoice, setInvoice] = useState("");
  const [service, setService] = useState("Cuci Setrika");
  const [weight, setWeight] = useState("");
  const [price, setPrice] = useState("");

  const [editingOrder, setEditingOrder] = useState<Order | null>(null);

  useEffect(() => {
    const isLogin = localStorage.getItem("adminLogin");

    if (isLogin !== "true") {
      router.push("/admin/login");
      return;
    }

    fetchOrders();
  }, [router]);

  const fetchOrders = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      alert("Gagal mengambil data: " + error.message);
      console.log("SUPABASE ERROR:", error);
      setOrders([]);
    } else {
      setOrders(data || []);
    }

    setLoading(false);
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setInvoice("");
    setService("Cuci Setrika");
    setWeight("");
    setPrice("");
    setEditingOrder(null);
  };

  const addOrder = async () => {
    if (!name || !phone || !invoice || !weight || !price) {
      alert("Lengkapi semua data pesanan dulu.");
      return;
    }

    const { error } = await supabase.from("orders").insert([
      {
        name,
        phone,
        invoice,
        service,
        status: "Diterima",
        weight,
        price,
      },
    ]);

    if (error) {
      alert("Gagal menambah pesanan: " + error.message);
      console.log("SUPABASE INSERT ERROR:", error);
      return;
    }

    resetForm();
    fetchOrders();
  };

  const startEditOrder = (order: Order) => {
    setEditingOrder(order);
    setName(order.name);
    setPhone(order.phone);
    setInvoice(order.invoice);
    setService(order.service);
    setWeight(order.weight);
    setPrice(order.price);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const updateOrder = async () => {
    if (!editingOrder) return;

    if (!name || !phone || !invoice || !weight || !price) {
      alert("Lengkapi semua data pesanan dulu.");
      return;
    }

    const { error } = await supabase
      .from("orders")
      .update({
        name,
        phone,
        invoice,
        service,
        weight,
        price,
      })
      .eq("id", editingOrder.id);

    if (error) {
      alert("Gagal mengubah pesanan: " + error.message);
      console.log("SUPABASE UPDATE ERROR:", error);
      return;
    }

    resetForm();
    fetchOrders();
  };

  const updateStatus = async (id: number, newStatus: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      alert("Gagal mengubah status: " + error.message);
      console.log("SUPABASE STATUS ERROR:", error);
      return;
    }

    fetchOrders();
  };

  const deleteOrder = async (id: number) => {
    const confirmDelete = confirm("Yakin mau hapus data ini?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("orders").delete().eq("id", id);

    if (error) {
      alert("Gagal menghapus pesanan: " + error.message);
      console.log("SUPABASE DELETE ERROR:", error);
      return;
    }

    if (editingOrder?.id === id) {
      resetForm();
    }

    fetchOrders();
  };

  const logout = () => {
    localStorage.removeItem("adminLogin");
    router.push("/admin/login");
  };

  const getStatusBadgeClass = (status: string) => {
    if (status === "Siap Diambil" || status === "Sudah Selesai") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Dalam Pengiriman") {
      return "bg-purple-100 text-purple-700";
    }

    if (status === "Diterima" || status === "Mengantri") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-blue-100 text-blue-700";
  };

  const processedOrders = orders.filter(
    (order) => order.status !== "Siap Diambil" && order.status !== "Sudah Selesai"
  ).length;

  const readyOrders = orders.filter(
    (order) => order.status === "Siap Diambil" || order.status === "Sudah Selesai"
  ).length;

  const filteredOrders = orders.filter((order) => {
    const keyword = search.toLowerCase();

    return (
      order.invoice.toLowerCase().includes(keyword) ||
      order.name.toLowerCase().includes(keyword) ||
      order.phone.toLowerCase().includes(keyword) ||
      order.service.toLowerCase().includes(keyword) ||
      order.status.toLowerCase().includes(keyword)
    );
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white p-6">
      <div className="max-w-6xl mx-auto">
        <nav className="flex justify-between items-center mb-8">
          <a href="/" className="flex items-center gap-3 font-bold text-blue-600">
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow">
              👕
            </div>
            Shuttle Laundry Admin
          </a>

          <div className="flex items-center gap-3">
            <a
              href="/tracking"
              className="hidden md:inline-block bg-white border border-blue-100 text-blue-600 px-5 py-2 rounded-xl font-semibold hover:bg-blue-50"
            >
              Lihat Tracking
            </a>

            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-semibold"
            >
              Logout
            </button>
          </div>
        </nav>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-blue-50">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
            <div>
              <p className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Dashboard Admin Laundry
              </p>

              <h1 className="text-4xl font-black text-gray-950">
                Kelola Pesanan Laundry
              </h1>

              <p className="text-gray-600 mt-2">
                Data pesanan sekarang tersimpan online di Supabase.
              </p>
            </div>

            <div className="text-6xl">🧺</div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
              <p className="text-gray-500">Total Order</p>
              <h2 className="text-3xl font-black text-blue-600">{orders.length}</h2>
            </div>

            <div className="bg-yellow-50 rounded-2xl p-5 border border-yellow-100">
              <p className="text-gray-500">Sedang Diproses</p>
              <h2 className="text-3xl font-black text-yellow-500">{processedOrders}</h2>
            </div>

            <div className="bg-green-50 rounded-2xl p-5 border border-green-100">
              <p className="text-gray-500">Selesai / Siap Diambil</p>
              <h2 className="text-3xl font-black text-green-600">{readyOrders}</h2>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow p-6 mb-8 border border-blue-50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {editingOrder ? "Edit Pesanan" : "Tambah Pesanan Baru"}
              </h2>
              <p className="text-gray-500">
                {editingOrder
                  ? "Ubah data pesanan lalu klik Simpan Perubahan."
                  : "Pesanan baru akan masuk ke database Supabase."}
              </p>
            </div>

            {editingOrder && (
              <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-bold">
                Mode Edit: {editingOrder.invoice}
              </span>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <input
              className="border border-blue-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Nama pelanggan"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="border border-blue-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Nomor WhatsApp"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <input
              className="border border-blue-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Invoice, contoh: SHL-003"
              value={invoice}
              onChange={(e) => setInvoice(e.target.value)}
            />

            <select
              className="border border-blue-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option>Cuci Setrika</option>
              <option>Cuci Kering</option>
              <option>Setrika Saja</option>
              <option>Express Laundry</option>
            </select>

            <input
              className="border border-blue-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Berat, contoh: 3 Kg"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />

            <input
              className="border border-blue-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Harga, contoh: Rp 21.000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <button
              onClick={editingOrder ? updateOrder : addOrder}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow"
            >
              {editingOrder ? "Simpan Perubahan" : "Tambah Pesanan"}
            </button>

            {editingOrder && (
              <button
                onClick={resetForm}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold"
              >
                Batal Edit
              </button>
            )}
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow overflow-hidden border border-blue-50">
          <div className="p-6 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Data Pesanan</h2>
              <p className="text-gray-500">
                Cari dan kelola semua pesanan laundry pelanggan.
              </p>
            </div>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari invoice, nama, HP, status..."
              className="w-full md:w-80 border border-blue-100 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left">Invoice</th>
                  <th className="p-4 text-left">Nama</th>
                  <th className="p-4 text-left">No HP</th>
                  <th className="p-4 text-left">Layanan</th>
                  <th className="p-4 text-left">Berat</th>
                  <th className="p-4 text-left">Harga</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-gray-500">
                      Mengambil data dari Supabase...
                    </td>
                  </tr>
                )}

                {!loading &&
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-blue-50">
                      <td className="p-4 font-bold text-blue-600">
                        {order.invoice}
                      </td>
                      <td className="p-4 text-gray-800">{order.name}</td>
                      <td className="p-4 text-gray-800">{order.phone}</td>
                      <td className="p-4 text-gray-800">{order.service}</td>
                      <td className="p-4 text-gray-800">{order.weight}</td>
                      <td className="p-4 text-gray-800">{order.price}</td>

                      <td className="p-4">
                        <div className="flex flex-col gap-2">
                          <span
                            className={`w-fit px-3 py-1 rounded-full text-xs font-bold ${getStatusBadgeClass(
                              order.status
                            )}`}
                          >
                            {order.status}
                          </span>

                          <select
                            value={order.status}
                            onChange={(e) => updateStatus(order.id, e.target.value)}
                            className="border rounded-xl px-3 py-2 bg-white text-gray-700"
                          >
                            {statusList.map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </select>
                        </div>
                      </td>

                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEditOrder(order)}
                            className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-xl font-semibold"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteOrder(order.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {!loading && filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-gray-500">
                      Data pesanan tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}