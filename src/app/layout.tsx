import React from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "DramaVerse",
  description: "Next.js 15 + TailwindCSS",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <header className="fixed top-0 w-full bg-black/70 backdrop-blur-md shadow-lg z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="text-2xl text-pink-500 font-extrabold tracking-widest">
              DramaVerse
            </h1>
            <nav className="space-x-6 text-gray-200 font-medium">
              <Link href="/" className="hover:text-pink-500 transition">Home</Link>
              <Link href="/about" className="hover:text-pink-500 transition">About</Link>
              <Link href="/contact" className="hover:text-pink-500 transition">Contact</Link>
            </nav>
          </div>
        </header>

        {/* Content */}
        <main className="pt-28 max-w-6xl mx-auto px-6">{children}</main>

        {/* Footer */}
        <footer className="mt-16 bg-gradient-to-r from-pink-700 to-black text-gray-300 text-center py-8 rounded-t-3xl">
          <p className="text-sm">&copy; 2025 DramaVerse — Where Emotions Perform</p>
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
