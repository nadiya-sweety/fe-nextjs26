import Link from 'next/link';
import Jam from './Jam';

export default function Navbar() {
  return (
    <header className="w-full bg-white shadow-md">
      <nav className="w-full px-6 md:px-10 lg:px-12 py-4 flex flex-wrap justify-between items-center gap-4">

        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-blue-700">
          Manajemen Produk
        </Link>

        {/* Menu Navigasi */}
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