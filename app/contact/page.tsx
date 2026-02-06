"use client";

import Image from "next/image";

export default function ContactPage() {
  return (
    <>
      {/* ================= CONTACT SECTION ================= */}
      <section className="bg-[#cfcdd6] pb-40">
          <div className="pt-40"></div>
        <div className="max-w-[1400px] mx-auto px-16 grid md:grid-cols-2 gap-40 items-start">

          {/* ================= LEFT CONTENT ================= */}
          <div>
            <h2 className="text-[32px] font-semibold text-[#1f2d16] mb-4">
              Get in touch with us
            </h2>

            <h2 className="text-[28px] font-medium mb-10 text-[#1f2d16]">
              If you’re interested in starting therapy or have questions about working together, feel free to reach out.
            </h2>

            <p className="text-[20px] text-[#1f2d16] mb-20 leading-relaxed">
              This form is not for emergencies. If you are in crisis, contact local emergency services.
            </p>

            {/* Images */}
            <div className="relative mt-24">
              {/* BIG IMAGE */}
              <div className="relative w-[360px] h-[440px] rounded-t-[360px] overflow-hidden">
                <Image
                  src="/hero-main.webp"
                  alt="Flowers"
                  fill
                  className="object-cover"
                />
              </div>

              {/* SMALL IMAGE */}
              <div className="absolute bottom-[-5px] left-[326px] w-[190px] h-[190px] rounded-full overflow-hidden">
                <Image
                  src="/hero-small.webp"
                  alt="Flowers close"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* ================= RIGHT NOTE BOX ================= */}
          <div className="flex justify-end absolute right-[166px] top-[300px]">
            <div className="bg-[#243613] text-[#f4f4ec] px-20 py-20 max-w-[600px] mt-6">
              <p className="text-sm leading-[2]">
                <strong>PLEASE NOTE:</strong> If you opt to use a “Form Block” on
                your contact page this is not HIPAA-compliant. Squarespace stores
                data that is input into forms in the Marketing tab under Profiles.
                Instead, you can embed a HIPAA-compliant form, a link to your client
                portal, or simply put your email address.
              </p>
            </div>
          </div>

        </div>
        <div className="pb-40"></div>
      </section>

      {/* ================= APPOINTMENT EXTRA SECTION ================= */}
      <section className="bg-[#e9e4dc] min-h-screen flex flex-col justify-between">
  
  {/* ===== TOP SPACE ===== */}
  <div className="pt-40"></div>

  {/* ===== MAIN CONTENT ===== */}
  <div className="max-w-[900px] mx-auto text-center px-6">
    <h1 className="text-[56px] font-medium text-[#1f2d16] mb-10">
      Book an appointment.
    </h1>

    <p className="text-[20px] text-[#1f2d16] leading-relaxed max-w-[700px] mx-auto">
      Add some text here if you like, and add your scheduling widget below
      (you can get one by signing up for a scheduling account through
      Squarespace, the top-tier plan is HIPAA compliant OR you can use your
      client portal).
    </p>
  </div>

  {/* ===== CENTER WHITE BOX ===== */}
  <div className="flex justify-center my-32">
    <div className="bg-white px-20 py-16 text-center shadow-sm">
      <h3 className="text-[24px] font-semibold mb-4">
        This page is not active
      </h3>
      <p className="text-sm mb-6">
        If you're the owner, please log into your account to start a free trial
        or subscribe.
      </p>
      <button className="bg-black text-white px-8 py-3 text-sm">
        GO TO ACCOUNT
      </button>
    </div>
  </div>

  {/* ===== BOTTOM SPACE ===== */}
  <div className="pb-40"></div>

</section>

<section className="bg-[#7b7a45] py-40">
  <div className="max-w-[1400px] mx-auto px-16 flex flex-row gap-32 items-center">

    {/* ===== LEFT CONTENT ===== */}
    <div className="w-1/2 text-[#f6f4ec]">
      <h2 className="text-[48px] font-medium mb-12">
        My Office
      </h2>

      <p className="text-[20px] leading-relaxed mb-16">
        Address: 123th Street 45 W, <br />  Santa Monica, CA 90401
      </p>

      <h3 className="text-[32px] font-medium mb-6">
        Hours
      </h3>

      <p className="text-[20px] leading-relaxed">
        Monday – Friday <br />
        10am – 6pm
      </p>
    </div>

    {/* ===== RIGHT MAP ===== */}
    <div className="w-1/2 h-[420px] overflow-hidden">
      <iframe
        title="Office Location"
        src="https://www.google.com/maps?q=Minneapolis,MN&output=embed"
        className="w-full h-full border-0 grayscale"
        loading="lazy"
      />
    </div>

  </div>
</section>


<section className="bg-[#fbf7f2] py-40">
  <div className="max-w-[1600px] mx-auto px-16">

    {/* ===== HEADING ===== */}
    <h2 className="text-[56px] font-medium text-[#1f3d1b] mb-20">
      Find me on social.
    </h2>

    {/* ===== IMAGE ROW ===== */}
    <div className="flex gap-12">
      
      <div className="w-1/4 aspect-square overflow-hidden">
        <img
          src="/hero-main.webp"
          alt="Social image 1"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-1/4 aspect-square overflow-hidden">
        <img
          src="/special-3.webp"
          alt="Social image 2"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-1/4 aspect-square overflow-hidden">
        <img
          src="/section.webp"
          alt="Social image 3"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-1/4 aspect-square overflow-hidden">
        <img
          src="/hero.webp"
          alt="Social image 4"
          className="w-full h-full object-cover"
        />
      </div>

    </div>
  </div>
</section>



    </>
  );
}
