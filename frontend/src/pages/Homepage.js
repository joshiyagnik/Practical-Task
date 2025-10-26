import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import coffee1 from "../assets/img/Coffee 1.jpg";
import coffee2 from "../assets/img/Coffee 2.webp";
import coffees3 from "../assets/img/Coffee 3.jpg";
import coffee3 from "../assets/img/Coffee 3.webp";
import coffee4 from "../assets/img/Coffee 4.jpg";
import coffees4 from "../assets/img/Coffee 4.webp";
import coffees5 from "../assets/img/Coffee 5.webp";
import coffees6 from "../assets/img/Coffee 6.webp";
import coffees7 from "../assets/img/Coffee 7.webp";
import coffees8 from "../assets/img/Coffee 8.webp";
import coffees9 from "../assets/img/Coffee.jpg";
import coffees10 from "../assets/img/Coffee.png";
import About from "./Aboutus";
import Services from "./Service";

const images = [
  coffee1,
  coffee2,
  coffees3,
  coffee3,
  coffee4,
  coffees4,
  coffees5,
  coffees6,
  coffees7,
  coffees8,
  coffees9,
  coffees10,
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  const handleNext = () =>
    setCurrent((prev) => (prev + 1) % images.length);

  return (
    <>
      <div className="w-full relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`slide-${current}`}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full h-[550px] object-cover"
          />
        </AnimatePresence>
        <button
          onClick={handlePrev}
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-white bg-opacity-60 hover:bg-opacity-90 text-black px-4 py-2 rounded-full text-2xl font-bold"
        >
          ‹
        </button>
        <button
          onClick={handleNext}
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-white bg-opacity-60 hover:bg-opacity-90 text-black px-4 py-2 rounded-full text-2xl font-bold"
        >
          ›
        </button>
      </div>
      {/* added about us component in landing page */}
      <About />
      {/* added service componnet in landing page */}
      <Services />
    </>
  );
}
