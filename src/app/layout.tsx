import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yuni AU Creator — Interactive iPhone AU",
  description: "Nikmati cerita AU interaktif langsung dari HP karakter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
