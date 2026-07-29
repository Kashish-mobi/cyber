import Image from "next/image";
import Link from "next/link";
function PopularCard({image, title, desc, buttonText, slug = "", cardClassName = "", theme = "light"}: {image: string, title: string, desc: string, buttonText: string, slug: string, cardClassName?: string, theme?: string}) {
  return (
    <div className={`relative py-[22px] px-[32px] 2xl:pb-[56px] flex flex-col items-start justify-start ${cardClassName}`}>
        <div className="flex items-start justify-start overflow-hidden">
            <Image src={image} alt={title} width={360} height={327} className="h-[327px] w-[360px] object-contain mb-[14px] scale-130 " />
        </div>
        <div className="flex flex-col items-start justify-start mt-[16px]">
            <h3 className={`text-[33px] font-[300] leading-[48px] tracking-[0] text-[#000000] text-center mb-[16px] ${theme === "dark" ? "text-[#FFFFFF]" : "text-[#000000]"}`}>{title}</h3>
            <p className={`text-[14px] font-[400] leading-[24px] tracking-[0.1px] text-[#909090] text-start mb-[16px] ${theme === "dark" ? "text-[#FFFFFF]" : "text-[#909090]"}`}>{desc}</p>
        </div>
        <Link href={slug} className={`text-[16px] font-[500] leading-[24px] tracking-[0] text-[#000000] text-start border-[1px] h-[56px] w-full 2xl:w-[191px] rounded-[8px] flex items-center justify-center border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] transition-all duration-300 ${theme === "dark" ? "text-[#FFFFFF] border-[#FFFFFF] hover:bg-[#FFFFFF] hover:!text-[#000000] hover:!border-[#000000]" : "text-[#000000] border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] hover:!border-[#000000]"}`}>{buttonText}</Link>
    </div>
  );
}

export default PopularCard;