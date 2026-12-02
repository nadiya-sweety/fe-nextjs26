import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Manajemen Produk
        </Link>

        <div className="flex gap-6">
          <Link href="/" className="hover:text-blue-600">
            Beranda
          </Link>

          <Link href="/product" className="hover:text-blue-600">
            Produk
          </Link>
        </div>
      </nav>
    </header>
  );
}
