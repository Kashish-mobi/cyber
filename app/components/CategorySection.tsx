"use client";

import Link from "next/link";
import { useState } from "react";
import homepage from "@/data/homepage.json";
import { getIcon, type IconName } from "@/lib/icons";
import { LeftArrow, RightArrow } from "../icons";
import Heading from "./ui/Heading";

const { categories } = homepage;

export default function CategorySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { title, items, visibleCount } = categories;
  const maxIndex = Math.max(items.length - visibleCount, 0);

  const handlePrev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));
  const handleNext = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));

  return (
    <div className="flex flex-col items-center justify-center bg-surface-soft">
      <div className="container py-[80px]">
        <div className="flex items-center justify-between">
          <Heading as="h2" variant="section">
            {title}
          </Heading>

          <div className="flex gap-[16px]">
            <button
              type="button"
              className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              <LeftArrow />
            </button>
            <button
              type="button"
              className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleNext}
              disabled={currentIndex === maxIndex}
            >
              <RightArrow />
            </button>
          </div>
        </div>

        <div className="mt-[32px] flex flex-col items-center justify-between md:flex-row">
          {items.slice(currentIndex, currentIndex + visibleCount).map((category) => {
            const Icon = getIcon(category.icon as IconName);
            return (
              <Link
                key={category.name}
                href={`/category/${category.slug}`}
                className="flex flex-col items-center justify-center gap-[8px] rounded-[15px] bg-surface-gray shadow-[0px_4px_10px_0px_rgba(0,0,0,0.1)] 2xl:h-[128px] 2xl:w-[160px] 2xl:px-[16px] 2xl:py-[24px]"
              >
                {Icon ? <Icon /> : null}
                <span>{category.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
