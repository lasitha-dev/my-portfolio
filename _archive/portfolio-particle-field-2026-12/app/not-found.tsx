import Link from "next/link";
import { Field } from "@/components/field/Field";
import { Stage } from "@/components/field/Stage";

export default function NotFound() {
  return (
    <>
      <Field />
      <main className="wrap relative z-10 grid min-h-dvh content-center gap-6 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="h-section">This page is off the map.</h1>
          <p className="mt-4 max-w-md text-dim">The address does not match anything here. The home page has every project.</p>
          <Link href="/" className="btn btn-main mt-6">
            Go to the home page
          </Link>
        </div>
        <Stage shape="island" fallback className="h-[50vh]" />
      </main>
    </>
  );
}
