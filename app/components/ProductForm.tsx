'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Button, TextField, Typography } from '@mui/material';
import type { Product } from '../data/products';

type Props = {
  onAdd: (product: Omit<Product, 'id'>) => void;
};

export default function ProductForm({ onAdd }: Props) {
  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    price: '',
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'name' || name === 'price') {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nama = form.name.trim();
    const harga = Number(form.price);

    const newErrors = {
      name: !nama ? 'Nama produk wajib diisi.' : '',
      price:
        !form.price.trim() || !Number.isFinite(harga) || harga < 1
          ? 'Harga harus minimal 1.'
          : '',
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.price) {
      return;
    }

    onAdd({
      name: nama,
      category: 'Lainnya',
      price: harga,
      stock: Number(form.stock || 0),
      description: '',
    });

    setForm({
      name: '',
      price: '',
      stock: '',
    });

    setErrors({
      name: '',
      price: '',
    });
  };

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <Typography variant="h6" className="mb-4">
        Tambah Produk
      </Typography>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 max-w-md"
      >
        <TextField
          label="Nama Produk"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={Boolean(errors.name)}
          helperText={errors.name || ' '}
          fullWidth
        />

        <TextField
          label="Harga"
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          error={Boolean(errors.price)}
          helperText={errors.price || ' '}
          fullWidth
        />

        <TextField
          label="Stok"
          name="stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
          fullWidth
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
        >
          Tambah Produk
        </Button>
      </form>
    </div>
  );
}
