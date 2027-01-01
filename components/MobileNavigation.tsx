"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { House } from "@phosphor-icons/react/dist/csr/House";
import { PencilSimple } from "@phosphor-icons/react/dist/csr/PencilSimple";
import { SquaresFour } from "@phosphor-icons/react/dist/csr/SquaresFour";
import { useSlideToSelect } from "@/lib/useSlideToSelect";
import { useSlidingIndicator } from "@/lib/useSlidingIndicator";

const links = [
    { label: "Home", href: "/", icon: House },
    { label: "Projects", href: "/projects", icon: SquaresFour },
    { label: "Blog", href: "/blog", icon: PencilSimple },
    { label: "Contact", href: "/#contact", icon: EnvelopeSimple },
];

// How long a chosen item stays lit while its page or section is on the way.
const arrivalTimeout = 1500;

/** True once the home page's contact section has scrolled past mid-screen. */
function useContactReached(pathname: string) {
    const [reached, setReached] = useState(false);

    useEffect(() => {
        const section = pathname === "/" ? document.getElementById("contact") : null;
        if (!section) return;

        // Watch everything above mid-screen, however far up, so a jump straight
        // past the section still counts as reaching it.
        const observer = new IntersectionObserver(
            (entries) => setReached(entries[entries.length - 1].isIntersecting),
            { rootMargin: "99999px 0px -50% 0px" },
        );
        observer.observe(section);
        return () => {
            observer.disconnect();
            setReached(false);
        };
    }, [pathname]);

    return reached;
}

function getActiveHref(pathname: string, contactReached: boolean) {
    if (pathname === "/") return contactReached ? "/#contact" : "/";
    return links.find(({ href }) => href !== "/" && (pathname === href || pathname.startsWith(`${href}/`)))?.href;
}

export default function MobileNavigation() {
    const pathname = usePathname();
    const activeHref = getActiveHref(pathname, useContactReached(pathname));
    const activeIndex = links.findIndex(({ href }) => href === activeHref);
    const listRef = useRef<HTMLUListElement>(null);
    const indicatorRef = useRef<HTMLSpanElement>(null);

    // Light the chosen item right away rather than when navigation completes.
    const [chosenIndex, setChosenIndex] = useState<number | null>(null);
    useEffect(() => {
        if (chosenIndex === null) return;
        const timeout = window.setTimeout(() => setChosenIndex(null), chosenIndex === activeIndex ? 0 : arrivalTimeout);
        return () => window.clearTimeout(timeout);
    }, [chosenIndex, activeIndex]);

    const { sliding, slideIndex, handlers } = useSlideToSelect({
        listRef,
        indicatorRef,
        // Click the real link so next/link keeps handling scroll, hashes and prefetch.
        onSelect: (index) => listRef.current?.children[index]?.querySelector("a")?.click(),
    });
    const litIndex = slideIndex ?? chosenIndex ?? activeIndex;
    useSlidingIndicator({ listRef, indicatorRef, index: litIndex === -1 ? null : litIndex, paused: sliding && slideIndex !== null });

    return (
        <nav className="mobile-nav" aria-label="Primary navigation" data-sliding={sliding || undefined}>
            <span className="mobile-nav__indicator" ref={indicatorRef} aria-hidden="true" />
            <ul className="mobile-nav__list" ref={listRef} {...handlers}>
                {links.map(({ label, href, icon: Icon }, index) => {
                    const active = index === activeIndex;
                    const lit = index === litIndex;
                    return (
                        <li key={href}>
                            <Link
                                className="mobile-nav__link"
                                href={href}
                                draggable={false}
                                data-lit={lit || undefined}
                                aria-current={active ? (href.includes("#") ? "location" : "page") : undefined}
                                onClick={() => setChosenIndex(index)}
                            >
                                <Icon size={18} weight={lit ? "fill" : "regular"} aria-hidden="true" />
                                {label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
