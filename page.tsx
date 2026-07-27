import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "B2BAdmin Prototype",
  description: "Кликабельный desktop-прототип раздела «Тестовые аккаунты».",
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
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
