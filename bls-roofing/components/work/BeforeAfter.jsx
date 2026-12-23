
"use client";

import { motion } from "motion/react";
import ProgressiveImage from "../ui/ProgressiveImage";
import Images from "@/public/images/exports";
export default function BeforeAfter({
  beforeImage,
  afterImage,
  location = "Project location, roofing work undertaken and materials used.",
}) {
  return (
    <section className="w-full bg-[#eef3e7] sm-px-6 px-3 py-6 lg:px-8 xl:px-10">
      {/* Heading */}
      <div className="mb-4 flex items-center gap-4">
        <h2 className="shrink-0 text-xl font-extrabold text-primary md:text-2xl">
          Before & After
        </h2>

        <div className="h-0.5 flex-1 bg-secondary" />
      </div>

      {/* Before and After Images */}
      <div className="flex w-full flex-col gap-3 md:flex-row">

        {/* Before */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative flex min-h-40 h-47.5 w-full items-center justify-center overflow-hidden rounded-lg border border-gray-400 bg-[#edf2f2] p-2 md:w-1/2"
        >
           <div className="bg-primary px-4 text-[10px] py-1 font-bold mt-2 ml-2 uppercase text-white absolute top-0 left-0 z-999">before</div>
            <ProgressiveImage
              src={Images.before.src}
              alt="Roof before renovation"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
        
        </motion.div>

        {/* After */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative flex min-h-40 h-47.5 w-full items-center justify-center overflow-hidden rounded-lg border border-gray-400 bg-[#edf2f2] p-2 md:w-1/2"
        >
            <div className="bg-primary px-4 text-[10px] py-1 font-bold mt-2 ml-2 uppercase text-white absolute top-0 left-0 z-999">After</div>
            <ProgressiveImage
              src={Images.after.src}
              alt="Roof after renovation"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          
        </motion.div>

      </div>

      {/* Project Information */}
      <p className="mt-2 text-xs leading-relaxed text-gray-700">
        {location}
      </p>
    </section>
  );
}
