import Image from "next/image";

const SpecialtiesSection = () => {
  return (
    <section className="bg-[#fbf7f2] py-28">
      <div className="max-w-[1400px] mx-auto px-10">

        {/* HEADING */}
        <h2 className="text-center text-4xl md:text-5xl font-playfair text-[#2f3e1f] mb-24">
          My Specialties
        </h2>

        {/* CARDS */}
        <div className="flex flex-row md:flex-col justify-center gap-20">

          {/* CARD 1 */}
          <div className="w-full md:w-[420px] border border-[#2f3e1f] bg-[#e8e3da] p-14">
            <h3 className="text-lg font-semibold text-[#2f3e1f] mb-6">
              Self-Esteem
            </h3>

            <p className="text-[#2f3e1f] text-sm leading-relaxed mb-16">
              Building a strong sense of self-worth is key to living a fulfilled
              life. Let's work together to bolster your self-esteem.
            </p>

            <div className="flex justify-center">
              <div className="w-[260px] h-[260px] rounded-full overflow-hidden">
                <Image
                  src="/special-1.webp"
                  alt="Self Esteem"
                  width={260}
                  height={260}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="w-full md:w-[420px] border border-[#2f3e1f] bg-[#e8e3da] p-14">
            <h3 className="text-lg font-semibold text-[#2f3e1f] mb-6">
              Relationships
            </h3>

            <p className="text-[#2f3e1f] text-sm leading-relaxed mb-16">
              Navigating relationships can be complex. I'm here to guide you
              through these complexities to help you form healthier connections.
            </p>

            <div className="flex justify-center">
              <div className="w-[260px] h-[260px] rounded-full overflow-hidden">
                <Image
                  src="/special-2.webp"
                  alt="Relationships"
                  width={260}
                  height={260}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="w-full md:w-[420px] border border-[#2f3e1f] bg-[#e8e3da] p-14">
            <h3 className="text-lg font-semibold text-[#2f3e1f] mb-6">
              Burnout
            </h3>

            <p className="text-[#2f3e1f] text-sm leading-relaxed mb-16">
              Feeling overwhelmed by your career is more common than you think.
              Together, we'll identify strategies to manage and prevent burnout.
            </p>

            <div className="flex justify-center">
              <div className="w-[260px] h-[260px] rounded-full overflow-hidden">
                <Image
                  src="/special-3.webp"
                  alt="Burnout"
                  width={260}
                  height={260}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>


  );
};

export default SpecialtiesSection;
