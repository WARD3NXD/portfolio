"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function Navbar() {
  const navItems = [
    {
      label: 'About Me',
      href: '/',
    },
    {
      label: 'Projects',
      href: '/',
    },
    {
      label: "Let's Talk",
      href: '/',
    },
  ];

  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="reletive w-full place-content-center">
      <div className="mx-auto flex items-center justify-between py-2 bg-black/10 backdrop-blur-2xl md:px-[24px] md:mt-4 md:max-w-[1600px]">

        {/* Logo */}
        <a href="/" className="hidden md:block text-2xl font-display">
          Mehul Mewada
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {/* Desktop Navigation */}
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.label}
              className="hover:bg-white/10 md:py-4 md:px-10 rounded-md"
            >
              <span> {item.label} </span>
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile Navigation */}

      <div className="md:hidden fixed inset-0 z-90 flex flex-col w-full">
        {/* Logo */}
        <div className="flex flex-row w-full justify-between px-4 py-2 items-center bg-zinc/40 backdrop-blur-2xl">
          <a href="/" className="md:hidden text-2xl font-display">
            Mehul Mewada
          </a>
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="relative flex h-10 w-10 items-center justify-center md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <Menu
              className={`absolute transition-all duration-300 ${
                isOpen
                  ? "rotate-90 opacity-0"
                  : "rotate-0 opacity-100"
              }`}
              size={24}
            />

            <X
              className={`absolute transition-all duration-300 ${
                isOpen
                  ? "rotate-0 opacity-100"
                  : "-rotate-90 opacity-0"
              }`}
              size={24}
            />
          </button>
        </div>

        <div
          className={`bg-zinc/40 h-svh backdrop-blur-2xl transition-all duration-300 md:hidden ${
            isOpen
              ? "visible opacity-100"
              : "invisible opacity-0"
          }`}
        >
          <nav className="flex h-full flex-col p-4 uppercase tracking-widest">
            {navItems.map((item) => (
              <a
                href={item.href}
                className="text-2xl transition-transform duration-300 text-white flex flex-row w-full mx auto spacebetween items-center py-6 border-t border-b border-white/10"
                key={item.label}
              >
                <span className="w-full">{item.label}</span>
                <ArrowRight strokeWidth={1} />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}