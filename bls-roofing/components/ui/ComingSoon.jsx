
"use client";

import { motion } from "motion/react";

export default function ComingSoon({ title = "Page Coming Soon" }) {
  return (
    <section className="flex min-h-[65vh] w-full items-center justify-center bg-white px-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-xl text-center"
      >
        <span className="mb-5 inline-block rounded-full bg-secondary/20 px-5 py-2 text-sm font-bold text-primary">
          COMING SOON
        </span>

        <h1 className="mb-4 text-4xl font-extrabold text-primary sm:text-5xl">
          {title}
        </h1>

        <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
          We're working on something great. This page will be available soon.
          Thank you for your patience!
        </p>

        <div className="mx-auto mt-7 h-1.5 w-24 overflow-hidden rounded-full bg-gray-200">
          <motion.div
            className="h-full w-1/2 rounded-full bg-secondary"
            animate={{ x: ["-100%", "200%"] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
