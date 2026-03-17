import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Del Brazo a la Cuna en 7 Días",
  description: "Programa de 5 días",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
