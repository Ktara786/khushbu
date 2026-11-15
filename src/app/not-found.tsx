import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div className="panel max-w-md">
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-muted">That page doesn't exist.</p>
        <Link href="/" className="btn-primary mt-6">Back to home</Link>
      </div>
    </main>
  );
}
