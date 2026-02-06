// components/OurOffice.jsx
import Image from "next/image";

// Images must be in /public/images folder
// Example: /public/images/office1.jpeg
const officeImages = [
  "/office1.jpeg",
  "/office2.jpeg",
];

export default function OurOffice() {
  return (
    <section className="bg-[#f9f9f9] py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Title */}
        <h2 className="text-4xl font-semibold text-[#1a1a1a] mb-4">
          Our Office
        </h2>

        {/* Supporting Copy */}
        <p className="text-gray-700 max-w-3xl mx-auto mb-12">
          Step into a warm, welcoming space designed to help you feel safe, 
          relaxed, and supported. Dr. Maya Reynolds’ office offers a calm 
          environment for both in-person and hybrid therapy sessions, ensuring 
          privacy, comfort, and a human-centered experience.
        </p>

        {/* Office Images */}
        <div className="flex justify-center gap-8"> 
  {officeImages.map((imgSrc, index) => (
    <div
      key={index}
      className="rounded-xl overflow-hidden shadow-lg flex-shrink-0 w-[300px] h-[200px] sm:w-[400px] sm:h-[250px]"
    >
      <Image
        src={imgSrc}
        alt={`Office image ${index + 1}`}
        width={400}   
        height={250}  
        className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
      />
    </div>
  ))}
</div>


        {/* Optional Details */}
        <div className="mt-8 text-gray-600 text-sm sm:text-base">
          <p>📍 Location: 123th Street 45 W, Santa Monica, CA 90401</p>
          <p>🕒 Sessions: In-person & hybrid available by appointment</p>
        </div>
      </div>
    </section>
  );
}
