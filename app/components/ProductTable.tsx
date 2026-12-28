"use client";

import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import type { Product } from "../data/products";

type Props = {
  items: Product[];
  onDelete: (id: number) => void;
};

export default function ProductTable({ items, onDelete }: Props) {
  return (
    <div>
      <Typography variant="h6" className="mb-3">
        Daftar Produk
      </Typography>

      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nama Produk</TableCell>
              <TableCell>Kategori</TableCell>
              <TableCell align="right">Harga</TableCell>
              <TableCell align="right">Stok</TableCell>
              <TableCell align="center">Status</TableCell>
              <TableCell align="center">Aksi</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Tidak ada produk ditemukan.
                </TableCell>
              </TableRow>
            ) : (
              items.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.category}</TableCell>

                  <TableCell align="right">
                    {p.priceFormatted ??
                      `Rp ${p.price.toLocaleString("id-ID")}`}
                  </TableCell>

                  <TableCell align="right">{p.stock}</TableCell>

                  <TableCell align="center">
                    {p.stock > 0 ? "Tersedia" : "Habis"}
                  </TableCell>

                  <TableCell align="center">
                    <Button
                      color="error"
                      size="small"
                      onClick={() => onDelete(p.id)}
                    >
                      Hapus
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
