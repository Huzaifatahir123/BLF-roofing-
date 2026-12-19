
"use client";

import React from "react";
import { TextAnimate } from "@/components/ui/text-animate";
import Images from "../../public/images/exports.js";

const Hero = () => {
  return (
    <div className="flex h-full w-full flex-row max-md:flex-col">
      {/* Hero Content */}
      <div className="flex h-full w-1/2 flex-col items-center justify-center gap-4 bg-primary px-3 py-6 sm:px-6 lg:px-8 xl:px-10 max-md:w-full">
        <div className="flex flex-col gap-2 self-start">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            <TextAnimate animation="slideLeft" by="character">
              Trusted Roofing
            </TextAnimate>
          </h1>

          <h1 className="text-4xl font-bold text-white md:text-5xl">
            <TextAnimate animation="slideLeft" by="character">
              Specialists Across
            </TextAnimate>
          </h1>

          <h1 className="text-4xl font-bold text-secondary md:text-5xl">
            <TextAnimate animation="slideLeft" by="character">
              Lincolnshire
            </TextAnimate>
          </h1>
        </div>

        <div className="self-start">
          <p className="text-md italic font-normal text-white">
            <TextAnimate animation="slideLeft" by="character">
              All aspects of roofing undertaken
            </TextAnimate>
          </p>
        </div>

        {/* Buttons - No Animation */}
        <div className="flex flex-wrap gap-2 self-start max-sm:w-full">
          <a
            href="/contact"
            className="rounded-full bg-secondary text-[#0d2e4f] font-bold max-sm:text-sm max-[500px]:p-2 px-4 py-2 content-center"
          >
            Request a free Quote
          </a>

          <a
            href="tel:+447555624377"
            className="rounded-full border-2 border-white px-4 py-2 max-sm:text-sm max-[500px]:p-2 text-white content-center"
          >
            Call 07555 624 377
          </a>
        </div>
      </div>

      {/* Hero Image */}
      <div
        style={{
          backgroundImage: `url("${Images.heroImage.src}")`,
        }}
        className="relative flex h-auto w-1/2 bg-cover bg-center max-md:min-h-[300px] max-md:w-full max-sm:min-h-[250px]"
      >
        {/* Experience Badge */}
        <div className="absolute bottom-5 right-5 flex h-34 w-34 shrink-0 flex-col items-center justify-center rounded-full border-[5px] border-secondary bg-primary text-center text-white sm:h-36 sm:w-36">
          <span className="text-sm font-bold tracking-wide">OVER</span>

          <span className="text-5xl font-extrabold leading-none text-secondary">
            30
          </span>

          <span className="mt-1 text-xs font-bold leading-tight">
            YEARS
            <br />
            EXPERIENCE
          </span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
