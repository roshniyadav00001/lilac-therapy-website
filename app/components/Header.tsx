import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-[#fbf7f2]">
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-8 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-[22px] md:text-[24px] font-medium text-[#2f3e1f]">
          Lilac Template
        </h1>

        {/* NAV */}
        <nav className="flex gap-16 text-[18px] font-medium">
          <p>
          <Link
            href="/blog"
            className="text-[#1f1f1f] no-underline hover:opacity-70 transition"
          >
            Blog
          </Link>
          </p>
          <p>
          <Link
            href="/contact"
            className="text-[#1f1f1f] no-underline hover:opacity-70 transition"
          >
            Contact
          </Link>
          </p>
        </nav>

      </div>
    </header>
  );
}
