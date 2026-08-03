import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { renderParts, type TextPart } from "@/lib/renderParts";

const paragraphVariants = {
  muted: "text-[14px] font-[500] leading-[24px] text-muted",
  mutedLg:
    "text-muted text-[19px] leading-[24px] md:text-[20px] font-[400] md:leading-[1em] tracking-[0px] md:tracking-[-0.85px]",
  eyebrow: "text-muted text-[25px] font-[600] leading-[32px]",
  body: "text-[14px] font-[400] leading-[24px] tracking-[0.1px] text-muted",
  banner: "text-muted-banner text-[16px] font-[400] leading-[32px] tracking-[0px]",
  footer: "text-[14px] font-[500] leading-[1.71em] text-muted-footer",
  footerLink:
    "text-[14px] leading-[32px] font-[400] tracking-[0px] text-muted-footer transition-colors hover:text-secondary",
  price: "text-[24px] font-[600] leading-[24px] tracking-[0] text-primary text-center",
  nav: "text-[16px] font-[500] leading-[1em] tracking-[0.2px]",
} as const;

export type ParagraphVariant = keyof typeof paragraphVariants;

type ParagraphProps = {
  as?: ElementType;
  variant?: ParagraphVariant;
  className?: string;
  children?: ReactNode;
  parts?: TextPart[];
} & Omit<HTMLAttributes<HTMLElement>, "children">;

export default function Paragraph({
  as: Tag = "p",
  variant = "muted",
  className,
  children,
  parts,
  ...props
}: ParagraphProps) {
  return (
    <Tag className={cn(paragraphVariants[variant], className)} {...props}>
      {parts ? renderParts(parts) : children}
    </Tag>
  );
}
