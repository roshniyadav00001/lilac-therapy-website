"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#fbf6ef] text-[#2f3e1f] mt-auto">
      <div className="max-w-[1700px] mx-auto px-6 md:px-20 py-16 md:py-32">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-row flex-nowrap justify-between items-start gap-6 md:gap-36"
        >
          {/* LEFT */}
          <div className="space-y-6 md:space-y-8 max-w-[30%]">
            <h3 className="text-[32px] md:text-[42px] font-medium tracking-tight">
              Lilac Template
            </h3>

            <p className="text-[15px] md:text-[17px] leading-relaxed">
              Address: 123th Street 45 W, <br />Santa Monica, CA 90401
            </p>

            <div className="space-y-1 md:space-y-2 text-[15px] md:text-[17px]">
              <HoverLink text="email@example.com" />
              <HoverLink text="(555) 555-5555" />
            </div>
          </div>

          {/* CENTER */}
          <div className="space-y-6 md:space-y-8 min-w-[220px] max-w-[25%]">
            <h3 className="text-[24px] md:text-[32px] font-medium tracking-tight">
              Hours
            </h3>

            <p className="text-[15px] md:text-[17px] leading-relaxed">
              Monday – Friday<br />
              10am – 6pm
            </p>
          </div>

          {/* RIGHT */}
          <div className="space-y-6 md:space-y-8 min-w-[220px] max-w-[25%]">
            <h3 className="text-[24px] md:text-[32px] font-medium tracking-tight">
              Find
            </h3>

            <ul className="space-y-3 md:space-y-4 text-[15px] md:text-[17px]">
              <li><HoverLink text="Home" /></li>
              <li><HoverLink text="Contact" /></li>
              <li><HoverLink text="Blog" /></li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-[#e9e4dc] py-6 md:py-12 text-center text-sm space-y-4 md:space-y-6">
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 underline underline-offset-4">
          <span>Privacy & Cookies Policy</span>
          <span>Good Faith Estimate</span>
          <span>Website Terms & Conditions</span>
          <span>Disclaimer</span>
        </div>

        <p>
          Website Template Credits:{" "}
          <span className="underline underline-offset-4 cursor-pointer">
            Go Bloom Creative
          </span>
        </p>

        <p className="opacity-70">
          All Rights Reserved © 2024 Your Business Name Here, LLC.
        </p>
      </div>
    </footer>
  );
}

/* Hover underline */
function HoverLink({ text }: { text: string }) {
  return (
    <span className="relative inline-block cursor-pointer group">
      {text}
      <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-[#2f3e1f] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
    </span>
  );
}
