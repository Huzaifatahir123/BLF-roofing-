
"use client";

import Link from "next/link";
import { TextAnimate } from "@/components/ui/text-animate";

export default function CallToAction({heading,paragraph}) {
  
  return (
    <section className="w-full border-b-4 border-secondary bg-primary px-6 py-5 sm:px-8 lg:px-10">

      <div className="flex items-center justify-between gap-5 max-sm:flex-col max-sm:items-start">

        {/* Text */}
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-extrabold text-white max-lg:text-2xl max-sm:text-xl">
            <TextAnimate animation="slideLeft" once by="word">
              {heading}
            </TextAnimate>
          </h2>

          
            <TextAnimate  className="text-base text-gray-200 max-sm:text-sm" animation="slideLeft" once by="word">
              {paragraph}
            </TextAnimate>
          
        </div>

        {/* Button - No Animation */}
        <Link
          href="/contact"
          className="shrink-0 rounded-full bg-secondary px-6 py-3 font-bold text-primary hover:underline max-sm:w-full max-sm:text-center"
        >
          Request a Free Quote
        </Link>

      </div>

    </section>
  );
}
