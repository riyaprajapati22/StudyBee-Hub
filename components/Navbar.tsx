"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-yellow-100 backdrop-blur-md text-black shadow-lg border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3 min-w-0"
          onClick={closeMenu}
        >
          <Image
            src="/logo.png"
            alt="StudyBee Hub"
            width={60}
            height={60}
            className="
              w-12 h-12
              sm:w-14 sm:h-14
              md:w-[60px] md:h-[60px]
              rounded-full
              bg-white
              p-1
              border-2
              border-yellow-400
              flex-shrink-0
            "
          />

          <div className="min-w-0">
            <h1 className="font-luxury text-lg sm:text-2xl md:text-3xl font-bold text-black truncate">
              Study <span className="text-yellow-600">Bee</span> Hub
            </h1>

            <p className="text-gray-800 text-[10px] sm:text-xs md:text-sm truncate">
              Learn • Grow • Achieve
            </p>
          </div>
        </Link>

        {/* Hamburger Button */}
        <button
          onClick={() => setOpen(!open)}
          className="
            p-2
            rounded-xl
            hover:bg-yellow-500/20
            transition-all
            duration-300
            flex-shrink-0
          "
          aria-label="Toggle Menu"
        >
          {open ? (
            <X size={32} className="text-yellow-600" />
          ) : (
            <Menu size={32} className="text-yellow-600" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open
            ? "max-h-[500px] border-t border-yellow-500"
            : "max-h-0"
        }`}
      >
        <div className="bg-yellow-50">

          <Link
            href="/"
            onClick={closeMenu}
            className="
              block
              px-6
              py-5
              text-base
              text-black
              hover:bg-yellow-400
              font-medium
              transition-all
              duration-300
            "
          >
            🏠 Home
          </Link>

          <Link
            href="/about"
            onClick={closeMenu}
            className="
              block
              px-6
              py-5
              text-base
              text-black
              hover:bg-yellow-400
              font-medium
              transition-all
              duration-300
            "
          >
            📖 About
          </Link>

          <Link
            href="/services"
            onClick={closeMenu}
            className="
              block
              px-6
              py-5
              text-base
              text-black
              hover:bg-yellow-400
              font-medium
              transition-all
              duration-300
            "
          >
            🎓 Services
          </Link>

          <Link
            href="/subjects"
            onClick={closeMenu}
            className="
              block
              px-6
              py-5
              text-base
              text-black
              hover:bg-yellow-400
              font-medium
              transition-all
              duration-300
            "
          >
            📚 Subjects
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="
              block
              px-6
              py-5
              text-base
              text-black
              hover:bg-yellow-400
              font-medium
              transition-all
              duration-300
            "
          >
            💬 Contact
          </Link>

        </div>
      </div>
    </nav>
  );
}