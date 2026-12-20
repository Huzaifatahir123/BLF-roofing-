
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Roofing Services", href: "/services" },
  { name: "Our Work", href: "/work" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="w-full bg-primary text-white max-[640px]:hidden">
      <div className="flex w-full">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative flex flex-1 items-center justify-center px-1 py-3 font-semibold transition-colors duration-200 ${
                isActive
                  ? "text-primary"
                  : "text-white hover:text-secondary"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="navbar-active-background"
                  className="absolute inset-0 bg-secondary"
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 22,
                  }}
                />
              )}

              <span className="relative z-10">
                {link.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
