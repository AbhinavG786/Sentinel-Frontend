import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md space-y-4 px-6 py-24">
      <h1 className="text-2xl font-semibold text-white">Page not found</h1>
      <Link href="/" className="text-indigo-400 hover:underline">Return to dashboard</Link>
    </main>
  );
}
