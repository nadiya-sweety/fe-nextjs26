import React from "react";

export default function ProductCard({
  name,
  price,
  stock,
  description,
  category,
}: {
  name: string;
  price: number;
  stock: number;
  description?: string;
  category?: string;
}) {
  return (
    <div className="border rounded p-4">
      <div className="flex items-center gap-2">
        <h3 className="font-bold">{name}</h3>

        {stock === 0 && (
          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
            Habis
          </span>
        )}
      </div>

      {category && (
        <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
          {category}
        </span>
      )}

      <p className="mt-2">{description}</p>
      <p>Rp {price.toLocaleString("id-ID")}</p>
      <p>Stok: {stock}</p>
    </div>
  );
}
