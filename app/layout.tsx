import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/Footer";
import MobileNavigation from "@/components/MobileNavigation";
import Navbar from "@/components/Navbar";
import { siteName } from "@/lib/site";
import { themeScript } from "@/lib/theme";

const questrial = localFont({
    src: "../public/fonts/Questrial-Latin-Regular.woff2",
    variable: "--font-questrial",
    weight: "400",
    display: "swap",
});

const geistSerif = localFont({
    src: "../public/fonts/GeistSerif-Regular.woff2",
    variable: "--font-geist-serif",
    weight: "400",
    display: "swap",
    fallback: ["Georgia", "serif"],
    adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
    title: { default: siteName, template: `%s | ${siteName}` },
    icons: {
        icon: { url: "/profile.jpg", type: "image/jpeg" },
        apple: "/profile.jpg",
    },
    description:
        "Mohit Sharma builds useful AI products and thoughtful full-stack systems.",
    openGraph: {
        title: "Mohit Sharma | AI Full-stack Developer",
        description:
            "Selected work in AI products, developer tools, and full-stack engineering.",
        type: "website",
    },
};

export const viewport: Viewport = {
    colorScheme: "dark light",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className={`${questrial.variable} ${geistSerif.variable} m-0 text-[16px] leading-[1.55]`}>
                <a
                    className="fixed top-3 left-3 z-30 -translate-y-[160%] rounded-[4px] bg-ink px-3 py-2 text-xs text-button-ink transition-transform focus:translate-y-0"
                    href="#main-content"
                >
                    Skip to content
                </a>
                <div className="mx-auto grid min-h-dvh max-w-[1500px] grid-cols-[240px_minmax(0,1fr)] bg-surface max-[760px]:grid-cols-1">
                    <Navbar />
                    <div className="min-w-0">
                        <main id="main-content" tabIndex={-1} className="outline-none">{children}</main>
                        <Footer />
                    </div>
                </div>
                <MobileNavigation />
            </body>
        </html>
    );
}
