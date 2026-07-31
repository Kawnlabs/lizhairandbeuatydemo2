import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Liz Hair and Beauty Salon — Hackney, London",
  description:
    "Liz Hair and Beauty Salon on Amhurst Road, Hackney. Box braids, cornrows, weave-ons, customised wigs, kids' styles and beauty extras.",
  openGraph: {
    title: "Liz Hair and Beauty Salon — Hackney, London",
    description: "Braids, weaves, customised wigs and beauty extras by Liz on Amhurst Road.",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable}`}>
        {/* attribute="data-theme" matches the [data-theme="dark"] block in globals.css.
            next-themes injects its own no-flash script, so dark mode never flashes white. */}
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} storageKey="liz-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
