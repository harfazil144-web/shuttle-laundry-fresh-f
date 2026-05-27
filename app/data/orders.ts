export type Order = {
  id: number;
  name: string;
  phone: string;
  invoice: string;
  service: string;
  status: string;
  weight: string;
  price: string;
};

export const defaultOrders: Order[] = [
  {
    id: 1,
    name: "Andi Saputra",
    phone: "081234567890",
    invoice: "SHL-001",
    service: "Cuci Setrika",
    status: "Sedang Dicuci",
    weight: "3 Kg",
    price: "Rp 21.000",
  },
  {
    id: 2,
    name: "Citra Dewi",
    phone: "082134567890",
    invoice: "SHL-002",
    service: "Express Laundry",
    status: "Siap Diambil",
    weight: "2 Kg",
    price: "Rp 20.000",
  },
];

export const statusList = [
  "Diterima",
  "Mengantri",
  "Sedang Dicuci",
  "Sedang Dikeringkan",
  "Sedang Disetrika",
  "Sedang Dilipat",
  "Sudah Selesai",
  "Siap Diambil",
  "Dalam Pengiriman",
];