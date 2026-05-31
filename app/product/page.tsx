"use client";
import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

const PAGE_SIZE = 8;

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // State untuk form tambah produk
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPrice, setNewPrice] = useState<number | "">("");
  const [newThumbnail, setNewThumbnail] = useState("");
  const [actionMessage, setActionMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch produk dari API sendiri
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const skip = (page - 1) * PAGE_SIZE;
      const url = search
        ? `/api/products?q=${encodeURIComponent(search)}&limit=${PAGE_SIZE}&skip=${skip}`
        : `/api/products?limit=${PAGE_SIZE}&skip=${skip}`;
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data.products || []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error("Error fetching products:", error);
      setActionMessage({ type: "error", text: "Gagal mengambil data produk" });
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // POST: Tambah produk
  const handleCreateProduct = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setActionMessage(null);
    
    const title = newTitle.trim();
    const description = newDescription.trim();
    const price = Number(newPrice);

    if (!title || !description || price <= 0) {
      setActionMessage({ type: "error", text: "Judul, deskripsi, dan harga harus diisi dengan benar." });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price,
          thumbnail: newThumbnail || "https://cdn.dummyjson.com/products/images/thumbnail/default.jpg",
        }),
      });

      const createdProduct = await response.json();
      
      if (response.ok) {
        setProducts(prev => {
          const isDuplicate = prev.some(p => p.id === createdProduct.id);
          if (isDuplicate) return prev;
          return [createdProduct, ...prev];
        });
        setTotal(prev => prev + 1);
        
        setNewTitle("");
        setNewDescription("");
        setNewPrice("");
        setNewThumbnail("");
        setActionMessage({ type: "success", text: `✅ Produk "${createdProduct.title}" berhasil ditambahkan!` });
        setTimeout(() => setActionMessage(null), 3000);
      } else {
        setActionMessage({ type: "error", text: createdProduct.message || "Gagal membuat produk." });
      }
    } catch (error) {
      console.error("Error creating product:", error);
      setActionMessage({ type: "error", text: "Terjadi kesalahan saat membuat produk" });
    } finally {
      setIsSubmitting(false);
    }
  };

  // DELETE: Hapus produk
  const handleDeleteProduct = async (id: number, title: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus produk "${title}"?`)) return;
    
    setActionMessage(null);

    try {
      const response = await fetch(`/api/products?id=${id}`, {
        method: "DELETE",
      });

      const result = await response.json();
      
      if (response.ok) {
        setProducts(prev => prev.filter(product => product.id !== id));
        setTotal(prev => Math.max(0, prev - 1));
        setActionMessage({ type: "success", text: `✅ Produk "${title}" berhasil dihapus.` });
        setTimeout(() => setActionMessage(null), 3000);
      } else {
        setActionMessage({ type: "error", text: result.message || "Gagal menghapus produk." });
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      setActionMessage({ type: "error", text: "Terjadi kesalahan saat menghapus produk" });
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 py-8 px-2">
      <div className="max-w-4xl mx-auto bg-white/80 rounded-2xl shadow-2xl p-6 border border-blue-200">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-6 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
          🛒 Product List
        </h1>
        
        {/* Input Pencarian */}
        <div className="mb-6 flex flex-col md:flex-row gap-2 justify-center items-center">
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="border-2 border-blue-400 focus:border-purple-500 outline-none px-4 py-2 rounded-full shadow transition-all w-full md:w-80 bg-white text-gray-900 font-medium placeholder:text-gray-500"
          />
        </div>

        {/* ========== FORM TAMBAH PRODUK (POST) - DIPERBAIKI ========== */}
        <div className="mb-6 rounded-3xl border-2 border-blue-300 bg-white p-5 shadow-lg">
          <h2 className="mb-4 text-xl font-bold text-gray-800 flex items-center gap-2 border-b border-blue-200 pb-2">
            <span className="text-2xl">➕</span> Tambah Produk Baru
          </h2>
          <form onSubmit={handleCreateProduct} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Produk *</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Masukkan judul produk"
                  className="w-full rounded-xl border-2 border-gray-300 bg-white px-4 py-3 text-gray-900 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Harga *</label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value === "" ? "" : Number(e.target.value))}
                  placeholder="Masukkan harga"
                  className="w-full rounded-xl border-2 border-gray-300 bg-white px-4 py-3 text-gray-900 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Deskripsi Produk *</label>
              <input
                type="text"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Masukkan deskripsi produk"
                className="w-full rounded-xl border-2 border-gray-300 bg-white px-4 py-3 text-gray-900 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">URL Thumbnail (Opsional)</label>
              <input
                type="text"
                value={newThumbnail}
                onChange={(e) => setNewThumbnail(e.target.value)}
                placeholder="https://example.com/gambar.jpg"
                className="w-full rounded-xl border-2 border-gray-300 bg-white px-4 py-3 text-gray-900 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3 text-base font-bold text-white transition hover:from-blue-700 hover:to-blue-800 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "⏳ Menyimpan..." : "🚀 Buat Produk"}
            </button>
          </form>
        </div>

        {/* Pesan Notifikasi */}
        {actionMessage && (
          <div className={`mb-4 rounded-xl px-4 py-3 text-sm font-medium ${
            actionMessage.type === "success" 
              ? "bg-green-100 text-green-800 border-l-4 border-green-500" 
              : "bg-red-100 text-red-800 border-l-4 border-red-500"
          }`}>
            {actionMessage.text}
          </div>
        )}

        {/* List Produk */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-b-4 border-purple-400"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.length === 0 ? (
              <div className="col-span-2 text-center text-lg text-gray-500 py-10">
                Produk tidak ditemukan.
              </div>
            ) : (
              products.map(product => (
                <div
                  key={`product-${product.id}`}
                  className="group overflow-hidden rounded-xl border-2 border-blue-100 bg-white shadow-lg transition-all hover:border-purple-400 hover:shadow-2xl"
                >
                  <Link href={`/product/${product.id}`} className="block">
                    <div className="flex gap-4 p-4 items-center bg-gradient-to-br from-white via-blue-50 to-purple-50 transition-all duration-200 hover:scale-[1.01]">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-24 h-24 object-cover rounded-xl border-2 border-blue-200 group-hover:border-purple-400 shadow-md transition-all"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://cdn.dummyjson.com/products/images/thumbnail/default.jpg";
                        }}
                      />
                      <div className="flex-1">
                        <h2 className="font-bold text-xl text-blue-700 group-hover:text-purple-700 transition-all">
                          {product.title}
                        </h2>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                          {product.description}
                        </p>
                        <div className="mt-2 font-extrabold text-lg text-purple-600">
                          ${product.price}
                        </div>
                      </div>
                    </div>
                  </Link>
                  
                  {/* ========== TOMBOL DELETE - DIPERBAIKI ========== */}
                  <div className="flex items-center justify-between gap-3 border-t border-gray-200 bg-gray-50 px-4 py-3">
                    <span className="text-sm font-medium text-gray-600">ID: {product.id}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(product.id, product.title)}
                      className="rounded-lg bg-red-600 px-5 py-2 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-red-700 hover:shadow-lg active:scale-95"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Pagination */}
        {!loading && products.length > 0 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-full font-bold border-2 border-blue-400 bg-gradient-to-r from-blue-400 to-purple-400 text-white shadow hover:from-blue-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              ⬅ Prev
            </button>
            <span className="font-semibold text-blue-700 mx-2">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-full font-bold border-2 border-purple-400 bg-gradient-to-r from-purple-400 to-blue-400 text-white shadow hover:from-purple-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Next ➡
            </button>
          </div>
        )}
      </div>
    </div>
  );
}