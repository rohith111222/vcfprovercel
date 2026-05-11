import Link from "next/link";
import { FadeIn } from "@/components/ui/AnimatedText";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <FadeIn>
        <p className="text-[8rem] font-display font-medium leading-none text-[rgba(255,255,255,0.04)] select-none mb-6">
          404
        </p>
        <h1 className="font-display text-3xl font-medium text-[#f0ece4] mb-4">
          Page not found
        </h1>
        <p className="text-[#555] mb-10 max-w-sm leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ecb221] text-[#0c0c0c] font-medium text-sm hover:bg-[#f9cf53] transition-colors duration-300"
        >
          Go Home
        </Link>
      </FadeIn>
    </div>
  );
}
