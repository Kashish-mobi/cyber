import homepage from "@/data/homepage.json";
import Heading from "./ui/Heading";
import ProductCard from "./ui/ProductCard";
import ProductGrid from "./ui/ProductGrid";

const { discounts, ui } = homepage;

export default function DiscountedSection() {
  return (
    <div className="w-full flex items-center justify-center">


    <section className="container pt-[63px] pb-[58px] 2xl:py-[80px]">
      <Heading as="h2" variant="section" className="mb-[32px] tracking-normal">
        {discounts.title}
      </Heading>

      <ProductGrid>
        {discounts.items.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            title2={product.title2}
            price={product.price}
            image={product.image}
            buttonText={discounts.buyNowLabel ?? ui.buyNow}
            currencySymbol={ui.currencySymbol}
          />
        ))}
      </ProductGrid>
    </section>
    </div>
  );
}
