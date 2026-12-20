import React from "react";
import { TextAnimate } from "@/components/ui/text-animate";

const Introduction = () => {
  return (
    <section className="flex w-full items-center gap-6 px-6 py-12 max-md:flex-col max-md:items-start max-md:gap-4 sm:px-8 lg:px-12">

      {/* Heading */}
      <div className="w-[35%] shrink-0 max-md:w-full">
        <h2 className="text-3xl font-extrabold leading-tight text-[#0d2e4f] max-lg:text-2xl max-sm:text-xl">
          <TextAnimate animation="slideLeft" once by="word">
            Welcome to BLS Roofing Specialist Ltd
          </TextAnimate>
        </h2>
      </div>

      {/* Divider */}
      <div className="min-h-20 w-1 shrink-0 self-stretch bg-secondary max-md:min-h-0 max-md:h-1 max-md:w-full" />

      {/* Description */}
      <div className="flex-1">
        <p className="text-base leading-relaxed text-gray-700 max-sm:text-sm">
          A family-run roofing business with over 30 years of experience.
          From small repairs and maintenance to complete new roofs and
          replacements, we pride ourselves on attention to detail,
          reliability and quality workmanship. Every job is personally
          managed or supervised by the owner.
        </p>
      </div>

    </section>
  );
};

export default Introduction;