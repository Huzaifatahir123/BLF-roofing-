
"use client";

import { motion } from "motion/react";
import ProgressiveImage from "../ui/ProgressiveImage";
import Images from "@/public/images/exports";

const services = [
  {
    title: "New Roofs & Pitched Roofing",
    image: Images.newRoof.src,
    description: "New installations and replacement roofs.",
    points: [
      "Complete new roofs and replacement roofs",
      "Slate roofing and tiled roofing",
      "Ridge tile repairs and replacement",
      "Dry ridge and dry verge systems",
      "Leadwork",
    ],
  },
  {
    title: "Roof Repairs & Maintenance",
    image: Images.roofRepair.src,
    description: "From minor repairs to storm damage.",
    points: [
      "General and emergency roof repairs",
      "Storm damage and insurance-related work",
      "Roof inspections and roof leak detection",
      "Roof maintenance",
    ],
  },
  {
    title: "Flat Roofing",
    image: Images.flatRoofing.src,
    description: "Solutions for garages, extensions and other properties.",
    points: [
      "GRP fibreglass roofing and EPDM rubber roofing",
      "Felt roofing and flat roof repairs",
      "Garage roofing and extension roofing",
    ],
  },
  {
    title: "Additional Roofing & Roofline",
    image: Images.faciasSofits.src,
    description: "Maintain and protect your roof and roofline.",
    points: [
      "Fascias and soffits",
      "Guttering installation, repairs and cleaning",
      "Chimney repairs, repointing and removal",
      "Roof cleaning and moss removal",
      "Roof insulation",
      "Roof windows and skylights",
    ],
  },
];

export default function RoofingServicesOverview() {
  return (
    <section className="w-full bg-white px-3 sm:px-6 py-8 lg:px-8 xl:px-10">

      {/* Heading */}
      <div className="mb-4 flex items-center gap-4">
        <h2 className="shrink-0 text-xl font-extrabold text-primary md:text-2xl">
          All aspects of roofing undertaken
        </h2>

        <div className="h-0.5 flex-1 bg-secondary" />
      </div>

      {/* Services Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
        className="grid grid-cols-1 gap-3 md:grid-cols-2"
      >
        {services.map((service) => (
          <motion.div
            key={service.title}
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: "easeOut" },
              },
            }}
            className="flex flex-col overflow-hidden rounded-lg border border-gray-300 bg-white"
          >
            {/* Service Image */}
            <div className="relative h-[150px] w-full overflow-hidden">
              <ProgressiveImage
                src={service.image}
                alt={service.title}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Service Content */}
            <div className="flex flex-1 flex-col px-3 py-2">
              <h3 className="text-base font-extrabold leading-tight text-primary md:text-lg">
                {service.title}
              </h3>

              <p className="mt-1 text-xs text-gray-700 md:text-sm">
                {service.description}
              </p>

              <ul className="mt-2 list-disc space-y-0.5 pl-4 text-xs text-gray-700 marker:text-secondary md:text-sm">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {/* Quote Link */}
              <div className="mt-auto flex justify-end pt-3">
                <a
                  href="/contact"
                  className="text-xs font-bold text-[#829b32] transition-colors hover:text-primary"
                >
                  Request a quote &gt;
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
