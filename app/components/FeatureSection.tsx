"use client";

import { useRouter } from "nextjs-toploader/app";
import homepage from "@/data/homepage.json";
import { cn } from "@/lib/cn";
import type { TextPart } from "@/lib/renderParts";
import AppImage from "./ui/Image";
import Button, { type ButtonVariant } from "./ui/Button";
import Heading from "./ui/Heading";
import Paragraph from "./ui/Paragraph";

const { features } = homepage;
type FeatureItem = (typeof features.items)[number];
type RichText = string | { parts: TextPart[] };

function isParts(value: RichText): value is { parts: TextPart[] } {
  return typeof value !== "string";
}

function FeatureCopy({
  value,
  variant = "muted",
  className,
}: {
  value: RichText;
  variant?: "muted";
  className?: string;
}) {
  if (isParts(value)) {
    return <Paragraph variant={variant} className={className} parts={value.parts} />;
  }
  return (
    <Paragraph variant={variant} className={className}>
      {value}
    </Paragraph>
  );
}

function FeatureTitle({
  value,
  as = "h2",
  variant,
  className,
}: {
  value: RichText;
  as?: "h2" | "p";
  variant: "feature" | "featureSm" | "featureLg";
  className?: string;
}) {
  if (isParts(value)) {
    return <Heading as={as} variant={variant} className={className} parts={value.parts} />;
  }
  return (
    <Heading as={as} variant={variant} className={className}>
      {value}
    </Heading>
  );
}

function PlayStationCard({ item }: { item: FeatureItem }) {
  return (
    <div className={cn("relative grid min-h-[328px] grid-cols-1", item.className)}>
      <div className="relative h-[328px] overflow-hidden bg-secondary">
        <AppImage
          src={item.image.src}
          alt={item.image.alt}
          width={"width" in item.image ? item.image.width : 360}
          height={"height" in item.image ? item.image.height : 343}
          className="absolute top-0 left-0 h-[328px] w-[360px] object-cover"
        />
        <div className="relative z-10 ml-auto flex h-full max-w-[385px] flex-col justify-center pr-[48px] text-left">
          <FeatureTitle value={item.title} as="p" variant="feature" className="mb-[16px]" />
          <FeatureCopy value={item.description} />
        </div>
      </div>
    </div>
  );
}

function SplitCard({ item }: { item: FeatureItem }) {
  const isDark = "theme" in item && item.theme === "dark";
  const fill = "fill" in item.image && item.image.fill;

  return (
    <div className={cn("relative h-[272px] overflow-hidden", item.className)}>
      {fill ? (
        <AppImage
          src={item.image.src}
          alt={item.image.alt}
          fill
          className="object-contain object-left-bottom"
        />
      ) : (
        <AppImage
          src={item.image.src}
          alt={item.image.alt}
          width={"width" in item.image ? item.image.width : 136}
          height={"height" in item.image ? item.image.height : 190}
          className="absolute bottom-0 left-0 object-contain 2xl:bottom-[42px]"
        />
      )}

      <div className="flex h-full items-center justify-end pr-[48px] 2xl:pr-[66px]">
        <div>
          <FeatureTitle
            value={item.title}
            variant="featureSm"
            className={isDark ? "text-secondary" : "text-primary"}
          />
          <FeatureCopy
            value={item.description}
            className={cn("mt-[8px]", isDark && "text-muted-alt")}
          />
        </div>
      </div>
    </div>
  );
}

function MacbookCard({ item }: { item: FeatureItem }) {
  const router = useRouter();

  return (
    <div className={cn("relative grid min-h-[600px] grid-cols-1", item.className)}>
      <AppImage
        src={item.image.src}
        alt={item.image.alt}
        width={"width" in item.image ? item.image.width : 292}
        height={"height" in item.image ? item.image.height : 502}
        className="absolute right-0 bottom-[50px]"
      />
      <div className="relative z-10 flex items-center justify-start">
        <div className="flex max-w-[405px] flex-col items-start justify-start pl-[56px] text-left">
          <FeatureTitle value={item.title} as="p" variant="featureLg" className="mb-[16px]" />
          <FeatureCopy value={item.description} />
          {"cta" in item && item.cta ? (
            <Button
              variant={item.cta.variant as ButtonVariant}
              text={item.cta.text}
              className="mt-[16px]"
              onClick={() => router.push(item.cta!.href)}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function FeatureSection() {
  const [playstation, airpods, visionPro, macbook] = features.items;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div className="grid grid-cols-1">
        <PlayStationCard item={playstation} />
        <div className="grid grid-cols-2">
          <SplitCard item={airpods} />
          <SplitCard item={visionPro} />
        </div>
      </div>
      <MacbookCard item={macbook} />
    </div>
  );
}
