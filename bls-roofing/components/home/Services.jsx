"use client";

import React from "react";
import { motion } from "motion/react";
import { TextAnimate } from "@/components/ui/text-animate";
import Images from "../../public/images/exports";
import ProgressiveImage from "../ui/ProgressiveImage";
import { staggerItemVariants ,staggerContainerVariants } from "../animations/variants";

const services = [
  {
    title: "Roof Repairs",
    description: "Repairs, leak detection and maintenance.",
    image: Images.roofRepair.src,
  },
  {
    title: "New Roofs & Re-roofs",
    description: "Complete installations and replacements.",
    image: Images.newRoof.src,
  },
  {
    title: "Flat Roofing",
    description: "GRP, EPDM and felt roofing.",
    image: Images.flatRoofing.src,
  },
  {
    title: "Slating & Tiling",
    description: "Professional slate and tiled roofs.",
    image: Images.slatingTiling.src,
  },
  {
    title: "Leadwork",
    description: "Roof leadwork and weatherproofing.",
    image: Images.leadWork.src,
  },
  {
    title: "Fascias, Soffits & Guttering",
    description: "Installation, repairs and cleaning.",
    image: Images.faciasSofits.src,
  },
  {
    title: "Chimney & Ridge Work",
    description: "Chimney repairs and ridge systems.",
    image: Images.chimmny.src,
  },
  {
    title: "Storm Damage",
    description: "Emergency repairs and insurance work.",
    image: Images.stormDamage.src,
  },
];

const Services = () => {
  return (
    <section className="w-full bg-white  px-3 sm:px-6  py-6 lg:px-8 xl:px-10">
      {/* Section Heading */}
      <div className="mb-4 flex items-center gap-5">
        <h2 className="shrink-0 text-3xl font-extrabold text-[#0d2e4f] max-sm:text-2xl">
          <TextAnimate animation="slideLeft" once by="word">
            Our Roofing Services
          </TextAnimate>
        </h2>

        <div className="h-[2px] flex-1 bg-secondary" />
      </div>

      {/* Services Grid */}
      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
          whileInView="visible"
  viewport={{ once: true, amount: 0.5 }}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map((service) => (
          <motion.div

            variants={staggerItemVariants}

            key={service.title}
            className="flex h-28 overflow-hidden rounded-xl border border-gray-300 bg-white sm:h-32"
          >
            {/* Text */}
            <div className="flex min-w-0 flex-1 flex-col justify-between p-3">
              <h3 className="text-base font-extrabold leading-tight text-primary">
                {service.title}
              </h3>

              <p className="text-sm leading-snug text-gray-700">
                {service.description}
              </p>
            </div>

            {/* Image */}
            <div className="w-[34%]  shrink-0 overflow-hidden">
              <ProgressiveImage
                src={service.image}
                alt={service.title}
                loading="lazy"
                
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Services;
