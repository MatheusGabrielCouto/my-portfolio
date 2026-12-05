import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Providers } from "./components/Providers";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Matheus Gabriel | Software Engineer",
  description: "Software Engineer with 5+ years in React, React Native, Next.js and NestJS. Web, mobile and full stack. Foz do Iguaçu, PR.",
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0d10",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={poppins.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <noscript>
          <style>{".loading-screen{display:none}"}</style>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
