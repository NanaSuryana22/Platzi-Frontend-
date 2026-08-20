'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Cookies from 'js-cookie';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: { name: string };
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;

  const [isAuth, setIsAuth] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setIsAuth(!!Cookies.get('token'));
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const fetchProducts = useCallback(async () => {
    const offset = (page - 1) * limit;
    let url = `https://api.escuelajs.co/api/v1/products?offset=${offset}&limit=${limit}`;
    
    if (debouncedSearch) url += `&title=${debouncedSearch}`;

    const res = await fetch(url);
    const data = await res.json();
    setProducts(data);
  }, [page, debouncedSearch]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleLogout = () => {
    Cookies.remove('token');
    setIsAuth(false);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Daftar Produk</h1>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Cari nama produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded py-2 px-4 shadow-sm"
          />
          {isMounted ? (
            isAuth ? (
              <div className="flex gap-2">
                <Link href="/add" className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded font-medium">
                  + Tambah Produk
                </Link>
                <button 
                  onClick={handleLogout} 
                  className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded font-medium">
                Login
              </Link>
            )
          ) : (
            <div className="w-24 h-10"></div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg overflow-hidden shadow-lg bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={product.images[0]?.replace(/[\[\]"]/g, '') || 'https://via.placeholder.com/150'} 
              alt={product.title} 
              className="w-full h-48 object-cover" 
            />
            <div className="p-4">
              <span className="text-xs font-semibold text-blue-500">{product.category.name}</span>
              <h3 className="font-bold text-lg leading-tight mt-1 truncate">{product.title}</h3>
              <p className="text-gray-700 mt-2 font-bold">${product.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <button 
          disabled={page === 1} 
          onClick={() => setPage(page - 1)}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="py-2 font-bold">Halaman {page}</span>
        <button 
          onClick={() => setPage(page + 1)}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}