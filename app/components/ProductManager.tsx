'use client';

import { useEffect, useState } from 'react';
import { TextField, Typography } from '@mui/material';

import ProductForm from './ProductForm';
import ProductTable from './ProductTable';
import ProductList from './ProductList';

import type { Product } from '../data/products';

type Props = {
  initial: Product[];
};

export default function ProductManager({ initial }: Props) {
  const [items, setItems] = useState<Product[]>(initial);
  const [keyword, setKeyword] = useState('');

  // Mengubah judul tab berdasarkan jumlah produk
  useEffect(() => {
    document.title = `Produk (${items.length})`;
  }, [items.length]);

  // Menambahkan produk baru
  const tambah = (product: Omit<Product, 'id'>) => {
    setItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...product,
      },
    ]);
  };

  // Menghapus produk
  const hapus = (id: number) => {
    setItems((prev) =>
      prev.filter((p) => p.id !== id)
    );
  };

  // Pencarian produk berdasarkan nama
  const hasilCari = items.filter((p) =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );

  // Menghitung total nilai seluruh persediaan
  const totalNilaiStok = items.reduce(
    (total, p) => total + p.price * p.stock,
    0
  );

  return (
    <main className="mx-auto max-w-6xl p-6 flex flex-col gap-6">

      <div>
        <h1 className="text-3xl font-bold">
        Manajemen Produk
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola data produk, harga, dan persediaan.
        </p>
      </div>

      {/* Form tambah produk */}
      <ProductForm onAdd={tambah} />

      {/* Pencarian */}
      <section className="rounded-xl border bg-white p-5">
        <Typography variant="h6" className="mb-3">
          Pencarian Produk
        </Typography>

        <TextField
          label="Cari berdasarkan nama produk"
          placeholder="Contoh: Kopi Arabika"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          fullWidth
        />
      </section>

      {/* Total persediaan */}
      <section className="rounded-xl border bg-blue-50 p-5">
        <p className="text-gray-600">
          Total Nilai Persediaan
        </p>

        <p className="text-3xl font-bold text-blue-700">
         Rp {totalNilaiStok.toLocaleString('id-ID')}
        </p>

        <p className="text-sm text-gray-500 mt-1">
          Dihitung dari harga dikalikan stok seluruh produk.
        </p>
      </section>

      {/* Tabel produk */}
      <ProductTable
        items={hasilCari}
        onDelete={hapus}
      />

      {/* Daftar produk dan filter */}
      <section>
        <Typography variant="h6" className="mb-3">
          Tampilan Kartu Produk
        </Typography>

        <ProductList items={hasilCari} />
      </section>

    </main>
  );
}
