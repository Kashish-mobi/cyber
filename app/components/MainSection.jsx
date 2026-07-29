'use client';
import Image from 'next/image'
import Button from './ui/Button'
import { useRouter } from 'nextjs-toploader/app';
const MainSection = () => {
  const router = useRouter();
  return (
    <div>
        <div className=' bg-gradient-to-b from-[#211C24] to-[#211C24] flex items-center justify-center'>
            <div className=' flex flex-col md:flex-row items-center justify-center container 2xl:gap-[120px] md:gap-[40px] 2xl:gap-0'>
            <div className="flex flex-col items-center justify-center md:items-start md:justify-start pt-[88px] md:pt-0">
  <p className="lg:mb-[28px] mb-[16px] text-[#909090] text-[25px] font-[600] leading-[32px]">
    Pro.Beyond.
  </p>

  <h1 className="mb-[16px] md:mb-[24px] text-white text-[72px] leading-[72px] lg:text-[96px] font-[100] md:leading-[.7em] tracking-[-1.3px] text-center md:text-left">
    IPhone 14 <span className="font-[700]">Pro</span>
  </h1>

  <p className="lg:mb-[27px] mb-[32px] text-[#909090] text-[19px] leading-[24px] md::text-[20px] font-[400] md:leading-[1em] tracking-[0px] md:tracking-[-0.85px] text-center md:text-left">
    Created to change everything for the better. For everyone
  </p>

  <Button
    className="text-white text-[16px] font-[500] leading-[1em] tracking-[0.2px] px-[24px] 2xl:py-[16px] py-[12px] rounded-[8px] border-white border-[1px] h-[56px] min-w-[191px]"
    text="Shop Now"
    onClick={() => router.push('/products?category=iphone')}
  />
</div>
            <div className='flex items-center justify-center h-[337px] md:h-full'>
                <Image src='/website/iphone.png' alt='Main Section' 
                 className='object-contain mt-[150px] md:mt-0 scale-[0.95] md:scale-[1]' width={406} height={632} />
            </div>
            </div>

        </div>
    </div>
  )
}

export default MainSection