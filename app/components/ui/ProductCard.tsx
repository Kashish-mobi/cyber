"use client";

import { Wishlist } from "../../icons";
import { cn } from "@/lib/cn";
import AppImage from "./Image";
import Button from "./Button";
import Heading from "./Heading";
import Paragraph from "./Paragraph";

export type ProductCardProps = {
  id: string;
  title: string;
  title2?: string;
  price: number;
  image: string;
  buttonText: string;
  currencySymbol?: string;
  className?: string;
  imageClassName?: string;
  onWishlist?: (id: string) => void;
};

export default function ProductCard({
  id,
  title,
  title2 = "",
  price,
  image,
  buttonText,
  currencySymbol = "$",
  className,
  imageClassName,
  onWishlist,
}: ProductCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center rounded-[8px] bg-surface-card md:px-[16px] px-[12px] pb-[24px] pt-[68px] 2xl:pt-[70px]",
        className
      )}
    >
      <button
        type="button"
        className="absolute md:top-[22px] top-[28px] md:right-[16px] right-[14px] z-10 flex cursor-pointer items-center justify-end"
        onClick={() => {
          if (onWishlist) onWishlist(id);
          else console.log(`wishlist ${id}`);
        }}
      >
        <Wishlist />
      </button>

      <div className="flex items-center justify-center">
        <AppImage
          src={image}
          alt={title}
          width={160}
          height={160}
          className={cn("md:h-[160px] md:w-[160px] h-[104px] w-[104px] object-contain", imageClassName)}
        />
      </div>

      <div className="md:mt-[16px] mt-[8px] flex flex-col items-center justify-center">
        <Heading as="h3" variant="card" className="line-clamp-2 md:line-clamp-none">
          {title}
        </Heading>
        {title2 ? (
          <Heading as="h4" variant="card">
            {title2}
          </Heading>
        ) : null}
      </div>

      <div className="mt-[16px] flex items-center justify-center">
        <Paragraph type="price" className="text-center text-primary">
          {currencySymbol}
          {price}
        </Paragraph>
      </div>

      <Button variant="solid" text={buttonText} className="md:mt-[24px] mt-[16px]" />
    </div>
  );
}
