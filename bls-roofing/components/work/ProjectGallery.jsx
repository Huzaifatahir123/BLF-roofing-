
"use client";

import { motion } from "motion/react";
import ProgressiveImage from "../ui/ProgressiveImage";
import Images from "@/public/images/exports";

const projects = [
  {
    title: "New roof installations",
    image: Images.roofRepair.src,
    description: "Project details to be supplied.",
  },
  {
    title: "Tiled roof replacements",
    image: Images.newRoof.src,
    description: "Project details to be supplied.",
  },
  {
    title: "Flat roofing projects",
    image: Images.flatRoofing.src,
    description: "Project details to be supplied.",
  },
  {
    title: "Pitched roof projects",
    image: Images.leadWork.src,
    description: "Project details to be supplied.",
  },
  {
    title: "Chimney and ridge work",
    image: Images.chimmny.src,
    description: "Project details to be supplied.",
  },
  {
    title: "Fascias and guttering",
    image: Images.faciasSofits.src,
    description: "Project details to be supplied.",
  },
];

export default function ProjectGallery() {
  return (
    <section className="w-full bg-white px-3 sm:px-6 py-6 lg:px-8 xl:px-10">

      {/* Heading */}
      <div className="mb-2 flex items-center gap-4">
        <h2 className="shrink-0 text-xl font-extrabold text-primary md:text-2xl">
          Project Gallery
        </h2>

        <div className="h-0.5 flex-1 bg-secondary" />
      </div>

      <p className="mb-5 text-xs leading-relaxed text-gray-600 md:text-sm">
        A selection of the types of work we undertake. The final gallery will
        feature BLS Roofing&apos;s own project photographs and descriptions.
      </p>

      {/* Gallery Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <motion.div
            key={project.title}
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.45,
                  ease: "easeOut",
                },
              },
            }}
            className="overflow-hidden rounded-md border border-gray-300 bg-white"
          >
            {/* Project Image */}
            <div className="relative h-[120px] w-full overflow-hidden">
              <ProgressiveImage
                src={project.image}
                alt={project.title}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Project Details */}
            <div className="px-2 py-1.5">
              <h3 className="text-sm font-extrabold leading-tight text-primary">
                {project.title}
              </h3>

              <p className="mt-0.5 text-[11px] text-gray-500">
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
