import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-center gap-4 p-4 bg-gray-800 text-white">
      <Link href="/" className="hover:underline">🏠 Home</Link>
      <Link href="/product" className="hover:underline">Product</Link>
      <Link href="/todo" className="hover:underline">Todo</Link>
      <Link href="/about" className="hover:underline">About</Link>
      <Link href="/contact" className="hover:underline">Contact</Link>
      
    </nav>
  );
}
