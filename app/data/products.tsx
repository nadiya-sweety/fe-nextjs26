// Tipe data produk Pertemuan 11
export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  priceFormatted?: string;
  stock: number;
  description?: string;
};

// Data produk statis untuk halaman detail lama
export const products: Product[] = [
  {
    id: 1,
    name: "Kopi Arabika",
    category: "Minuman",
    price: 45000,
    stock: 20,
    description:
      "Kopi Arabika memiliki rasa yang halus dan aroma yang kompleks.",
  },
  {
    id: 2,
    name: "Teh Hijau",
    category: "Minuman",
    price: 25000,
    stock: 0,
    description:
      "Teh hijau merupakan minuman yang terbuat dari daun teh.",
  },
  {
    id: 3,
    name: "Gula Aren",
    category: "Bahan Pangan",
    price: 18000,
    stock: 50,
    description:
      "Gula aren memiliki rasa manis yang khas.",
  },
];

// Tipe data produk dari API Laravel Pertemuan 12
export type ApiProduct = {
  id: number;
  name: string;
  sku: string;
  harga: string;
  harga_formatted: string;
  stok: number;
  category: {
    id: number;
    name: string;
  } | null;
};

// Tipe response pagination API Laravel
export type Paginated<T> = {
  data: T[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};
