// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
};

// Database sementara di memory (data akan hilang saat server restart)
let userProducts: Product[] = [];
let lastId = 100; // Mulai dari 100 agar tidak bentrok dengan DummyJSON (1-100)

// ========== GET: Ambil semua produk ==========
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get('limit') || '8');
  const skip = parseInt(searchParams.get('skip') || '0');
  const searchQuery = searchParams.get('q') || '';
  
  // Ambil dari DummyJSON
  let dummyUrl = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
  if (searchQuery) {
    dummyUrl = `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}&limit=${limit}&skip=${skip}`;
  }
  
  const dummyRes = await fetch(dummyUrl);
  const dummyData = await dummyRes.json();
  const dummyProducts = dummyData.products || [];
  const dummyTotal = dummyData.total || 0;
  
  // Filter produk user berdasarkan pencarian
  let filteredUserProducts = userProducts;
  if (searchQuery) {
    filteredUserProducts = userProducts.filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  // Gabungkan produk user (di atas) dengan produk dari DummyJSON
  const allProducts = [...filteredUserProducts, ...dummyProducts];
  const total = filteredUserProducts.length + dummyTotal;
  
  return NextResponse.json({ 
    products: allProducts, 
    total, 
    skip, 
    limit 
  });
}

// ========== POST: Tambah produk baru ==========
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, price, thumbnail } = body;
    
    // Validasi
    if (!title || !description || price <= 0) {
      return NextResponse.json(
        { message: 'Judul, deskripsi, dan harga harus diisi dengan benar.' },
        { status: 400 }
      );
    }
    
    // Buat produk baru
    const newProduct: Product = {
      id: ++lastId,
      title: title.trim(),
      description: description.trim(),
      price: Number(price),
      thumbnail: thumbnail || 'https://cdn.dummyjson.com/products/images/thumbnail/default.jpg',
    };
    
    // Simpan ke memory (tambahkan di awal array)
    userProducts.unshift(newProduct);
    
    return NextResponse.json(newProduct, { status: 201 });
    
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan saat membuat produk' },
      { status: 500 }
    );
  }
}

// ========== DELETE: Hapus produk ==========
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { message: 'ID produk diperlukan' },
        { status: 400 }
      );
    }
    
    const productId = parseInt(id);
    const productIndex = userProducts.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
      return NextResponse.json(
        { message: 'Produk tidak ditemukan' },
        { status: 404 }
      );
    }
    
    // Ambil data produk yang akan dihapus
    const deletedProduct = userProducts[productIndex];
    
    // Hapus dari array
    userProducts.splice(productIndex, 1);
    
    return NextResponse.json({
      ...deletedProduct,
      isDeleted: true,
      deletedOn: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan saat menghapus produk' },
      { status: 500 }
    );
  }
}