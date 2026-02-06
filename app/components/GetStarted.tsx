import Link from "next/link";

export default function GetStarted() {
  return (
    <section className="bg-[#7b7a45] w-full py-40 md:py-48 lg:py-56 px-6 md:px-12 lg:px-20">
      <div
        className="
          max-w-[1200px]
          mx-auto
          text-center
          text-[#f6f3ed]
        "
      >
        {/* Heading */}
        <h2
          className="
            text-4xl md:text-5xl lg:text-6xl
            font-medium
            mb-16
          "
        >
          Get started today.
        </h2>

        {/* Description */}
        <p
          className="
            max-w-3xl
            mx-auto
            text-base md:text-lg
            leading-loose
            mb-24
          "
        >
          Ready to take the first step towards a happier, healthier you?
          <br />
          Contact me to book your first session. I look forward to starting this
          therapeutic journey with you.
        </p>

        {/* Button */}
        <button
          className="
            border border-[#f6f3ed]
            px-16 py-6
            text-sm
            tracking-[0.2em]
            uppercase
            flex items-center gap-3
            mx-auto
            hover:bg-[#f6f3ed]
            hover:text-[#7b7a45]
            transition
          "
        >
          <Link href="/contact">Get in touch</Link>
          <span className="text-lg">→</span>
        </button>
      </div>
    </section>
  );
}
