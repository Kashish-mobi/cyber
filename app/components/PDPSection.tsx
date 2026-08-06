"use client";

import Link from "next/link";
import { useState } from "react";
import homepage from "@/data/homepage.json";
import { cn } from "@/lib/cn";
import ProductCard from "./ui/ProductCard";
import ProductGrid from "./ui/ProductGrid";

const { products: productsData, ui } = homepage;
type TabId = keyof typeof productsData.products;

export default function PDPSection() {
  const { tabs, products } = productsData;
  const [activeTab, setActiveTab] = useState<TabId>("new-arrivals");

  return (
    <div className="w-full flex justify-center">


    <section className="container py-[56px]">
      <div className="mb-[26px] flex w-full items-center gap-[32px] overflow-x-auto scrollbar-hide 2xl:mb-[32px]">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            href={`#${tab.id}`}
            className={cn(
              "whitespace-nowrap text-[18px] font-[500] leading-[32px] tracking-[-1.2px] md:tracking-[0]",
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
        ))}
      </div>

      <ProductGrid>
        {products[activeTab].map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            title2={"title2" in product ? product.title2 : undefined}
            price={product.price}
            image={product.image}
            buttonText={productsData.buyNowLabel ?? ui.buyNow}
            currencySymbol={ui.currencySymbol}
          />
        ))}
      </ProductGrid>
    </section>
    </div>
  );
}
