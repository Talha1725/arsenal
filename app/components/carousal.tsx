"use client";

import Image from "next/image";
import CarousalImage1 from "@/public/image1.jpg";
import CarousalImage2 from "@/public/image2.jpg";
import CarousalImage3 from "@/public/image3.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef } from "react";

export default function Carousal() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const images = [
    { src: CarousalImage1, alt: "Carousal 1" },
    { src: CarousalImage2, alt: "Carousal 2" },
    { src: CarousalImage3, alt: "Carousal 3" },
    { src: CarousalImage3, alt: "Carousal 4" },
  ];

  const scrollToSlide = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const slideWidth = 280 + 16; // min-width + gap
      container.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
      });
      setCurrentSlide(index);
    }
  };

  const nextSlide = () => {
    const nextIndex = (currentSlide + 1) % images.length;
    scrollToSlide(nextIndex);
  };

  const prevSlide = () => {
    const prevIndex = (currentSlide - 1 + images.length) % images.length;
    scrollToSlide(prevIndex);
  };
  return (
    <div className="mt-auto">
      <div className="bg-[#3554D1B2] rounded-[12px] p-4 lg:w-[487px] w-[350px] overflow-hidden">
        <div 
          ref={scrollContainerRef}
          className="flex no-wrap gap-4 overflow-auto scrollbar-hide h-[150px]"
        >
          {images.map((image, index) => (
            <Image
              key={index}
              src={image.src}
              alt={image.alt}
              className={`max-h-[150px] rounded-[8px] object-cover transition-all duration-300 ${
                index === currentSlide 
                  ? "min-w-[280px]" 
                  : "min-w-[100px]"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 justify-between mt-3">
          <div className="flex items-center gap-1">
            {images.map((_, index) => (
              <div
                key={index}
                className={`h-[6px] bg-white rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? "w-[32px]" 
                    : "w-[6px] bg-white/50"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={prevSlide}
              className="border border-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
                <ChevronLeft className="text-white size-5 mr-0.5" />
            </button>
            <button 
              onClick={nextSlide}
              className="border border-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
                <ChevronRight className="text-white size-5 ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
