import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { renderParts, type TextPart } from "@/lib/renderParts";

const headingVariants = {
  display:
    "text-secondary text-[72px] leading-[72px] lg:text-[96px] font-[100] md:leading-[0.7em] tracking-[-1.3px]",
  banner:
    "text-secondary text-[32px] md:text-[48px] lg:text-[72px] font-[100] leading-[72px] tracking-[-1px]",
  section: "text-primary text-[24px] font-[500] leading-[32px] tracking-[0.2px]",
  feature: "text-primary text-[49px] font-[500] leading-[40px]",
  featureSm: "text-[29px] font-[300] leading-[40px]",
  featureLg:
    "text-primary text-[32px] md:text-[48px] lg:text-[64px] font-[100] leading-[56px] tracking-[0px]",
  popular:
    "text-[33px] font-[300] leading-[48px] tracking-[0] text-center mb-[16px]",
  card: "text-[16px] font-[500] leading-[24px] tracking-[0] text-primary text-center",
  footer: "text-[16px] leading-[16px] font-[600] tracking-[0px] text-secondary",
  eyebrow: "text-muted text-[25px] font-[600] leading-[32px]",
} as const;

export type HeadingVariant = keyof typeof headingVariants;

type HeadingProps = {
  as?: ElementType;
  variant?: HeadingVariant;
  className?: string;
  children?: ReactNode;
  parts?: TextPart[];
} & Omit<HTMLAttributes<HTMLElement>, "children">;

export default function Heading({
  as: Tag = "h2",
  variant = "section",
  className,
  children,
  parts,
  ...props
}: HeadingProps) {
  return (
    <Tag className={cn(headingVariants[variant], className)} {...props}>
      {parts ? renderParts(parts) : children}
    </Tag>
  );
}
