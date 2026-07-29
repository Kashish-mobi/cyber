import PopularCard from "./ui/PopularCard";
function PopularSection() {
    const popularProducts = [
        {
          id: "product-1",
          image: "/website/popular/pp1.png",
          title: "Popular Products",
          desc: "iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.",
          buttonText: "Shop Now",
          slug: "/products",
          cardClassName: "bg-white",
        },
        {
          id: "product-2",
          image: "/website/popular/pp2.png",
          title: "Ipad Pro",
          desc: "iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.",
          buttonText: "Shop Now",
          slug: "/products",
          cardClassName: "bg-[#F9F9F9]",
        },
        {
          id: "product-3",
          image: "/website/popular/pp3.png",
          title: "Samsung Galaxy",
          desc: "iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.",
          buttonText: "Shop Now",
          slug: "/products",
          cardClassName: "bg-[#EAEAEA]",
        },
        {
          id: "product-4",
          image: "/website/popular/pp4.png",
          title: "Macbook Pro",
          desc: "iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.",
          buttonText: "Shop Now",
          slug: "/products",
          cardClassName: "bg-[#2C2C2C]",
          theme: "dark",
        },
      ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {popularProducts.map((product) => (
            <PopularCard key={product.id} {...product} />
        ))}
    </div>
  )
}

export default PopularSection