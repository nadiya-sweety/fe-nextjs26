'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';
import { FormControlLabel, Switch } from '@mui/material';
import type { Product } from '../data/products';

type Props = {
  items: Product[];
};

export default function ProductList({ items }: Props) {
  const [hanya, setHanya] = useState(false);

  const tampil = hanya
    ? items.filter((p) => p.stock > 0)
    : items;

  return (
    <div className="flex flex-col gap-4">
      <FormControlLabel
        label="Hanya tampilkan produk yang tersedia"
        control={
          <Switch
            checked={hanya}
            onChange={(e) => setHanya(e.target.checked)}
          />
        }
      />

      {tampil.length === 0 && (
        <p className="text-gray-500">
          Tidak ada produk tersedia.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {tampil.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
