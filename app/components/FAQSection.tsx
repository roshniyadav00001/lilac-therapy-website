"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const faqs = [
  { q: "Do you take insurance?", a: "Answer goes here." },
  { q: "What are your rates?", a: "Answer goes here." },
  { q: "Do you have any openings?", a: "Answer goes here." },
];

export default function FAQSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="bg-[#e6e1d8] pt-32 pb-44 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 items-stretch gap-20">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex justify-center md:justify-end pt-28"
        >
          <div className="w-[360px] h-[520px] rounded-t-[220px] overflow-hidden">
            <Image
              src="/faq-image.webp"
              alt="FAQ"
              width={360}
              height={520}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="flex items-center"
        >
          <div className="max-w-xl">

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-[42px] text-[#2f3e1f] mb-20"
            >
              FAQs
            </motion.h2>

            <div className="border-t border-[#2f3e1f]">
              {faqs.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="border-b border-[#2f3e1f]"
                >
                  <button
                    onClick={() => setActive(active === i ? null : i)}
                    className="w-full flex items-center gap-6 py-8 text-left"
                  >
                    <span className="text-2xl w-6 text-[#2f3e1f]">
                      {active === i ? "−" : "+"}
                    </span>

                    <span className="text-[24px] text-[#2f3e1f]">
                      {item.q}
                    </span>
                  </button>

                  <div
                    className={`pl-12 pr-6 overflow-hidden transition-all duration-300 ease-out ${
                      active === i
                        ? "max-h-40 pb-8 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-sm text-[#2f3e1f] leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
