'use client';

import { useState } from 'react';
import { Button } from '@mui/material';

export default function QtyCounter() {
  const [qty, setQty] = useState<number>(1);

  return (
    <div className="flex items-center gap-3">

      <Button
        variant="outlined"
        onClick={() => setQty((prev) => Math.max(1, prev - 1))}
      >
        -
      </Button>

      <span className="font-semibold">
        {qty}
      </span>

      <Button
        variant="outlined"
        onClick={() => setQty((prev) => prev + 1)}
      >
        +
      </Button>

    </div>
  );
}
