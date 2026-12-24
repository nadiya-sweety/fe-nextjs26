import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import ProductManager from '../components/ProductManager';
import { products } from '../data/products';

export default function ProductPage() {
  return (
    <>
      <Navbar />

      <ProductManager initial={products} />

      <div className="mx-auto max-w-6xl px-4 py-8">
        <BackButton />
      </div>
    </>
  );
}
