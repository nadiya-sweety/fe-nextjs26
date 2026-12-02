import React from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  return (
    <main className="p-8">
      <div className="grid gap-4">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            category={p.category}
            price={p.price}
            stock={p.stock}
            description={p?.description || ""}
          />
        ))}
      </div>
    </main>
  );
}
