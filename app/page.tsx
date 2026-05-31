// app/instagram-page/page.tsx
'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'instagram_post_data';

type Comment = { id: number; name: string; text: string };

export default function InstagramPage() {
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState<Comment[]>([]); // ← tipe eksplisit
  const [showComments, setShowComments] = useState<boolean>(false);
  const [commentName, setCommentName] = useState<string>('');
  const [commentText, setCommentText] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  // Load data dari localStorage
  useEffect(() => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const data = JSON.parse(stored);
    setLikes(data.likes ?? 0);
    setComments(data.comments ?? []);
  }
  setIsLoading(false);
}, []); // ← kosong, artinya hanya sekali di awal

  // Simpan ke localStorage setiap ada perubahan
   useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ likes, comments }));
    }
  }, [likes, comments, isLoading]);

  if (isLoading) return <div>Loading...</div>;
  const handleLike = () => setLikes(prev => prev + 1);
  const handleUnlike = () => setLikes(prev => (prev > 0 ? prev - 1 : 0));
  const toggleComments = () => setShowComments(prev => !prev);

  // Tambah komentar - dengan tipe event yang benar
  const addComment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (commentName.trim() === '' || commentText.trim() === '') {
      alert('Nama dan komentar harus diisi!');
      return;
    }
    const newComment: Comment = {
      id: Date.now(),
      name: commentName.trim(),
      text: commentText.trim(),
    };
    setComments(prev => [...prev, newComment]);
    setCommentName('');
    setCommentText('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 py-8 px-2">
      <div className="max-w-md mx-auto bg-white/90 rounded-xl shadow-xl overflow-hidden border border-blue-200">
        {/* Header */}
        <div className="flex items-center p-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-red-500 flex items-center justify-center text-white font-bold">
            C
          </div>
          <span className="ml-3 font-semibold text-gray-800">crissunray</span>
        </div>

        {/* Gambar */}
        <div className="relative w-full h-80 bg-gray-100">
          <img
            src="https://picsum.photos/id/1015/600/400"
            alt="Post"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Tombol like, unlike, komentar */}
        <div className="p-3">
          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className="text-2xl text-gray-500 hover:text-red-500 transition"
              aria-label="Like"
            >
              ❤️
            </button>
            <button
              onClick={handleUnlike}
              className="text-2xl text-gray-500 hover:text-gray-700 transition"
              aria-label="Unlike"
            >
              💔
            </button>
            <button
              onClick={toggleComments}
              className="text-2xl text-gray-500 hover:text-blue-500 transition"
              aria-label="Komentar"
            >
              💬
            </button>
          </div>

          {/* Jumlah like */}
          <p className="font-semibold text-sm mt-2 text-gray-800">
            {likes.toLocaleString('id-ID')} like
          </p>

          {/* Caption */}
          <div className="mt-2">
            <span className="font-semibold text-gray-800">crissunray</span>
            <span className="text-gray-700 ml-2">
              Menikmati pemandangan alam yang indah ✨
            </span>
          </div>

          {/* Tombol tampilkan/sembunyikan komentar */}
          <button
            onClick={toggleComments}
            className="text-sm text-gray-500 mt-1 hover:text-gray-700"
          >
            {showComments ? 'Sembunyikan komentar' : 'Tampilkan komentar'}
          </button>

          {/* Daftar komentar (muncul jika showComments true) */}
          {showComments && (
            <div className="mt-3 border-t border-gray-100 pt-3 space-y-2">
              {comments.map(comment => (
                <div key={comment.id} className="flex items-start gap-2 text-sm">
                  <span className="font-semibold text-gray-800">{comment.name}</span>
                  <span className="text-gray-700">{comment.text}</span>
                </div>
              ))}

              {/* Form tambah komentar dengan nama yang bisa diisi */}
              <form onSubmit={addComment} className="mt-3 space-y-2">
                <input
                  type="text"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  placeholder="Nama Anda"
                 className="w-full border border-gray-300 rounded-full px-3 py-1 text-sm text-gray-900 placeholder-gray-500"
                  required
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Tulis komentar..."
                    className="w-full border border-gray-300 rounded-full px-3 py-1 text-sm text-gray-900 placeholder-gray-500"
                    required
                  />
                  <button
                    type="submit"
                    className="text-blue-500 text-sm font-semibold"
                  >
                    Posting
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}