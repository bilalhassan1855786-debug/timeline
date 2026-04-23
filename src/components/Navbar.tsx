// components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 bg-black text-white">
      <h1 className="font-bold">Life Timeline</h1>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/create">Create</Link>
        <Link href="/timeline">Timeline</Link>
      </div>
    </nav>
  );
}