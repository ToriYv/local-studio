// src/app/layout.tsx
import type { Metadata } from "next";
import "./../styles/globals.css";

// ПРАВИЛЬНО: объявление metadata с указанием типа
export const metadata: Metadata = {
  title: "Local AI Studio",
  description: "Генерация компонентов с помощью локальных LLM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        {/* Подключаем шрифты через Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Cal+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-sans: 'Inter', sans-serif;
            --font-cal-sans: 'Cal Sans', sans-serif;
          }
        `}</style>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}