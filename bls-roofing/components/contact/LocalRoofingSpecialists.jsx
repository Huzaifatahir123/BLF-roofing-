
"use client";

import { TextAnimate } from "@/components/ui/text-animate";
import ProgressiveImage from "../ui/ProgressiveImage";
import Images from "@/public/images/exports";

export default function LocalRoofingSpecialists() {
  return (
    <section className="w-full bg-[#eef3e7] sm:px-6 px-3 py-5 lg:px-8 xl:px-10">
      <div className="flex w-full flex-col items-stretch gap-4 md:flex-row">

        {/* Left Content */}
        <div className="flex w-full flex-col justify-center md:w-3/5">
          <TextAnimate
            animation="slideLeft"
            by="word" once
            className="mb-2 text-2xl font-extrabold leading-tight text-primary md:text-3xl"
          >
            Local roofing specialists
          </TextAnimate>

          <p className="text-sm leading-relaxed text-gray-700">
            We welcome enquiries from homeowners, landlords and commercial,
            industrial or agricultural property owners. Small repairs and
            large roofing projects are equally welcome.
          </p>

          <p className="mt-1 text-sm font-bold text-[#829b32]">
            Free written quotations and initial roof inspections.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative min-h-[180px] w-full overflow-hidden md:w-2/5">
          <ProgressiveImage
            src={Images.flatRoofing.src}
            alt="Roofing project by BLS Roofing Specialist"
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}
