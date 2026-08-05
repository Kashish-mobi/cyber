import Link from "next/link";
import { BreadCrumbs as BreadCrumbsIcon } from "../icons";

export type BreadCrumbsProps = {
  items: {
    label: string;
    href: string;
  }[];
};

export default function BreadCrumbs({ items }: BreadCrumbsProps) {
  return (
    <div className="flex items-center gap-[17px] h-[104px] hidden lg:flex">
      {items.map((item, index) => (
        <Link key={item.href} href={item.href} className={`flex items-center gap-[16px] tracking-[0.1px] ${index === items.length - 1 ? '' : 'text-muted'}`}>
          {item.label} {index !== items.length - 1 && <BreadCrumbsIcon />}
        </Link>
      ))}
    </div>
  )
}