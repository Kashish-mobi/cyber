"use client";
import { useRouter } from "next/navigation";
import Button from "@/app/components/ui/Button";
const ProductPage = ({ params }) => {
    const router = useRouter();
  const { id } = params;
  return (
    <div>
        <h1>Product Page {id}</h1>
        <Button variant="solid" text="Add to Cart" onClick={() => {
            router.push(`/cart`);
        }} />
    </div>
  )
}

export default ProductPage