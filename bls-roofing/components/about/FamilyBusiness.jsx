
"use client";

import { motion } from "motion/react";
import ProgressiveImage from "../ui/ProgressiveImage";
import Images from "@/public/images/exports";
import { TextAnimate } from "../ui/text-animate";

export default function FamilyBusiness() {
  return (
    <section className="w-full px-3 sm:px-6 py-6 lg:px-8 xl:px-10">
      <div className="flex w-full flex-col gap-2 items-stretch md:flex-row">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex w-full flex-col justify-center md:w-1/2"
        >
           <TextAnimate className="mb-4 text-2xl font-extrabold leading-tight text-primary md:text-3xl" animation="slideLeft" once by="word" >

          
            A family-run business built on trust
          
        </TextAnimate>

          <p className="mb-4 text-sm leading-relaxed text-gray-700 md:text-base">
            Roofing has been a family trade for BLS Roofing Specialist Ltd.
            With over three decades of experience and a team of six, we
            undertake roofing projects of all sizes, offering a personal,
            reliable service with close attention to detail.
          </p>

          <p className="text-sm leading-relaxed text-gray-700 md:text-base">
            We believe that outstanding work and customer satisfaction go
            hand in hand. Every job is personally managed or supervised by
            the business owners.
          </p>
        </motion.div>

        {/* Right Image */}
        <motion.div
  initial={{ opacity: 0, x: 25 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
  className="relative min-h-[280px] w-full h-[144px] overflow-hidden rounded-lg border border-gray-400 p-2 md:w-1/2"
>
  <ProgressiveImage
    src={Images.Van.src}
    alt="BLS Specialist LTD Van"
    priority
    sizes="(max-width:768px) 100vw,50vw"
    className="object-cover w-full h-full"
  />
</motion.div>

      </div>
    </section>
  );
}
