
"use client";

import  {ArrowUpRightIcon} from "../animations/AnimatedIcon.tsx";
import { useRef, useState } from "react";
import { AArrowUpIcon, ArrowUp } from "lucide-react";
const BASIN_ENDPOINT = "https://usebasin.com/f/f9c006039cbc";
const MAX_UPLOAD_SIZE = 7 * 1024 * 1024;

export default function ContactForm() {
  const formRef = useRef(null);

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (status === "loading") return;

    setErrorMessage("");
    setSuccessMessage("");

    const form = formRef.current;

    // Validate required fields and input types
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Validate uploaded photos
    const fileInput = form.querySelector('input[type="file"]');
    const files = fileInput.files;

    let totalSize = 0;

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        setErrorMessage("Please upload image files only.");
        return;
      }

      totalSize += file.size;
    }

    if (totalSize > MAX_UPLOAD_SIZE) {
      setErrorMessage("Your photos exceed the 7 MB total upload limit.");
      return;
    }

    try {
      setStatus("loading");

      const formData = new FormData(form);

      const response = await fetch(BASIN_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const responseText = await response.text();

      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = {};
      }

      if (!response.ok || result.success === false || result.error) {
        setStatus("error");
        setErrorMessage(
          result.error ||
            result.message ||
            "Something went wrong. Please try again."
        );
        return;
      }

      setStatus("success");
      setSuccessMessage("Your enquiry has been sent successfully!. We will respond you shortly.");
      form.reset();

    } catch (error) {
      setStatus("error");
      setErrorMessage(
        "Unable to send your enquiry. Please check your connection and try again."
      );
    } finally {
      setStatus((current) =>
        current === "loading" ? "idle" : current
      );
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      action={BASIN_ENDPOINT}
      method="POST"
      encType="multipart/form-data"
      acceptCharset="UTF-8"
      className="flex flex-col gap-3"
    >
      {/* Name and Telephone */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex w-full flex-col gap-1">
          <label className="text-xs font-bold text-primary">
            Full name
          </label>
          <input
            type="text"
            name="FullName"
            placeholder="Your name"
            required
            minLength={2}
            className="h-9 w-full rounded-sm border border-gray-300 bg-[#f8faf9] px-2 text-xs outline-none focus:border-secondary"
          />
        </div>

        <div className="flex w-full flex-col gap-1">
          <label className="text-xs font-bold text-primary">
            Telephone
          </label>
          <input
            type="tel"
            name="Phone"
            placeholder="e.g. 07700 900123 or +44 7700 900123"
            required
            title="Enter a valid telephone number."
            className="h-9 w-full rounded-sm border border-gray-300 bg-[#f8faf9] px-2 text-xs outline-none focus:border-secondary"
          />
        </div>
      </div>

      {/* Email and Location */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex w-full flex-col gap-1">
          <label className="text-xs font-bold text-primary">
            Email
          </label>
          <input
            type="email"
            name="Email"
            placeholder="Your email address"
            required
            className="h-9 w-full rounded-sm border border-gray-300 bg-[#f8faf9] px-2 text-xs outline-none focus:border-secondary"
          />
        </div>

        <div className="flex w-full flex-col gap-1">
          <label className="text-xs font-bold text-primary">
            Town / postcode
          </label>
          <input
            type="text"
            name="Location"
            placeholder="Your location"
            className="h-9 w-full rounded-sm border border-gray-300 bg-[#f8faf9] px-2 text-xs outline-none focus:border-secondary"
          />
        </div>
      </div>

      {/* Roofing Service */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-primary">
          Type of roofing work
        </label>

        <select
          name="Roofing_Service"
          required
          defaultValue=""
          className="h-9 w-full rounded-sm border border-gray-300 bg-[#f8faf9] px-2 text-xs text-gray-600 outline-none focus:border-secondary"
        >
          <option value="" disabled>
            Select a service
          </option>
          <option>New roofs and re-roofing</option>
          <option>Roof repairs</option>
          <option>Flat roofing</option>
          <option>Slating and tiling</option>
          <option>Leadwork</option>
          <option>Fascias, soffits and guttering</option>
          <option>Chimney and ridge work</option>
          <option>Emergency roof repairs</option>
          <option>Other</option>
        </select>
      </div>

      {/* Project Description */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-primary">
          Tell us about your roofing project
        </label>

        <textarea
          name="Project_Details"
          rows={3}
          placeholder="Please describe the work you need..."
          required
          minLength={10}
          className="w-full resize-y rounded-sm border border-gray-300 bg-[#f8faf9] px-2 py-2 text-xs outline-none focus:border-secondary"
        />
      </div>

      {/* Photo Upload */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-primary">
          Upload photos (optional)
        </label>

        <input
          type="file"
          name="Attachments[]"
          accept="image/*"
          multiple
          className="w-full rounded-sm border border-gray-300 bg-[#f8faf9] px-2 py-2 text-xs text-gray-600 file:mr-2 file:rounded file:border-0 file:bg-primary file:px-2 file:py-1 file:text-xs file:font-semibold file:text-white"
        />

        <p className="text-[10px] text-gray-500">
          Maximum combined upload size: 7 MB.
        </p>
      </div>

      <p className="text-[10px] leading-relaxed text-gray-500">
        By submitting your enquiry, you agree to be contacted about
        your roofing requirements.
      </p>

      {/* Error Message */}
      {errorMessage && (
        <p
          role="alert"
          className="rounded-sm bg-red-50 p-2 text-xs text-red-600"
        >
          {errorMessage}
        </p>
      )}

      {/* Success Message */}
      {successMessage && (
        <p
          role="status"
          className="rounded-sm bg-green-50 p-2 text-xs text-green-700"
        >
          {successMessage}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-fit rounded-full  cursor-pointer bg-secondary px-8 py-2 text-sm font-bold text-primary transition-all hover:bg-primary hover:text-white ease-linear  duration-75  disabled:cursor-not-allowed disabled:opacity-60 flex justify-center items-center gap-1"
      >
        {status === "loading" ? "Sending..." : "Send Enquiry"}
        <ArrowUp size={28} className="hover:text-secondary  relative ease-in-out duration-300 transition-all  rotate-45"/>
      </button>
    </form>
  );
}
