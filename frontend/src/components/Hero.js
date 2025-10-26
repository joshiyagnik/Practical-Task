import React, { useState, useEffect } from "react";

const images = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200",
  "https://images.unsplash.com/photo-1503602642458-232111445657?w=1200",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200",
];

export default function Carousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % images.length),
      3000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto mt-4 overflow-hidden rounded-lg">
      <img
        src={images[index]}
        alt="carousel"
        className="w-full h-64 object-cover transition-all duration-700"
      />
    </div>
  );
}
