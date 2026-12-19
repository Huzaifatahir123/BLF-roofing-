"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const DEFAULT_PHONES = [
  { label: "07555 624 377", href: "tel:07555624377" },
  { label: "01507 235 155", href: "tel:01507235155" },
];

// Edit your navigation links here
const DEFAULT_LINKS = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about" },
  { title: "Roofing Services", href: "/services" },
  { title: "Our Work", href: "/work" },
  { title: "Contact Us", href: "/contact" },
];

function LogoFallback() {
  return (
    <div className="flex flex-col items-center gap-1 text-primary">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {["B", "L", "S"].map((letter) => (
          <span
            key={letter}
            className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-primary text-2xl font-extrabold sm:h-14 sm:w-14 sm:text-3xl"
          >
            {letter}
          </span>
        ))}
      </div>

      <span className="border-b-2 border-secondary pb-0.5 text-sm font-extrabold tracking-wide sm:text-base">
        ROOFING SPECIALIST LTD
      </span>

      <span className="text-[11px] italic sm:text-xs">
        All Aspects of Roofing Undertaken
      </span>
    </div>
  );
}

export default function Header({
  logoSrc,
  logoAlt = "BLS Roofing Specialist Ltd",
  homeHref = "/",
  phones = DEFAULT_PHONES,
  location = "Lincolnshire",
  radius = "60-mile coverage radius",
  emergency = "24-hour emergency service",
  menuLinks = DEFAULT_LINKS,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white">
      {/* MOBILE HEADER - Below 640px */}
      <div className="flex items-center justify-between px-4 py-3 sm:hidden">
        {/* Mobile Logo */}
        <a
          href={homeHref}
          aria-label="BLS Roofing Specialist Ltd home"
          className="flex items-center gap-3"
        >
          {logoSrc ? (
            <img src={logoSrc} alt={logoAlt} className="h-16 w-auto" />
          ) : (
            <>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-primary text-lg font-extrabold text-primary">
                BLS
              </div>

              <div className="flex flex-col">
                <span className="text-sm font-extrabold leading-tight text-primary">
                  ROOFING
                  <br />
                  SPECIALIST LTD
                </span>
                <span className="text-[10px] italic text-primary">
                  All Aspects of Roofing Undertaken
                </span>
              </div>
            </>
          )}
        </a>

        {/* Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-secondary"
        >
          <Menu
            size={28}
            className={`absolute transition-all duration-300 ease-in-out ${
              menuOpen
                ? "rotate-90 scale-0 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          />

          <X
            size={28}
            className={`absolute transition-all duration-300 ease-in-out ${
              menuOpen
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-0 opacity-0"
            }`}
          />
        </button>
      </div>

      <div
        className={`grid bg-primary transition-[grid-template-rows] duration-300 ease-in-out sm:hidden ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            className={`flex flex-col px-4 transition-opacity duration-300 ${
              menuOpen ? "opacity-100" : "opacity-0"
            }`}
          >
            {menuLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 px-3 py-3 font-semibold text-white transition-colors duration-200 hover:bg-secondary hover:text-primary"
              >
                {link.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* EXISTING DESKTOP HEADER - 640px and above */}
      <div className="hidden w-full flex-col items-center gap-5 px-4 py-4 sm:flex sm:flex-row sm:px-6 lg:items-center lg:gap-12 lg:px-8">
        {/* Logo */}
        <a
          href={homeHref}
          aria-label="BLS Roofing Specialist Ltd home"
          className="flex shrink-0 items-center gap-8"
        >
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={logoAlt}
              className="h-24 w-auto sm:h-28 lg:h-32"
            />
          ) : (
            <LogoFallback />
          )}
        </a>

        {/* Phones + Location */}
        <div className="flex w-full items-center justify-center gap-4 sm:w-auto lg:gap-12">
          {/* Phone Numbers */}
          <div className="flex flex-col justify-center gap-1 border-l-2 border-secondary pl-4">
            {phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="font-extrabold leading-snug text-primary hover:underline sm:text-2xl"
              >
                {phone.label}
              </a>
            ))}
          </div>

          {/* Location */}
          <div className="flex flex-col justify-center border-l-2 border-secondary pl-4">
            <span className="font-bold leading-snug text-primary sm:text-2xl">
              {location}
            </span>

            <span className="font-semibold text-primary sm:text-base">
              {radius}
            </span>

            <span className="font-semibold text-secondary brightness-75 sm:text-base">
              {emergency}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
