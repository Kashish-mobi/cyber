import homepage from "@/data/homepage.json";
import Heading from "./ui/Heading";
import ProductCard from "./ui/ProductCard";

const { discounts, ui } = homepage;

export default function DiscountedSection() {
  return (
    <section className="container py-[40px] 2xl:py-[80px]">
      <Heading as="h2" variant="section" className="mb-[32px] tracking-normal">
        {discounts.title}
      </Heading>

      <div className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-4">
        {discounts.items.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            buttonText={discounts.buyNowLabel ?? ui.buyNow}
            currencySymbol={ui.currencySymbol}
          />
        ))}
      </div>
    </section>
  );
}
