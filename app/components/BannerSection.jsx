'use client'
import Image from "next/image";
import Button from "./ui/Button";
import { useRouter } from 'nextjs-toploader/app';
const BannerSection = () => {
  const router = useRouter();
  return (
    <div className="relative w-full h-[448px]">
      <Image
        src="/website/banner.png"
        alt="Banner"
        fill
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center 2xl:pl-[45px] 2xl:mt-[66px]">
        <h4 className="text-white text-[32px] md:text-[48px] lg:text-[72px] font-[100] leading-[72px] tracking-[-1px]"> Big Summer <span className="font-[300]">Sale</span></h4>
        <p className="text-[#787878] text-[16px] font-[400] leading-[32px] tracking-[0px] mb-[45px]">Commodo fames vitae vitae leo mauris in. Eu consequat.</p>
        <Button
          text="Shop Now"
          className=" border-white border-2 rounded-[6px] text-white text-[16px] font-[500] leading-[24px] tracking-[0px] h-[56px] w-[191px] hover:bg-white hover:text-black"
          onClick={() => router.push("/products")}
        />
      </div>
    </div>
  );
};

export default BannerSection;