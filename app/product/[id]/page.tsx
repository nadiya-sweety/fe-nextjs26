import { notFound } from 'next/navigation';
import { products } from '../../data/products';
import Navbar from '../../components/Navbar';
import BackButton from '../../components/BackButton';

export default async function DetailProduct({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const produk = products.find(
    (p) => p.id === Number(id)
  );

  if (!produk) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="max-w-4xl mx-auto p-8">
        <div className="rounded-xl border bg-white p-6 shadow-sm">

          <h1 className="text-2xl font-bold">
            {produk.name}
          </h1>

          <p className="mt-3 text-gray-600">
            {produk.description}
          </p>

          <p className="mt-4">
            Kategori: {produk.category}
          </p>

          <p>
            Harga: Rp {produk.price.toLocaleString('id-ID')}
          </p>

          <p>
            Stok: {produk.stock}
          </p>

          <p className="mt-2 font-semibold">
            Status: {produk.stock > 0 ? 'Tersedia' : 'Habis'}
          </p>

          <div className="mt-6">
            <BackButton />
          </div>

        </div>
      </main>
    </>
  );
}
