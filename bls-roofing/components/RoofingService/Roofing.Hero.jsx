"use client";

import React from "react";
import { TextAnimate } from "@/components/ui/text-animate";
import Images from "../../public/images/exports.js";
import ProgressiveImage from "../ui/ProgressiveImage.jsx";
const Hero = () => {
  return (
    <div className="flex  w-full flex-row max-md:flex-col">
      {/* Hero Content */}
      <div className="flex  w-1/2 flex-col items-center justify-center gap-4 bg-primary px-3 py-6 sm:px-6 lg:px-8 xl:px-10 max-md:w-full">
        <div className="flex flex-col gap-2 self-start">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            <TextAnimate animation="slideLeft" once by="word">
              Our Roofing
            </TextAnimate>
          </h1>

          <h1 className="text-4xl font-bold text-secondary md:text-5xl">
            <TextAnimate animation="slideLeft" once by="word">
              Services
            </TextAnimate>
          </h1>
        </div>

        <div className="self-start">
          <TextAnimate
            className="text-md italic font-normal text-white"
            animation="slideLeft"
            once
            by="word"
          >
            Complete roofing solutions for homes, businesses and larger
            properties.
          </TextAnimate>
        </div>

        {/* Buttons - No Animation */}
      </div>

      {/* Hero Image */}
      <div className="relative flex h-auto w-1/2 overflow-hidden bg-cover bg-center max-md:min-h-[300px] max-md:w-full max-sm:min-h-[250px]">
        {/* Progressive Background Image */}
        <div className="absolute inset-0">
          <ProgressiveImage
            src={Images.tilesRoofingWork.src}
            alt="BLS Roofing Specialist"
            priority
           sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center"
          />
        </div>

        {/* Experience Badge */}

        <a
          href="/contact"
          className="rounded-full hover:underline bg-secondary text-[#0d2e4f] font-bold max-sm:text-sm max-[500px]:p-2 px-4 py-2 absolute bottom-5 right-5 z-10 content-center"
        >
          Request a free Quote
        </a>
      </div>
    </div>
  );
};

export default Hero;
