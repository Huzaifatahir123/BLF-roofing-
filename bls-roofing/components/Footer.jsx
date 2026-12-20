
"use client";

import Link from "next/link";
import { TextAnimate } from "@/components/ui/text-animate";

const phones = [
  { label: "07555 624 377", href: "tel:07555624377" },
  { label: "01507 235 155", href: "tel:01507235155" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t-4 border-secondary bg-primary px-6 py-5 text-white sm:px-8 lg:px-10">

      <div className="flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">

        {/* Tagline */}
        <div className="flex flex-col">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            <TextAnimate animation="slideLeft" once by="word">
              Built to Protect.
            </TextAnimate>
          </h2>

          <h2 className="text-2xl font-extrabold leading-tight text-secondary sm:text-3xl">
            <TextAnimate animation="slideLeft" once by="word">
              Built to Last.
            </TextAnimate>
          </h2>
        </div>

        {/* Phone Numbers */}
        <div className="flex flex-col gap-1">
          {phones.map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              className="text-xl font-extrabold leading-tight hover:underline sm:text-2xl"
            >
              <TextAnimate animation="slideLeft" once by="word">
                {phone.label}
              </TextAnimate>
            </a>
          ))}
        </div>

        {/* Footer Links */}
        <div className="flex flex-col border-l-2 border-secondary pl-6 max-md:border-l-0 max-md:border-t-2 max-md:pl-0 max-md:pt-4">
          
            <TextAnimate animation="slideLeft" className="font-bold text-secondary" once by="word">
               24-hour emergency service
            </TextAnimate>
          

          <nav className="mt-1 flex flex-wrap gap-2 text-sm text-gray-200">
            <Link href="/" className="hover:text-secondary">
              <TextAnimate animation="slideLeft" once by="word">
                Home
              </TextAnimate>
            </Link>

            <span>·</span>

            <Link href="/services" className="hover:text-secondary">
              <TextAnimate animation="slideLeft" once by="word">
                Services
              </TextAnimate>
            </Link>

            <span>·</span>

            <Link href="/contact" className="hover:text-secondary">
              <TextAnimate animation="slideLeft" once by="word">
                Contact
              </TextAnimate>
            </Link>
          </nav>

          <Link
            href="/"
            className="mt-1 text-sm text-gray-200 hover:text-secondary"
          >
            <TextAnimate animation="slideLeft" once by="word">
              Privacy
            </TextAnimate>
          </Link>
        </div>

      </div>
    </footer>
  );
}
