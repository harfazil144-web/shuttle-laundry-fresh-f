export default function HomePage() {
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
          <a
            href="/tracking"
            className="hidden sm:inline-block text-gray-600 hover:text-blue-600 font-semibold"
          >
            Tracking
          </a>

          <a
            href="/admin/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-semibold shadow"
          >
            Admin
          </a>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-6 py-20 md:py-28 text-center">
        <p className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
          Laundry Service Management
        </p>

        <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight mb-6">
          Track Your Laundry in Real-Time
        </h1>

        <p className="text-xl text-blue-600 font-bold mb-4">
          Membuat Hidupmu Lebih Bersih, Rapih, dan Efisien
        </p>

        <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
          Shuttle Laundry membantu pelanggan mengecek status laundry secara
          mudah, cepat, dan transparan. Admin juga bisa mengelola pesanan
          laundry dalam satu dashboard modern.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="/tracking"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg text-center"
          >
            Track Laundry
          </a>

          <a
            href="/admin/login"
            className="bg-white hover:bg-blue-50 text-blue-600 px-8 py-4 rounded-2xl font-bold border border-blue-100 shadow text-center"
          >
            Login Admin
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-12 max-w-xl mx-auto">
          <div className="bg-white rounded-2xl p-4 shadow border border-blue-50">
            <h3 className="text-2xl font-black text-blue-600">24/7</h3>
            <p className="text-sm text-gray-500">Tracking online</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow border border-blue-50">
            <h3 className="text-2xl font-black text-blue-600">Real</h3>
            <p className="text-sm text-gray-500">Update status</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow border border-blue-50">
            <h3 className="text-2xl font-black text-blue-600">Clean</h3>
            <p className="text-sm text-gray-500">Modern system</p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <p className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Fitur Utama
          </p>

          <h2 className="text-4xl font-black text-gray-950">
            Sistem Laundry yang Simpel dan Modern
          </h2>

          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Website ini dibuat agar pelanggan dan admin bisa lebih mudah
            memantau proses laundry dari awal sampai selesai.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow border border-blue-50">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-5">
              📍
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">
              Tracking Real-Time
            </h3>
            <p className="text-gray-600">
              Pelanggan cukup memasukkan nomor invoice untuk melihat status laundry.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow border border-blue-50">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-5">
              🧾
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">
              CRUD Pesanan
            </h3>
            <p className="text-gray-600">
              Admin bisa menambah, mengedit, menghapus, dan mengubah status pesanan.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow border border-blue-50">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-5">
              ⚡
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">
              Cepat dan Efisien
            </h3>
            <p className="text-gray-600">
              Tampilan ringan, mudah digunakan, dan cocok untuk kebutuhan laundry modern.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}