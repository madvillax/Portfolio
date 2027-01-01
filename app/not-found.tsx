import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr/ArrowLeft";

export const metadata: Metadata = {
    title: "Page not found",
};

// Next's built-in 404 colors the page from the OS theme, which makes text
// unreadable when it differs from the theme chosen on the site.
export default function NotFound() {
    return (
        <section className="flex min-h-[60dvh] flex-col items-start justify-center px-12 py-16 max-[760px]:px-5" aria-labelledby="not-found-title">
            <p className="eyebrow">404</p>
            <h1 className="m-0 text-[clamp(40px,5vw,72px)] leading-[1.05]" id="not-found-title">Page not found</h1>
            <p className="section-lede mt-4 mb-7 text-[15px]">This page could not be found.</p>
            <Link className="btn btn--primary" href="/"><ArrowLeft size={14} aria-hidden="true" /> Home</Link>
        </section>
    );
}
