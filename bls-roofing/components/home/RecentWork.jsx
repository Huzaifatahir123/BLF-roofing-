
"use client";

import Images from "../../public/images/exports";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { TextAnimate } from "@/components/ui/text-animate";
import ProgressiveImage from "../ui/ProgressiveImage";

const projects = [
  {
    image: Images.tilesRoofingWork.src,
    alt: "Completed tiled roofing project",
  },
  {
    image: Images.newRoof.src,
    alt: "New roof installation",
  },
  {
    image: Images.flatRoofing.src,
    alt: "Completed flat roofing project",
  },
  {
    image: Images.slatingTiling.src,
    alt: "Completed slate roofing project",
  },
];

export default function RecentWork() {
  return (
    <section className="w-full bg-white px-3 sm:px-6 py-6 lg:px-8 xl:px-10">

      {/* Heading */}
      <div className="mb-3 flex items-center gap-5">
        <h2 className="shrink-0 text-3xl font-extrabold text-[#0d2e4f] max-lg:text-2xl max-sm:text-xl">
          <TextAnimate animation="slideLeft" once by="word">
            Our Recent Work
          </TextAnimate>
        </h2>

        <div className="h-[2px] flex-1 bg-secondary" />
      </div>

      {/* Project Images */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="h-32 overflow-hidden sm:h-36 lg:h-32"
          >
            <ProgressiveImage
              src={project.image}
              alt={project.alt}
              
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Gallery Link */}
      <div className="mt-2 flex justify-end">
        <Link
          href="/work"
          className="text-sm font-bold text-[#718b24] hover:underline sm:text-base"
        >
          Explore our project gallery
        </Link>
        <ArrowRight className="text-[#718b24]" />
      </div>

    </section>
  );
}
