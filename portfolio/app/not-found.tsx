import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center">
      <h1 className="h-section">No system at this address.</h1>
      <p className="mt-4 max-w-md text-dim">The home page lists every system, with its architecture.</p>
      <p className="mt-6">
        <Link href="/" className="btn btn-main">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
