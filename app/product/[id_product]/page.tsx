type Review = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
};

type ProductDetail = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  thumbnail: string;
  images: string[];
};

async function getProductDetail(id: string): Promise<ProductDetail | null> {
  try {
    const response = await fetch(`https://dummyjson.com/products/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as ProductDetail;
  } catch {
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id_product: string }>;
}) {
  const { id_product } = await params;
  const product = await getProductDetail(id_product);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 py-12 px-4">
        <div className="max-w-2xl mx-auto rounded-2xl border border-blue-200 bg-white/90 p-8 text-center shadow-2xl">
          <p className="text-lg font-semibold text-gray-700">Produk tidak ditemukan.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 py-10 px-4">
      <div className="mx-auto max-w-6xl rounded-[28px] border border-blue-200 bg-white/85 p-6 shadow-2xl backdrop-blur sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                {product.category}
              </span>
              <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-semibold text-purple-700">
                {product.brand}
              </span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                {product.availabilityStatus}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold text-slate-800 sm:text-4xl">
              {product.title}
            </h1>

            <p className="text-base leading-7 text-slate-600 sm:text-lg">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-4">
                <p className="text-sm text-slate-500">Harga</p>
                <p className="mt-1 text-2xl font-bold text-purple-700">
                  ${product.price.toFixed(2)}
                </p>
                <p className="mt-1 text-sm text-emerald-600">
                  Diskon {product.discountPercentage.toFixed(1)}%
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-purple-50 p-4">
                <p className="text-sm text-slate-500">Rating</p>
                <p className="mt-1 text-2xl font-bold text-slate-800">
                  {product.rating.toFixed(1)} ★
                </p>
                <p className="mt-1 text-sm text-slate-600">{product.reviews.length} ulasan</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-blue-100 bg-white p-4">
                <p className="text-sm text-slate-500">Stok</p>
                <p className="mt-1 text-lg font-bold text-slate-800">{product.stock}</p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-4">
                <p className="text-sm text-slate-500">SKU</p>
                <p className="mt-1 text-lg font-bold text-slate-800">{product.sku}</p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-4">
                <p className="text-sm text-slate-500">Minimum Order</p>
                <p className="mt-1 text-lg font-bold text-slate-800">
                  {product.minimumOrderQuantity}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-lg">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-[320px] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {product.images.slice(0, 3).map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="h-24 w-full rounded-xl border border-blue-100 object-cover"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-cyan-50 p-5">
            <h2 className="text-xl font-bold text-slate-800">Informasi produk</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                <span>Berat</span>
                <span className="font-semibold text-slate-800">{product.weight} g</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                <span>Dimensi</span>
                <span className="font-semibold text-slate-800">
                  {product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth} cm
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                <span>Garansi</span>
                <span className="font-semibold text-slate-800">{product.warrantyInformation}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                <span>Pengiriman</span>
                <span className="font-semibold text-slate-800">{product.shippingInformation}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Kebijakan retur</span>
                <span className="font-semibold text-slate-800">{product.returnPolicy}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5">
            <h2 className="text-xl font-bold text-slate-800">Ulasan pelanggan</h2>
            <div className="mt-4 space-y-4">
              {product.reviews.map((review, index) => (
                <div
                  key={`${review.reviewerName}-${index}`}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-slate-800">{review.reviewerName}</p>
                    <p className="text-sm text-amber-600">★ {review.rating}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{review.comment}</p>
                  <p className="mt-3 text-xs text-slate-400">
                    {new Date(review.date).toLocaleDateString("id-ID")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
