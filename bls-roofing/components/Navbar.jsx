
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
              className={`flex flex-1 items-center justify-center px-1 py-3 font-semibold transition-colors duration-200
                ${
                  isActive
                    ? "bg-secondary text-primary"
                    : "text-white hover:bg-secondary hover:text-primary"
                }
              `}
            >
              {link.name}
            </Link>
          );
        })}

      </div>
    </nav>
  );
}
