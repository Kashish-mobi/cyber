"use client";
import Link from "next/link";
import { useState } from "react";
import ProductCard from "./ui/ProductCard";

export default function PDPSection() {
  const tabs = [
    {
      name: "New Arrival",
      id: "new-arrivals",
    },
    {
      name: "Bestseller",
      id: "best-sellers",
    },
    {
      name: "Featured Products",
      id: "featured-products",
    },
  ];
  const newArrivals = [
    {
      id: "product-1",
      title: "Apple iPhone 14 Pro Max 128GB Deep Purple",
      price: 900,
      image: "/website/products/pc1.png",
    },
    {
      id: "product-2",
      title: "Blackmagic Pocket Cinema Camera 6K",
      price: 2535,
      image: "/website/products/pc2.png",
    },
    {
      id: "product-3",
      title: "Apple Watch Series 9 GPS 41mm Starlight Aluminium",
      price: 399,
      image: "/website/products/pc3.png",
    },
    {
      id: "product-4",
      title: "AirPods Max Silver Starlight Aluminium",
      price: 549,
      image: "/website/products/pc4.png",
    },
    {
      id: "product-5",
      title: "Samsung Galaxy Watch6 Classic 47mm Black",
      price: 369,
      image: "/website/products/pc5.png",
    },
    {
      id: "product-6",
      title: "Galaxy Z Fold5 Unlocked | 256GB | Phantom Black",
      price: 1799,
      image: "/website/products/pc6.png",
    },
    {
      id: "product-7",
      title: "Galaxy Buds FE",
      title2: "Graphite",
      price: 99.99,
      image: "/website/products/pc7.png",
    },
    {
      id: "product-8",
      title: 'Apple iPad 9 10.2" 64GB Wi-Fi Silver (MK2L3) 2021',
      price: 398,
      image: "/website/products/pc8.png",
    },
  ];
  const bestSellers = [
    {
      id: "product-9",
      title: "Apple iPhone 14 Pro Max 128GB Deep Purple ",
      price: 900,
      image: "/website/products/pc1.png",
    },
  ];
  const featuredProducts = [
    {
      id: "product-10",
      title: "Apple iPhone 14 Pro Max 128GB Deep Purple ",
      price: 900,
      image: "/website/products/pc1.png",
    },
  ];
  const products = {
    "new-arrivals": newArrivals,
    "best-sellers": bestSellers,
    "featured-products": featuredProducts,
  };
  const [activeTab, setActiveTab] = useState("new-arrivals");
  return (
    <div>
      <div className="container py-[56px]">
        <div className="flex flex-col items-start justify-start gap-[24px] 2xl:gap-[32px]">
          <div className="flex flex-wrap md:flex-nowrap items-center gap-[32px]">
            {tabs.map((tab) => (
              <div key={tab.id} className="flex items-center justify-center">
                <Link
                  href={`#${tab.id}`}
                  className={`text-[18px] font-[500] leading-[32px] tracking-[0] text-[#000000] ${activeTab === tab.id ? "text-[#000000] border-b-[2px] border-[#000000]" : "text-[#8B8B8B]"} `}
                  onClick={(e) => {e.preventDefault(); setActiveTab(tab.id)}}
                >
                  {tab.name}
                </Link>
              </div>
            ))}
          </div>
          <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[16px]">
            {products[activeTab as keyof typeof products].map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
