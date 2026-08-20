'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';

export default function AddProduct() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    categoryId: '',
    images: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi
    if (formData.title.length > 150) {
      toast.error('Maksimal title 150 karakter');
      return;
    }

    const payload = {
      title: formData.title,
      price: Number(formData.price),
      description: formData.description || 'Deskripsi produk standar.',
      categoryId: Number(formData.categoryId),
      images: formData.images ? [formData.images] : ["https://placeimg.com/640/480/any"]
    };

    try {
      const res = await fetch('https://api.escuelajs.co/api/v1/products/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Gagal menambahkan produk');
      
      toast.success('Produk berhasil ditambahkan!');
      
      // Navigasi kembali ke home tanpa full reload (SPA routing)
      setTimeout(() => router.push('/'), 1000); 
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <Toaster />
      <h1 className="text-3xl font-bold mb-6">Tambah Produk Baru</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">Nama Produk *</label>
          <input type="text" name="title" maxLength={150} required onChange={handleChange} className="border rounded w-full py-2 px-3" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">Harga *</label>
          <input type="number" name="price" required onChange={handleChange} className="border rounded w-full py-2 px-3" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">ID Kategori *</label>
          <input type="number" name="categoryId" required onChange={handleChange} className="border rounded w-full py-2 px-3" placeholder="Contoh: 1" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">Deskripsi (Opsional)</label>
          <textarea name="description" onChange={handleChange} className="border rounded w-full py-2 px-3" rows={3}></textarea>
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 font-bold mb-2">URL Gambar (Opsional)</label>
          <input type="url" name="images" onChange={handleChange} className="border rounded w-full py-2 px-3" placeholder="https://..." />
        </div>
        <div className="flex gap-4">
          <button type="submit" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-6 rounded">Simpan</button>
          <button type="button" onClick={() => router.push('/')} className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded">Batal</button>
        </div>
      </form>
    </div>
  );
}