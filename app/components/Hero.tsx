"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="max-w-[1200px] mx-auto grid grid-cols-2 items-center px-16 gap-24 pb-28">

      {/* LEFT IMAGE – BIG ARCH */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative h-[720px] overflow-hidden rounded-t-[360px]"
      >
        <Image
          src="/hero.webp"
          alt="Lilac flowers"
          fill
          className="object-cover"
          priority
        />
      </motion.div>

      {/* RIGHT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        className="max-w-xl"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-[64px] leading-[1.1] flex justify-center font-medium mb-8 ml-4"
        >
         Dr. Maya Reynolds,<br /> PsyD
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="text-lg mb-12 flex justify-center"
        >
          Licensed Clinical Psychologist
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex justify-center"
        >
          <button className="border border-[#1f3d1b] px-12 py-4 text-lg tracking-wide hover:bg-[#1f3d1b] hover:text-white transition">
            CONNECT WITH ME →
          </button>
        </motion.div>
      </motion.div>

    </section>
  );
}
