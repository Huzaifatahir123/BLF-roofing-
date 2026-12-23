
"use client";

import { motion } from "motion/react";

export default function CustomerFeedback() {
  return (
    <section className="w-full hidden bg-white px-3 sm-px-6 py-5 lg:px-8 xl:px-10">
      {/* Heading */}
      <div className="mb-3 flex items-center gap-4">
        <h2 className="shrink-0 text-xl font-extrabold text-primary md:text-2xl">
          Customer Feedback
        </h2>

        <div className="h-0.5 flex-1 bg-secondary" />
      </div>

      {/* Feedback Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex min-h-[38px] w-full items-center border-l-[3px] border-secondary bg-[#f0f2ef] px-2 py-2"
      >
        <p className="text-xs leading-relaxed text-gray-500 md:text-sm">
          Approved customer testimonials will be added here once supplied.
        </p>
      </motion.div>
    </section>
  );
}
