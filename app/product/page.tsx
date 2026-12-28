import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import ProductManager from '../components/ProductManager';
import { getProducts } from '../lib/products';

export default async function ProductPage() {
  const result = await getProducts(1);

  return (
    <>
      <Navbar />

      <main className="w-full max-w-none px-6 py-6">
        <ProductManager
          initial={result.data}
          initialPage={result.meta.current_page}
          initialLastPage={result.meta.last_page}
          initialTotal={result.meta.total}
        />

        <div className="py-8">
          <BackButton />
        </div>
      </main>
    </>
  );
}
