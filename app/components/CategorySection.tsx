"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Phone, Watch, Camera, Headphones, Computer, Gamepad,
  LeftArrow, RightArrow,
} from "../icons";

const categories = [
  { name: "Phones", slug: "phones", icon: <Phone /> },
  { name: "Smart Watches", slug: "smart-watches", icon: <Watch /> },
  { name: "Cameras", slug: "cameras", icon: <Camera /> },
  { name: "Headphones", slug: "headphones", icon: <Headphones /> },
  { name: "Computers", slug: "computers", icon: <Computer /> },
  { name: "Gaming", slug: "gaming", icon: <Gamepad /> },
];

const CategorySection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 6;
  const maxIndex = Math.max(categories.length - visibleCount, 0);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  return (
    <div className="flex flex-col items-center justify-center bg-[#FAFAFA]">
      <div className="container py-[80px]">
        <div className="flex items-center justify-between">
          <h2 className="text-[24px] font-[500] leading-[32px] tracking-[0.2px]">
            Browse By Category
          </h2>

          <div className="flex gap-[16px]">
            <button
              className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              <LeftArrow />
            </button>

            <button
              className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleNext}
              disabled={currentIndex === maxIndex}
            >
              <RightArrow />
            </button>
          </div>
        </div>

        <div className="mt-[32px] flex flex-col md:flex-row items-center justify-between">
          {categories.slice(currentIndex, currentIndex + visibleCount).map((category) => (
            <Link
              key={category.name}
              href={`/category/${category.slug}`}
              className="flex 2xl:h-[128px] 2xl:w-[160px] flex-col items-center justify-center gap-[8px] rounded-[15px] bg-[#EDEDED] 2xl:px-[16px] 2xl:py-[24px] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.1)]"
            >
              {category.icon}
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;