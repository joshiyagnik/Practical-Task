import React from "react";

export default function Services() {
  return (
    <div className="min-h-screen bg- flex items-center justify-center px-6 py-16">
      <div className="max-w-6xl w-full text-center">
        {/* Section Title */}
        <h1 className="text-5xl font-extrabold mb-6 text-amber-900">
          Our Services
        </h1>
        <p className="text-amber-800 text-lg max-w-2xl mx-auto mb-12">
          We provide quality service, fresh products, and a comfortable
          experience every time you visit.
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 ">
          <div className="bg-[#FFE082]/50 rounded-2xl p-8  transition-all duration-300">
            <h3 className="text-2xl font-bold mb-3 text-amber-900/90">
              Lorem Ipsum
            </h3>
            <p className="text-amber-900/60 text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam
            </p>
          </div>

          <div className="bg-[#FFE082]/50 rounded-2xl p-8  transition-all duration-300">
            <h3 className="text-2xl font-bold mb-3 text-amber-900/90">
              Lorem Ipsum
            </h3>
            <p className="text-amber-900/60 text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam
            </p>
          </div>

          <div className="bg-[#FFE082]/50 rounded-2xl p-8  transition-all duration-300">
            <h3 className="text-2xl font-bold mb-3 text-amber-900/90">
              Lorem Ipsum
            </h3>
            <p className="text-amber-900/60 text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
