'use client';
import ProductCard from "./ui/ProductCard";

const discountedProducts = [
  {
    id: "discounted-product-1",
    title: "Apple iPhone 14 Pro 512GB",
    title2: "Gold (MQ233)",
    price: 1437,
    image: "/website/discount/d1.png",
  },
  {
    id: "discounted-product-2",
    title: "AirPods Max Silver",
    title2: "Starlight Aluminium",
    price: 549,
    image: "/website/discount/d2.png",
  },
  {
    id: "discounted-product-3",
    title: "Apple Watch Series 9 GPS",
    title2: "41mm Starlight Aluminium",
    price: 399,
    image: "/website/discount/d3.png",
  },
  {
    id: "discounted-product-4",
    title: "Apple iPhone 14 Pro 1TB Gold",
    title2: "(MQ2V3)",
    price: 1499,
    image: "/website/discount/d4.png",
  },
];

export default function DiscountedSection() {
  return (
    <section className="container py-[40px] 2xl:py-[80px]">
      <h2 className="mb-[32px] text-[24px] font-[500] leading-[32px]">
        Discounts up to -50%
      </h2>

      <div className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-4">
        {discountedProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}