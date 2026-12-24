'use client';

import { useEffect, useState } from 'react';

export default function Jam() {
  const [waktu, setWaktu] = useState('');

  useEffect(() => {
    const updateWaktu = () => {
      setWaktu(new Date().toLocaleTimeString('id-ID'));
    };

    updateWaktu();

    const id = setInterval(updateWaktu, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <span className="text-sm font-medium text-gray-600">
      {waktu}
    </span>
  );
}
