import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simulador de Crédito - Banco X",
  description: "Proyecto Octavo Semestre - Ingeniería en Sistemas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full bg-black text-white selection:bg-blue-500/30">
        {/* El children es tu página page.tsx */}
        {children}
      </body>
    </html>
  );
}