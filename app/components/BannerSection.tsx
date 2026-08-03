"use client";

import { useRouter } from "nextjs-toploader/app";
import homepage from "@/data/homepage.json";
import { cn } from "@/lib/cn";
import AppImage from "./ui/Image";
import Button, { type ButtonVariant } from "./ui/Button";
import Heading from "./ui/Heading";
import Paragraph from "./ui/Paragraph";

const { banner } = homepage;

export default function BannerSection() {
  const router = useRouter();

  return (
    <div className="relative h-[448px] w-full">
      <AppImage
        src={banner.image.src}
        alt={banner.image.alt}
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center 2xl:mt-[66px] 2xl:pl-[45px]">
        <Heading as="h4" variant="banner" parts={banner.title.parts} />
        <Paragraph variant="banner" className="mb-[45px]">
          {banner.description}
        </Paragraph>
        <Button
          variant={banner.cta.variant as ButtonVariant}
          text={banner.cta.text}
          className={cn(banner.cta.className)}
          onClick={() => router.push(banner.cta.href)}
        />
      </div>
    </div>
  );
}
