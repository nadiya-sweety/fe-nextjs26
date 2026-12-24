'use client';

import {
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
} from '@mui/material';

import Link from 'next/link';

export default function ProductCard({
  id,
  name,
  price,
  stock,
  description,
  category,
}: {
  id?: string | number;
  name: string;
  price: number;
  stock: number;
  description?: string;
  category?: string;
}) {
  return (
    <Card variant="outlined">
      <CardContent className="flex flex-col gap-2">

        <Typography variant="h6">
          {name}
        </Typography>

        {category && (
          <Typography variant="body2" color="text.secondary">
            {category}
          </Typography>
        )}

        <Typography>
          Rp {price.toLocaleString('id-ID')}
        </Typography>

        {description && (
          <Typography variant="body2">
            {description}
          </Typography>
        )}

        <Chip
          size="small"
          className="w-fit"
          label={stock > 0 ? `Stok: ${stock}` : 'Habis'}
          color={stock > 0 ? 'success' : 'error'}
        />

        {id !== undefined && (
          <Button
            component={Link}
            href={`/product/${id}`}
            variant="contained"
            size="small"
          >
            Detail
          </Button>
        )}

      </CardContent>
    </Card>
  );
}
