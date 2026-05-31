// app/blog/page.tsx
type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
};

// Fungsi helper untuk fetch data (opsional, bisa langsung di dalam komponen)
async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch('https://api.vercel.app/blog', {
      cache: 'force-cache', // default, data akan di-cache
      // next: { revalidate: 60 } // uncomment jika ingin revalidate setiap 60 detik
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch posts: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error; // Biarkan error boundary menangani
  }
}

// Server Component (async function)
export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 py-8 px-2">
      <div className="max-w-4xl mx-auto bg-white/80 rounded-2xl shadow-2xl p-6 border border-blue-200">
        <h1 className="text-3xl font-bold mb-8 text-center">Blog Posts</h1>
        <div className="space-y-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="border border-blue-100 rounded-lg p-6 shadow-sm hover:shadow-md transition bg-white/90"
            >
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <div className="flex gap-4 text-sm text-gray-500 mb-3">
                <span>By: {post.author}</span>
                <span>{new Date(post.date).toLocaleDateString('id-ID')}</span>
              </div>
              <p className="text-gray-700">{post.content.substring(0, 150)}...</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}