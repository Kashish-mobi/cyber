import homepage from "@/data/homepage.json";
import PopularCard from "./ui/PopularCard";

const { popular } = homepage;

export default function PopularSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      {popular.items.map((product) => (
        <PopularCard key={product.id} {...product} />
      ))}
    </div>
  );
}
