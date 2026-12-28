import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
import BackButton from '../../components/BackButton';
import { getProduct } from '../../lib/products';

export default async function DetailProduct({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const produk = await getProduct(Number(id));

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
            SKU: {produk.sku}
          </p>

          <p className="mt-4">
            ID Kategori: {produk.category_id ?? '-'}
          </p>

          <p>
            Harga: Rp{' '}
            {Number(produk.harga).toLocaleString('id-ID')}
          </p>

          <p>
            Stok: {produk.stok}
          </p>

          <p className="mt-2 font-semibold">
            Status: {produk.stok > 0 ? 'Tersedia' : 'Habis'}
          </p>

          <div className="mt-6">
            <BackButton />
          </div>
        </div>
      </main>
    </>
  );
}
