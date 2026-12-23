
"use client";

import { motion } from "motion/react";

export default function EmergencyRoofingCTA() {
  return (
    <section className="w-full bg-[#eef3e7] px-3 py-6 sm:px-6 lg:px-8 xl:px-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex w-full flex-col items-start justify-between gap-3 sm:flex-row sm:items-center"
      >
        {/* Text */}
        <div>
          <h2 className="text-lg font-extrabold leading-tight text-primary md:text-xl">
            24-hour emergency roofing service
          </h2>

          <p className="mt-0.5 text-xs text-gray-700 md:text-sm">
            Call us for urgent roof repairs or storm damage.
          </p>
        </div>

        {/* Call Button */}
        <a
          href="tel:07555624377"
          className="inline-flex min-w-[130px] items-center justify-center rounded-full bg-primary px-10 py-2 text-md font-bold text-white transition-colors duration-300 hover:bg-secondary hover:text-primary"
        >
          07555 624 377
        </a>
      </motion.div>
    </section>
  );
}
