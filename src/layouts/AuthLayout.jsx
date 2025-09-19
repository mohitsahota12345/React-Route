import React from "react";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100 font-sans">
      {/* Navbar */}
      <header className="bg-black text-white py-6 shadow-lg border-b border-gray-700">
        <h1 className="text-3xl font-extrabold text-center tracking-wider uppercase animate-pulse">
          Textbook.Com
        </h1>
      </header>

      {/* Main Section */}
      <main
  className="flex-grow flex items-center justify-center p-6 min-h-screen"
  style={{
    backgroundImage: "url('/book8.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  {children}
</main>



      {/* Footer */}
      <footer className="bg-black text-white py-4 text-center text-sm border-t border-gray-700">
        © 2025 Textbook.Com. All rights reserved.
      </footer>
    </div>
  );
}
