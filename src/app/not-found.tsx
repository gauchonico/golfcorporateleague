import Link from "next/link";
import { FairwayArt } from "@/components/brand/FairwayArt";

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-forest-950 p-6 text-center text-white">
      <FairwayArt className="-z-10" />
      <div>
        <p className="font-display text-8xl font-extrabold text-gold">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold">Out of bounds</h1>
        <p className="mt-2 text-white/70">That page isn&apos;t on the course map.</p>
        <Link href="/" className="btn-gold mt-8">Back to the clubhouse</Link>
      </div>
    </main>
  );
}
