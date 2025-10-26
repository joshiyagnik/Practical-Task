import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-[#FFE082]/30 flex items-center justify-center px-8 py-16 text-amber-900">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side Image */}
        <div className="flex justify-center">
          <img
            src="https://img.freepik.com/free-vector/coffee-advertisement-realistic-composition_1284-26172.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Coffee Art"
            className="rounded-3xl shadow-2xl w-full max-w-md object-cover border-4 border-white/20"
          />
        </div>

        {/* Right Side Content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-amber-900">
            About Our Coffee Craft
          </h2>
          <p className="text-amber-900/60 text-lg leading-relaxed mb-5">
            At our café, every cup is brewed with care and passion. We source
            the finest beans, roast them to perfection, and serve them with a
            touch of warmth and creativity.
          </p>
          <p className="text-amber-900/60 text-lg leading-relaxed">
            Our goal is simple — to make your coffee moments memorable, one sip
            at a time. Whether you prefer a strong espresso or a smooth latte,
            we craft it with heart.
          </p>
        </div>
      </div>
    </div>
  );
}
