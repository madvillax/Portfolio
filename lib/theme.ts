export type Theme = "dark" | "light";

export const themeStorageKey = "portfolio-theme";

// Browser chrome colors. Keep in sync with --canvas in app/globals.css.
const themeColors: Record<Theme, string> = { dark: "#141413", light: "#fffaf8" };

export function getTheme(): Theme {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setDocumentTheme(theme: Theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
}

// Runs inline before first paint so the saved theme never flashes. The meta tag
// is created here, not in route metadata, so React does not reset its color.
export const themeScript = `(function () {
    var theme = "dark";
    try {
        if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === "light") theme = "light";
    } catch (error) {}
    document.documentElement.dataset.theme = theme;
    var meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.content = ${JSON.stringify(themeColors)}[theme];
    document.head.appendChild(meta);
})();`;
