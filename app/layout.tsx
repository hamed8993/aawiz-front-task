// app/layout.tsx
import { ThemeProvider } from "./context/theme-context";
import type { Metadata } from "next";

import "./globals.css";
import NavBar from "./components/ui/navbar";

export const metadata: Metadata = {
  title: "Aawiz",
  description: "A modern Next.js 14 application with awesome features",
  keywords: ["nextjs", "react", "typescript"],
  authors: [{ name: "Hamed" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="image/tab-icon.jpg" type="image/png" />
      </head>
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-200">
        <ThemeProvider>
          <NavBar />
          <main className="pt-[calc(4rem+1px)]">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
