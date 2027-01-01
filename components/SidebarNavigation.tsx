"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSlidingIndicator } from "@/lib/useSlidingIndicator";

const links = [
    { label: "Work", href: "/#work" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
];

function subscribeToHash(onChange: () => void) {
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
        window.removeEventListener("hashchange", onChange);
        window.removeEventListener("popstate", onChange);
    };
}

const getHash = () => window.location.hash;
const getServerHash = () => "";

/**
 * The home page section the visitor last navigated to.
 *
 * next/link uses history.pushState, which fires neither hashchange nor popstate,
 * so a clicked section wins until the browser reports a navigation of its own.
 */
function useHomeHash() {
    const locationHash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
    const [clickedHash, setClickedHash] = useState<string | null>(null);

    useEffect(() => {
        function trackHomeLink(event: MouseEvent) {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
            const link = event.target.closest("a[href]");
            if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
            const url = new URL(link.href);
            if (url.origin === window.location.origin && url.pathname === "/") setClickedHash(url.hash);
        }

        const clearClickedHash = () => setClickedHash(null);

        document.addEventListener("click", trackHomeLink);
        const unsubscribe = subscribeToHash(clearClickedHash);
        return () => {
            document.removeEventListener("click", trackHomeLink);
            unsubscribe();
        };
    }, []);

    return clickedHash ?? locationHash;
}

function isActive(href: string, pathname: string, hash: string) {
    if (href.startsWith("/#")) return pathname === "/" && href === `/${hash}`;
    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SidebarNavigation() {
    const pathname = usePathname();
    const hash = useHomeHash();
    const [hovered, setHovered] = useState<number | null>(null);
    const [focused, setFocused] = useState<number | null>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const indicatorRef = useRef<HTMLSpanElement>(null);
    useSlidingIndicator({ listRef, indicatorRef, index: hovered ?? focused });

    return (
        <nav className="sidebar-nav" aria-label="Primary navigation" onMouseLeave={() => setHovered(null)}>
            <span className="sidebar-nav__indicator" ref={indicatorRef} aria-hidden="true" />
            <ul className="sidebar-nav__list" ref={listRef}>
                {links.map((link, index) => (
                    <li className="sidebar-nav__item" key={link.href}>
                        <Link
                            className="sidebar-nav__link"
                            href={link.href}
                            aria-current={isActive(link.href, pathname, hash) ? (link.href.includes("#") ? "location" : "page") : undefined}
                            onMouseEnter={() => {
                                if (window.matchMedia("(hover: hover)").matches) setHovered(index);
                            }}
                            onFocus={(event) => {
                                if (event.currentTarget.matches(":focus-visible")) setFocused(index);
                            }}
                            onBlur={() => setFocused(null)}
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
