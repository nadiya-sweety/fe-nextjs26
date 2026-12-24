import Link from 'next/link';
import Jam from './Jam';

export default function Navbar() {
  return (
    <header className="bg-white shadow-md">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap justify-between items-center gap-4">

        <Link href="/" className="text-xl font-bold text-blue-700">
          Manajemen Produk
        </Link>

        <div className="flex flex-wrap items-center gap-5">

          <Link href="/" className="hover:text-blue-600">
            Beranda
          </Link>

          <Link href="/product" className="hover:text-blue-600">
            Produk
          </Link>

          <Link href="/check-out" className="hover:text-blue-600">
            Checkout
          </Link>

          <div className="border-l pl-4">
            <Jam />
          </div>

        </div>
      </nav>
    </header>
  );
}
