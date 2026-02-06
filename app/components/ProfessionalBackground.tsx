"use client";
import { useState } from "react";

const items = [
  {
    title: "Education",
    content: "Your education details go here."
  },
  {
    title: "Licensure",
    content: "Your licensure information goes here."
  },
  {
    title: "Certifications",
    content: "Your certifications details go here."
  }
];

export default function ProfessionalBackground() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-[#e9e4dc] pt-32 pb-44">
      <div className="max-w-3xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-center text-[38px] md:text-[46px] text-[#2f3e1f] mb-28">
          My Professional Background
        </h2>

        {/* ACCORDION */}
        <div className="max-w-xl mx-auto space-y-14">
          {items.map((item, i) => (
            <div key={i}>

              {/* TOP LINE */}
              <div className="border-t border-[#2f3e1f]" />

              {/* BUTTON */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center py-8 text-left"
              >
                <span className="text-[18px] md:text-[20px] text-[#2f3e1f]">
                  {item.title}
                </span>

                {/* + / − ICON */}
                <span className="text-[22px] text-[#2f3e1f]">
                  {open === i ? "−" : "+"}
                </span>
              </button>

              {/* CONTENT — STRICTLY UNDER THE LINE */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  open === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="pt-6 pb-10">
                  <p className="text-sm text-[#2f3e1f] leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>

              {/* BOTTOM LINE */}
              <div className="border-b border-[#2f3e1f]" />

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
