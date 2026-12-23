
"use client";

import { TextAnimate } from "@/components/ui/text-animate";

const benefits = [
  {
    value: "30+",
    title: "Years of experience",
    description: "Family-run company",
  },
  {
    value: "£5m",
    title: "Public liability cover",
    description: "Fully insured",
  },
  {
    value: "FREE",
    title: "Quotes & inspections",
    description: "No-obligation quotes",
  },
  {
    value: "24/7",
    title: "Emergency call-outs",
    description: "Help when you need it",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#eff3e4] px-3 sm:px-6 py-5 lg:px-8 xl:px-10">

      <div className="flex w-full items-center max-md:flex-col max-md:items-start">

        {/* Main Heading */}
        <div className="flex w-[18%] shrink-0 items-center border-r border-[#c6ceb2] pr-4 max-md:w-full max-md:border-r-0 max-md:border-b max-md:pb-4">
          <h2 className="text-3xl font-extrabold leading-tight text-[#0d2e4f] max-lg:text-2xl max-sm:text-xl">
            <TextAnimate animation="slideLeft" once by="word">
              Why Choose BLS?
            </TextAnimate>
          </h2>
        </div>

        {/* Benefits */}
        <div className="flex flex-1 max-md:grid max-md:w-full max-md:grid-cols-2 max-md:pt-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.value}
              className="flex min-w-0 flex-1 flex-col justify-center gap-2 border-r border-[#c6ceb2] px-4 py-1 last:border-r-0 max-md:border-r-0 max-md:px-2 max-md:py-3"
            >
              <h3 className="text-3xl font-extrabold leading-none text-[#718b24] max-lg:text-2xl max-sm:text-xl">
                {benefit.value}
              </h3>

              <p className="text-base font-bold leading-snug text-primary max-lg:text-sm">
                {benefit.title}
              </p>

              <p className="mt-2 text-sm text-gray-600 max-sm:mt-0 max-sm:text-xs">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
