import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meesho - Online Shopping Store",
  description: "Shop for sarees, dresses, kurtis, jewellery & more at lowest prices",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
