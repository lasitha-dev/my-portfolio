import Link from "next/link";
import { IslandDrawing } from "@/components/draw/diagrams";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center gap-8 py-10 md:grid-cols-2 md:items-center">
      <div>
        <h1 className="h-section">This page is off the map.</h1>
        <p className="prose-lg mt-4 max-w-md text-dim">The address does not match anything here. The home page has every project.</p>
        <Link href="/" className="btn btn-main mt-6">
          Go to the home page
        </Link>
      </div>
      <IslandDrawing className="h-[60vh]" />
    </main>
  );
}
