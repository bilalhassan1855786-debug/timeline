// app/page.tsx
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center h-[80vh]">
        <h2 className="text-4xl font-bold">Your Life Story</h2>
        <p className="text-gray-500 mt-2">
          Create a visual timeline of your life events
        </p>

        <Link
          href="/create"
          className="mt-6 px-6 py-3 bg-black text-white rounded-xl"
        >
          Start Creating
        </Link>
      </div>
    </div>
  );
}