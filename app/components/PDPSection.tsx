"use client";

import Link from "next/link";
import { useState } from "react";
import homepage from "@/data/homepage.json";
import { cn } from "@/lib/cn";
import ProductCard from "./ui/ProductCard";

const { products: productsData, ui } = homepage;
type TabId = keyof typeof productsData.products;

export default function PDPSection() {
  const { tabs, products } = productsData;
  const [activeTab, setActiveTab] = useState<TabId>("new-arrivals");

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="container py-[56px]">
        <div className="flex flex-col items-start justify-start gap-[24px] 2xl:gap-[32px]">
          <div className="flex flex-wrap items-center gap-[32px] md:flex-nowrap">
            {tabs.map((tab) => (
              <div key={tab.id} className="flex items-center justify-center">
                <Link
                  href={`#${tab.id}`}
                  className={cn(
                    "text-[18px] font-[500] leading-[32px] tracking-[0]",
                    activeTab === tab.id
                      ? "border-b-[2px] border-primary text-primary"
                      : "text-muted-alt"
                  )}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab(tab.id as TabId);
                  }}
                >
                  {tab.name}
                </Link>
              </div>
            ))}
          </div>

          <div className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-4">
            {products[activeTab].map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                buttonText={productsData.buyNowLabel ?? ui.buyNow}
                currencySymbol={ui.currencySymbol}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
