
"use client";

import { TextAnimate } from "@/components/ui/text-animate";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section className="w-full bg-white sm:px-6 px-3 py-8 lg:px-8 xl:px-10">
      {/* Main Heading */}
      <div className="mb-4 flex items-center gap-4">
        <TextAnimate
          animation="slideLeft"
          by="word" once
          className="shrink-0 text-2xl font-extrabold text-primary md:text-3xl"
        >
          Get in touch
        </TextAnimate>

        <div className="h-0.5 flex-1 bg-secondary" />
      </div>

      {/* Main Content */}
      <div className="flex w-full flex-col items-stretch gap-4 md:flex-row">

        {/* Left Information */}
        <div className="flex w-full flex-col rounded-lg bg-[#eef3e7] p-4 md:w-[40%]">
          <h2 className="mb-2 text-xl font-extrabold text-primary">
            Speak to our roofing team
          </h2>

          <p className="text-sm leading-relaxed text-gray-700">
            Whether you need a small repair or a complete new roof, we're
            happy to discuss your requirements.
          </p>

          <div className="my-4 border-t border-[#cbd5bd]" />

          {/* Phone Numbers */}
          <div className="mb-4">
            <h3 className="mb-1 text-sm font-bold text-primary">Call us</h3>

            <a
              href="tel:07555624377"
              className="block text-lg font-extrabold leading-tight text-primary hover:text-secondary"
            >
              07555 624 377
            </a>

            <a
              href="tel:01507235155"
              className="block text-lg font-extrabold leading-tight text-primary hover:text-secondary"
            >
              01507 235 155
            </a>
          </div>

          {/* Working Hours */}
          <div className="mb-4">
            <h3 className="mb-1 text-sm font-bold text-primary">
              Normal working hours
            </h3>
            <p className="text-sm text-gray-700">
              7am – 5pm. Weekend appointments available.
            </p>
          </div>

          {/* Emergency */}
          <div className="mb-4">
            <h3 className="mb-1 text-sm font-bold text-primary">
              Emergency repairs
            </h3>
            <p className="text-sm text-gray-700">
              24-hour emergency call-outs.
            </p>
          </div>

          {/* Areas Covered */}
          <div className="mb-4">
            <h3 className="mb-1 text-sm font-bold text-primary">
              Areas covered
            </h3>
            <p className="text-sm leading-relaxed text-gray-700">
              Lincolnshire and surrounding areas, approximately a 60-mile
              radius. Further travel possible for larger projects.
            </p>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="mb-1 text-sm font-bold text-primary">
              Payment methods
            </h3>
            <p className="text-sm text-gray-700">
              Bank transfer, cheque and cash.
            </p>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="w-full rounded-lg border border-gray-300 bg-white p-4 md:w-[60%]">
          <h2 className="mb-1 text-2xl font-extrabold text-primary">
            Request a free quote
          </h2>

          <p className="mb-4 text-sm text-gray-600">
            Tell us a little about the roofing work you need.
          </p>

          <ContactForm/>
        </div>


      </div>
    </section>
  );
}
