"use client";

import { Moon } from "@phosphor-icons/react/dist/csr/Moon";
import { Sun } from "@phosphor-icons/react/dist/csr/Sun";
import { useRef, useSyncExternalStore } from "react";
import { getTheme, setDocumentTheme, themeStorageKey } from "@/lib/theme";

const themeChangeEvent = "portfolio-theme-change";

function subscribe(onChange: () => void) {
    function syncStorage(event: StorageEvent) {
        if (event.key !== themeStorageKey && event.key !== null) return;
        setDocumentTheme(event.newValue === "light" ? "light" : "dark");
        onChange();
    }

    window.addEventListener(themeChangeEvent, onChange);
    window.addEventListener("storage", syncStorage);
    return () => {
        window.removeEventListener(themeChangeEvent, onChange);
        window.removeEventListener("storage", syncStorage);
    };
}

function applyTheme() {
    const theme = getTheme() === "light" ? "dark" : "light";
    setDocumentTheme(theme);
    try {
        localStorage.setItem(themeStorageKey, theme);
    } catch {
        // The toggle still works when browser storage is unavailable.
    }
    window.dispatchEvent(new Event(themeChangeEvent));
}

export default function ThemeToggle() {
    const isLight = useSyncExternalStore(subscribe, getTheme, () => "dark") === "light";
    const transitionInProgress = useRef(false);

    function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
        if (transitionInProgress.current) return;

        if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            applyTheme();
            return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const x = bounds.left + bounds.width / 2;
        const y = bounds.top + bounds.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

        transitionInProgress.current = true;
        document.documentElement.classList.add("theme-transition");
        const transition = document.startViewTransition(applyTheme);

        transition.ready.then(() => {
            document.documentElement.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
            );
        }, () => {});

        const finish = () => {
            document.documentElement.classList.remove("theme-transition");
            transitionInProgress.current = false;
        };
        transition.finished.then(finish, finish);
    }

    return (
        <button
            type="button"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-strong-line hover:bg-surface-soft hover:text-ink"
            aria-label="Light mode"
            aria-pressed={isLight}
            title={isLight ? "Switch to dark mode" : "Switch to light mode"}
            onClick={toggleTheme}
        >
            <Sun className="theme-toggle__sun" size={18} aria-hidden="true" />
            <Moon className="theme-toggle__moon" size={18} aria-hidden="true" />
        </button>
    );
}
