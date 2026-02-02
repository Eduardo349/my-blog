import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Tech",
  description: "Blog criado com Next.js 15 e App Router"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
