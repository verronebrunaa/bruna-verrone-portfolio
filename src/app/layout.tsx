import type { Metadata } from "next";
import { Anybody, Newsreader } from "next/font/google";
import "./globals.css";
import "./home.css";
import "./pages.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LanguageProvider } from "@/contexts/LanguageContext";

const display = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const text = Newsreader({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bruna Verrone | Front-end Developer",
  description: "Portfólio de Bruna Verrone, desenvolvedora front-end",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <body>
        <LanguageProvider>
          {children}
          <SpeedInsights />
        </LanguageProvider>
      </body>
    </html>
  );
}
