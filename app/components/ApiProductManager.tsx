'use client';

import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  CircularProgress,
  TextField,
} from '@mui/material';

import type { ApiProduct } from '../data/products';

type Props = {
  initialData: ApiProduct[];
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ApiProductManager({
  initialData,
}: Props) {
  const [items, setItems] = useState<ApiProduct[]>(initialData);
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let aktif = true;

    async function loadProducts() {
      try {
        if (!API_URL) {
          throw new Error('NEXT_PUBLIC_API_URL belum diatur.');
        }

        setLoading(true);
        setError('');

        const firstResponse = await fetch(
          `${API_URL}/products?page=1`
        );

        if (!firstResponse.ok) {
          throw new Error('Gagal mengambil data produk.');
        }

        const firstResult = await firstResponse.json();

        let semuaProduk: ApiProduct[] = firstResult.data;

        const jumlahHalaman = firstResult.meta.last_page;

        for (let i = 2; i <= jumlahHalaman; i++) {
          const response = await fetch(
            `${API_URL}/products?page=${i}`
          );

          if (!response.ok) {
            throw new Error('Gagal mengambil halaman produk.');
          }

          const result = await response.json();

          semuaProduk = [...semuaProduk, ...result.data];
        }

        if (aktif) {
          setItems(semuaProduk);
          setLastPage(Math.max(1, Math.ceil(semuaProduk.length / 10)));
        }
      } catch (err) {
        if (aktif) {
          setError(
            err instanceof Error
              ? err.message
              : 'Terjadi kesalahan.'
          );
        }
      } finally {
        if (aktif) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      aktif = false;
    };
  }, []);

  const hasilCari = items.filter((p) =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );

  const jumlahPerHalaman = 10;

  const hasilHalaman = hasilCari.slice(
    (page - 1) * jumlahPerHalaman,
    page * jumlahPerHalaman
  );

  const totalHalaman = Math.max(
    1,
    Math.ceil(hasilCari.length / jumlahPerHalaman)
  );

  useEffect(() => {
    setPage(1);
  }, [keyword]);

  return (
  <section className="w-full space-y-5">

      <div className="rounded-xl border bg-white p-5">
        <h2 className="text-xl font-semibold mb-3">
          Pencarian Produk
        </h2>

        <TextField
          fullWidth
          label="Cari nama produk"
          placeholder="Contoh: Bakso"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      {loading && (
        <div className="flex items-center gap-3">
          <CircularProgress size={24} />
          <p>Memuat data produk...</p>
        </div>
      )}

      {error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <>
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              Daftar Produk
            </h2>

            <span className="text-sm text-gray-500">
              Total: {hasilCari.length} produk
            </span>
          </div>

          <div className="w-full overflow-x-auto rounded-xl border">
              <table className="w-full text-left table-fixed">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">Nama</th>
                  <th className="p-3">SKU</th>
                  <th className="p-3">Kategori</th>
                  <th className="p-3">Harga</th>
                  <th className="p-3">Stok</th>
                </tr>
              </thead>

              <tbody>
                {hasilHalaman.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center">
                      Produk tidak ditemukan.
                    </td>
                  </tr>
                ) : (
                  hasilHalaman.map((p) => (
                    <tr key={p.id} className="border-t">
                      <td className="p-3">{p.name}</td>
                      <td className="p-3">{p.sku}</td>
                      <td className="p-3">
                        {p.category?.name ?? '-'}
                      </td>
                      <td className="p-3">
                        {p.harga_formatted}
                      </td>
                      <td className="p-3">{p.stok}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outlined"
              disabled={page <= 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Sebelumnya
            </Button>

            <span>
              Halaman {page} dari {totalHalaman}
            </span>

            <Button
              variant="outlined"
              disabled={page >= totalHalaman}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Berikutnya
            </Button>
          </div>
        </>
      )}
    </section>
  );
}