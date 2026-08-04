import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** All paragraph size/weight styles live here — pick one with `type`. */
const paragraphStyles = {
  body: "text-[14px] font-[400] leading-[24px]",
  lead: "text-[19px] font-[400] leading-[24px] md:text-[20px] md:leading-[1em] tracking-[0px] md:tracking-[-0.85px]",
  eyebrow: "text-[25px] font-[600] leading-[32px]",
  banner: "text-[16px] font-[400] leading-[32px]",
  footer: "text-[14px] font-[500] leading-[32px]",
  footerleft:"text-[14px] font-[500] leading-[1.71em]",
  nav: "text-[16px] font-[500] leading-[1em] tracking-[0px]",
  price: "text-[24px] font-[600] leading-[24px]",
} as const;

export type ParagraphType = keyof typeof paragraphStyles;

type ParagraphProps = {
  as?: "p" | "span";
  type?: ParagraphType;
  className?: string;
  children?: ReactNode;
};

export default function Paragraph({
  as: Tag = "p",
  type = "body",
  className,
  children,
}: ParagraphProps) {
  return (
    <Tag className={cn(paragraphStyles[type], className)}>{children}</Tag>
  );
}
