'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  Alert,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from '@mui/material';

import ProductForm from './ProductForm';
import ProductTable from './ProductTable';
import ProductList from './ProductList';

import type {
  ApiProduct,
  Paginated,
  Product,
} from '../data/products';

type Props = {
  initial: ApiProduct[];
  initialPage: number;
  initialLastPage: number;
  initialTotal: number;
};

function ubahKeProduct(data: ApiProduct[]): Product[] {
  return data.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category?.name ?? 'Lainnya',
    price: Number(item.harga),
    priceFormatted: item.harga_formatted,
    stock: item.stok,
    description: `SKU: ${item.sku}`,
  }));
}

export default function ProductManager({
  initial,
  initialPage,
  initialLastPage,
  initialTotal,
}: Props) {
  const [items, setItems] = useState<Product[]>(() =>
    ubahKeProduct(initial)
  );

  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(initialPage);
  const [lastPage, setLastPage] = useState(initialLastPage);
  const [totalProduk, setTotalProduk] = useState(initialTotal);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = `Produk (${totalProduk})`;
  }, [totalProduk]);

  async function ambilProduk(nomorHalaman: number) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      setError('NEXT_PUBLIC_API_URL belum dikonfigurasi.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({
        page: String(nomorHalaman),
      });

      if (keyword.trim()) {
        params.set('search', keyword.trim());
      }

      const response = await fetch(
        `${apiUrl}/products?${params.toString()}`,
        {
          headers: {
            Accept: 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error('Gagal mengambil data produk dari API Laravel.');
      }

      const hasil: Paginated<ApiProduct> = await response.json();

      setItems(ubahKeProduct(hasil.data));
      setPage(hasil.meta.current_page);
      setLastPage(hasil.meta.last_page);
      setTotalProduk(hasil.meta.total);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengambil data.'
      );
    } finally {
      setLoading(false);
    }
  }

  function cariProduk(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    ambilProduk(1);
  }

  const tambah = (product: Omit<Product, 'id'>) => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), ...product },
    ]);
    setTotalProduk((prev) => prev + 1);
  };

  const hapus = (id: number) => {
    setItems((prev) => prev.filter((produk) => produk.id !== id));
    setTotalProduk((prev) => Math.max(0, prev - 1));
  };

  const totalNilaiStok = items.reduce(
    (total, produk) => total + produk.price * produk.stock,
    0
  );

  return (
    <section className="w-full flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">
          Manajemen Produk
        </h1>
        <p className="mt-2 text-gray-500">
          Kelola data produk, harga, dan persediaan dari API Laravel.
        </p>
      </div>

      {error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      <ProductForm onAdd={tambah} />

      <section className="rounded-xl border bg-white p-5">
        <Typography variant="h6" className="mb-3">
          Pencarian Produk
        </Typography>

        <form
          onSubmit={cariProduk}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <TextField
            label="Cari berdasarkan nama produk"
            placeholder="Contoh: kopi"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
          >
            Cari
          </Button>
        </form>
      </section>

      {loading && (
        <div className="flex items-center gap-3">
          <CircularProgress size={24} />
          <p>Memuat data produk...</p>
        </div>
      )}

      <section className="rounded-xl border bg-blue-50 p-5">
        <p className="text-gray-600">
          Total Nilai Persediaan Halaman Ini
        </p>
        <p className="text-3xl font-bold text-blue-700">
          Rp {totalNilaiStok.toLocaleString('id-ID')}
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Dihitung dari harga dikalikan stok produk pada halaman yang sedang ditampilkan.
        </p>
      </section>

      <ProductTable
        items={items}
        onDelete={hapus}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Typography variant="body2">
          Halaman {page} dari {lastPage} ({totalProduk} produk)
        </Typography>

        <div className="flex gap-2">
          <Button
            variant="outlined"
            disabled={loading || page <= 1}
            onClick={() => ambilProduk(page - 1)}
          >
            Sebelumnya
          </Button>

          <Button
            variant="contained"
            disabled={loading || page >= lastPage}
            onClick={() => ambilProduk(page + 1)}
          >
            Berikutnya
          </Button>
        </div>
      </div>

      <section>
        <Typography variant="h6" className="mb-3">
          Tampilan Kartu Produk
        </Typography>
        <ProductList items={items} />
      </section>
    </section>
  );
}
