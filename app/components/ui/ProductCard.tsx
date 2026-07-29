import Image from "next/image";
import { Wishlist } from "../../icons";
import Button from "./Button";
export default function ProductCard({title, price, image, id, title2 = ""}: {title: string, price: number, image: string, id: string, title2?: string}) {
    const productId = id;
    return (
        <div className='relative bg-[#F6F6F6] 2xl:pt-[70px] py-[24px] px-[16px] rounded-[8px] flex flex-col items-center justify-center'>
            {/* wishlist icon */}
            <button className='flex items-center justify-end absolute top-[22px] right-[16px] z-10 cursor-pointer' onClick={() => {console.log("wishlist " + productId)}}>
                <Wishlist />
            </button>
            {/* image */}
            <div className='flex items-center justify-center'>
                <Image src={image} alt={title} width={160} height={160} className='h-[160px] w-[160px] object-contain' />
            </div>
            <div className='flex flex-col items-center justify-center mt-[16px]'>
                <h3 className='text-[16px] font-[500] leading-[24px] tracking-[0] text-[#000000] text-center'>{title}</h3>
                <h4 className='text-[16px] font-[500] leading-[24px] tracking-[0] text-[#000000] text-center'>{title2}</h4>
            </div>
            <div className='flex items-center justify-center mt-[16px]'>
                <p className='text-[24px] font-[600] leading-[24px] tracking-[0] text-[#000000] text-center'>${price}</p>
            </div>
            {/* add to cart button */}
            <Button
  className="h-[48px] w-full rounded-[8px] bg-[#000000] text-center text-[14px] font-[500] leading-[24px] text-[#FFFFFF] 2xl:w-[188px] mt-[24px]"
  text="Buy Now"
/>
        </div>
    )
}