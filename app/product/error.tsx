'use client';

import { Alert, Button } from '@mui/material';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="p-8">
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={reset}>
            Coba Lagi
          </Button>
        }
      >
        Gagal memuat data produk dari API Laravel.
      </Alert>
    </main>
  );
}
