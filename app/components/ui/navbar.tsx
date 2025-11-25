"use client";
import { ThemeToggle } from "./button/theme-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();
  const isDashboard = pathname === "/dashboard";

  return (
    <nav className="bg-navBackground border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center fixed w-full top-0 z-50">
      <div className="px-[10%] flex items-center justify-between w-full">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <h1 className="text-[#B1FF33] text-2xl font-bold">Aawiz</h1>
        </Link>

        <Link
          href="/dashboard"
          className={`transition-colors font-medium ${
            isDashboard
              ? "text-[#B1FF33] font-semibold"
              : "text-gray-300 dark:text-gray-300 hover:text-[#B1FF33] dark:hover:text-[#B1FF33]"
          }`}
        >
          Dashboard
        </Link>
      </div>
      <ThemeToggle />
    </nav>
  );
}
