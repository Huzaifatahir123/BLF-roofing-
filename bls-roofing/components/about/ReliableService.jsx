"use client";

import { motion } from "motion/react";
import ProgressiveImage from "../ui/ProgressiveImage";
import Images from "@/public/images/exports";

export default function ReliableService() {
  return (
    <section className="w-full bg-[#eef3e7] px-6 py-6 lg:px-8 xl:px-10">
      <div className="flex w-full flex-col  items-stretch gap-6 md:flex-row">
        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="flex w-full flex-col justify-center md:w-1/2"
        >
          <h2 className="mb-3 text-2xl font-extrabold leading-tight text-primary md:text-3xl">
            Reliable service, from start to finish
          </h2>

          <p className="text-sm leading-relaxed text-gray-700 md:text-base">
            Free initial roof inspections, no-obligation written quotations,
            insurance quotations and weekend appointments are available.
            Before-and-after photographs can be provided. Manufacturer
            guarantees are available where applicable, subject to product terms.
          </p>
        </motion.div>
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative min-h-[220px] h-[144px] w-full overflow-hidden md:w-1/2"
        >
          <ProgressiveImage
            src={Images.tilesRoofingWork.src}
            alt="Roofing work by BLS Roofing Specialist"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
