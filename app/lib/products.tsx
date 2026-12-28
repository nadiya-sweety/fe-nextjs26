import type {
  ApiProduct,
  Paginated,
} from '../data/products';

const API_URL = process.env.API_URL;

export async function getProducts(
  page: number = 1
): Promise<Paginated<ApiProduct>> {
  if (!API_URL) {
    throw new Error('API_URL belum dikonfigurasi.');
  }

  const response = await fetch(
    `${API_URL}/products?page=${page}`,
    {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error('Gagal mengambil data produk dari API Laravel.');
  }

  return response.json();
}

export type ApiProductDetail = {
  id: number;
  name: string;
  sku: string;
  harga: string;
  stok: number;
  category_id: number | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export async function getProduct(
  id: number
): Promise<ApiProductDetail | null> {
  if (!API_URL) {
    throw new Error('API_URL belum dikonfigurasi.');
  }

  const response = await fetch(
    `${API_URL}/products/${id}`,
    {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
      },
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Gagal mengambil detail produk dari API Laravel.');
  }

  return response.json();
}
