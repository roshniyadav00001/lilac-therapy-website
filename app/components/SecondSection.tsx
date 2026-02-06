"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const SecondSection: React.FC = () => {
  return (
    <section className="bg-[#e6e1d8] py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 items-stretch">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="px-24 flex flex-col justify-center"
        >
          <h2 className="text-[52px] font-medium mb-8">
            Dr. Maya Reynolds, PsyD
          </h2>

          <p className="text-lg mb-6 max-w-md">
            anxiety<br />

            trauma<br />

            burnout<br />
          </p>

          <p className="text-lg max-w-md mb-14">
            therapy approach<br />

            CBT, EMDR, mindfulness<br />

            in-person + telehealth
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <button className="border border-black px-6 py-3 text-sm uppercase tracking-wide hover:bg-black hover:text-white transition">
              Get in touch
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE – FULL HEIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="relative h-[620px] px-24"
        >
          <Image
            src="/profile.png"
            alt="Profile image of Dr. Maya Reynolds"
            fill
            className="object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default SecondSection;
