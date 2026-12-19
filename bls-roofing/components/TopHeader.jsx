
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

import {
  headerContainerVariants,
  headerItemVariants,
  mobileMenuVariants,
  mobileLinksContainerVariants,
  mobileLinkVariants,
} from "./animations/variants";

const DEFAULT_PHONES = [
  { label: "07555 624 377", href: "tel:07555624377" },
  { label: "01507 235 155", href: "tel:01507235155" },
];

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

      {/* MOBILE HEADER */}
      <div className="flex items-center justify-between px-4 py-3 sm:hidden">

        <motion.a
          href={homeHref}
          aria-label="BLS Roofing Specialist Ltd home"
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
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
        </motion.a>

        {/* MENU BUTTON */}
        <motion.button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-secondary"
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.2 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="absolute"
              >
                <X size={28} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="absolute"
              >
                <Menu size={28} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* MOBILE DROPDOWN */}
      <motion.div
        variants={mobileMenuVariants}
        initial="closed"
        animate={menuOpen ? "open" : "closed"}
        className="overflow-hidden bg-primary sm:hidden"
        style={{ pointerEvents: menuOpen ? "auto" : "none" }}
        aria-hidden={!menuOpen}
      >
        <motion.nav
          variants={mobileLinksContainerVariants}
          initial="closed"
          animate={menuOpen ? "open" : "closed"}
          className="flex flex-col px-4"
        >
          {menuLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              variants={mobileLinkVariants}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="border-b border-white/10 px-3 py-3 font-semibold text-white transition-colors duration-200 hover:bg-secondary hover:text-primary"
            >
              {link.title}
            </motion.a>
          ))}
        </motion.nav>
      </motion.div>

      {/* DESKTOP HEADER */}
      <motion.div
        variants={headerContainerVariants}
        initial="hidden"
        animate="visible"
        className="hidden w-full flex-col items-center gap-5 px-4 py-4 sm:flex sm:flex-row sm:px-6 lg:items-center lg:gap-12 lg:px-8"
      >
        {/* LOGO */}
        <motion.a
          variants={headerItemVariants}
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
        </motion.a>

        {/* PHONES + LOCATION */}
        <motion.div
          variants={headerItemVariants}
          className="flex w-full items-center justify-center gap-4 sm:w-auto lg:gap-12"
        >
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
        </motion.div>
      </motion.div>
    </header>
  );
}
