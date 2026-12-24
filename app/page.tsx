import Navbar from './components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="p-8 text-center">
        <h1 className="text-3xl font-bold">
          Selamat Datang di Manajemen Produk
        </h1>

        <p className="mt-3 text-gray-600">
          Aplikasi sederhana untuk menampilkan informasi produk.
        </p>
      </main>
    </>
  );
}
