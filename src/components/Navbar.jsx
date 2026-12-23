import React, { useEffect, useState } from "react";
import { navLinks } from "../data/data";
import { MenuIcon } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handelScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handelScroll);
    return () => window.removeEventListener("scroll", handelScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 z-20 px-auto w-full transition-all duration-300 ${
          scrolled ? "bg-white/70 backdrop-blur-md" : "bg - transparent"
        } `}
      >
        <div className="flex items-center justify-between font-medium py-4 mx-auto max-w-7xl">
          <a href="/">
            <img src="/assets/logo.svg" alt="logo" />
          </a>
          {/* Navication links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-zinc-600"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="#booking-process"
            className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full transition"
          >
            Book a table
          </a>
          {/* Mobile dropdown */}
          <div className="relative inline-block md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              className=" bg-zinc-800 p-1 text-white rounded-md aspect-square cursor-pointer"
            >
              <MenuIcon />
            </button>
            {isOpen && (
              <div className="absolute top-full right-0 mt-2 w-40 bg-white shadow-lg rounded-md z-20">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-2 hover:bg-zinc-100"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
