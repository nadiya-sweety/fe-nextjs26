export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  description?: string;
};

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
