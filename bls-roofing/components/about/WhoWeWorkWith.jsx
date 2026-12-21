
"use client";

import { motion } from "motion/react";
import { TextAnimate } from "../ui/text-animate";

const clients = [
  "Homeowners & landlords",
  "Property management companies",
  "Builders & property developers",
  "Commercial businesses",
  "Industrial & agricultural properties",
  "Insurance-related work",
];

export default function WhoWeWorkWith() {
  return (
    <section className="w-full bg-white px-6 py-8 lg:px-8 xl:px-10">
      <div className="w-full">

        {/* Heading */}
        <div className="mb-5 flex items-center gap-4">
          <TextAnimate className="shrink-0 text-xl font-extrabold text-primary md:text-2xl" animation="slideLeft" once by="word">
                Who we work with
          </TextAnimate>
         

          <div className="h-0.5 flex-1 bg-secondary" />
        </div>

        {/* Client Categories */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {clients.map((client) => (
            <motion.div
              key={client}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, ease: "easeOut" },
                },
              }}
              className="flex min-h-[42px] items-center border-l-[3px] border-secondary bg-[#f0f2ef] px-2 py-2"
            >
              <span className="text-xs font-bold text-primary md:text-sm">
                {client}
              </span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
