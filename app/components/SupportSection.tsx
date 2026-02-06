"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const SupportSection = () => {
  return (
    <section className="bg-[#e6e1d8] py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 items-stretch">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative h-[640px]"
        >
          <Image
            src="/support.webp"
            alt="Lifestyle flatlay"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* RIGHT CONTENT WITH BG */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full flex items-center bg-[#cfcdd6]"
        >
          <div className="px-6 md:px-24 py-20 max-w-2xl text-[#2f3e1f]">

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-[42px] mb-16"
            >
              You don’t have to do this all alone.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-8 text-base md:text-lg leading-relaxed"
            >
              If you are facing any of these, there’s hope:
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-5 list-disc list-inside text-base md:text-lg leading-relaxed mb-14"
            >
              <li>Anxiety</li>
              <li>Trauma</li>
              <li>Burnout</li>
              <li>Perfectionism</li>
              <li>High-achieving professionals</li>
            </motion.ul>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-base md:text-lg leading-relaxed mb-20"
            >
              With empathy and guidance, we’ll work together to navigate the
              challenges life throws your way.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.75, duration: 0.4 }}
              viewport={{ once: true }}
              className="border-t border-[#2f3e1f]/50 pt-8"
            >
              <button className="text-sm tracking-widest uppercase hover:opacity-70 transition">
                WORK WITH ME →
              </button>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default SupportSection;
