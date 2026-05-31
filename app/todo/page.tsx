"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
type TodoItem = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

const initialTodos: TodoItem[] = Array.from({ length: 150 }, (_, index) => ({
  id: index + 1,
  todo: `Todo item #${index + 1} - buat sesuatu yang berguna untuk hari ini`,
  completed: index % 3 === 0,
  userId: (index % 10) + 1,
}));

const ITEMS_PER_PAGE = 10;

export default function TodoPage() {
  const [todos, setTodos] = useState<TodoItem[]>(initialTodos);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [newTodo, setNewTodo] = useState("");
  const [newUserId, setNewUserId] = useState(1);

  const filteredTodos = useMemo(() => {
    const lowerSearch = search.toLowerCase().trim();
    return todos.filter((item) =>
      item.todo.toLowerCase().includes(lowerSearch)
    );
  }, [search, todos]);

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / ITEMS_PER_PAGE));
  const pageIndex = Math.min(Math.max(1, currentPage), totalPages);
  const start = (pageIndex - 1) * ITEMS_PER_PAGE;
  const pageTodos = filteredTodos.slice(start, start + ITEMS_PER_PAGE);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleCreateTodo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTodo = newTodo.trim();
    if (!trimmedTodo) return;

    const nextId = todos.length > 0 ? Math.max(...todos.map((todo) => todo.id)) + 1 : 1;
    const created: TodoItem = {
      id: nextId,
      todo: trimmedTodo,
      completed: false,
      userId: Number(newUserId),
    };

    setTodos([created, ...todos]);
    setNewTodo("");
    setNewUserId(1);
    setSearch("");
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto w-full max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Todo List</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Daftar Todo Interaktif</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Gunakan pencarian, navigasi halaman, dan tambah todo baru langsung pada halaman ini.
            </p>
          </div>
          <div className="grid w-full items-end gap-3 sm:w-auto sm:grid-cols-[1fr_auto] md:w-[420px]">
            <label className="block w-full">
              <span className="mb-2 block text-sm font-medium text-slate-700">Cari todo</span>
              <input
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Cari berdasarkan teks..."
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
            </label>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="mb-4 flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">Hasil</p>
                <p className="text-xl font-semibold text-slate-900">
                  {filteredTodos.length} todo dari total {todos.length}
                </p>
              </div>
              <div className="rounded-3xl bg-white px-4 py-3 text-sm text-slate-700 shadow-sm shadow-slate-200/80">
                Halaman {pageIndex} dari {totalPages}
              </div>
            </div>

            <div className="space-y-3">
              {pageTodos.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-100 p-8 text-center text-slate-600">
                  Tidak ada todo yang cocok dengan pencarian.
                </div>
              ) : (
                pageTodos.map((todo) => (
                  <article
                    key={todo.id}
                    className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-100"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-lg font-semibold text-slate-900">{todo.todo}</h2>
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          todo.completed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {todo.completed ? "Selesai" : "Belum"}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
                      <span>ID: {todo.id}</span>
                      <span>UserID: {todo.userId}</span>
                    </div>
                  </article>
                ))
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-slate-600">
                Menampilkan {pageTodos.length} item pada halaman ini.
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={pageIndex === 1}
                  className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={pageIndex === totalPages}
                  className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                >
                  Berikutnya
                </button>
              </div>
            </div>
          </div>

          <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-100">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">Tambah Todo Baru</h2>
            <form className="space-y-4" onSubmit={handleCreateTodo}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Judul Todo</span>
                <input
                  value={newTodo}
                  onChange={(event) => setNewTodo(event.target.value)}
                  placeholder="Contoh: Belajar membuat daftar todo"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">User ID</span>
                <input
                  type="number"
                  min={1}
                  value={newUserId}
                  onChange={(event) => setNewUserId(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </label>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Tambah Todo
              </button>
            </form>
          </aside>
        </section>
      </div>
    </main>
  );
}
