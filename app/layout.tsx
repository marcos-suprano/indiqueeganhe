import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "North Burger | Indique e Ganhe",
  description: "Indique amigos da North Burger e ganhe desconto",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      style={{ colorScheme: "dark" }}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <header className="border-b border-white/10 bg-surface">
          <div className="mx-auto max-w-5xl px-6 py-4">
            <Image
              src="/logo-north-burger-horizontal.png"
              alt="North Burger"
              width={672}
              height={142}
              priority
              className="h-8 w-auto"
            />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
