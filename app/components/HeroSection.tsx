"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="bg-[#e8e3da] w-full pt-32 pb-36 px-6 md:px-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto w-full flex flex-row items-center gap-24">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-1/2 mx-6"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-[42px] md:text-[56px] font-medium text-[#2f3e1f] mb-10"
          >
            Hi, I’m Lilac.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-[#2f3e1f] text-[22px] leading-[1.9] max-w-xl mb-16"
          >
            I provide a calm, supportive space where you can openly explore
            your thoughts, emotions, and experiences. Through empathy,
            understanding, and thoughtful guidance, we work together to
            navigate life’s challenges and move toward meaningful growth.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.4 }}
            className="border border-[#2f3e1f] px-12 py-4 text-sm tracking-widest text-[#2f3e1f]
                       hover:bg-[#2f3e1f] hover:text-[#e8e3da] transition"
          >
            LET&apos;S CONNECT →
          </motion.button>
        </motion.div>

        {/* RIGHT IMAGES */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
          className="w-1/2 relative flex justify-end"
        >
          {/* BIG ARCH IMAGE */}
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
            className="relative w-[420px] h-[520px] rounded-t-[420px] overflow-hidden"
          >
            <Image
              src="/hero-main.webp"
              alt="Flowers"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* SMALL CIRCLE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className="absolute bottom-[-40px] right-[-40px]
                       w-[220px] h-[220px] rounded-full overflow-hidden
                       border-[10px] border-[#e8e3da]"
          >
            <Image
              src="/hero-small.webp"
              alt="Flowers close"
              fill
              className="object-cover"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
