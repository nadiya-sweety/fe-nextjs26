import { CircularProgress } from '@mui/material';

export default function Loading() {
  return (
    <main className="flex min-h-64 flex-col items-center justify-center gap-4 p-8">
      <CircularProgress />
      <p className="text-lg font-semibold">
        Memuat data produk...
      </p>
    </main>
  );
}
