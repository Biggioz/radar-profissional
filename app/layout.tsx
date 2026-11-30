import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Radar Profissional",
  description: "Seu próximo passo, com direção. Painel privado de carreira e oportunidades.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
