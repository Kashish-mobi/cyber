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
            <div className="flex flex-col items-start justify-start">
  <p className="lg:mb-[28px] mb-[16px] text-[#909090] text-[16px] lg:text-[25px] font-[600] leading-[32px]">
    Pro.Beyond.
  </p>

  <h1 className="mb-[24px] text-white text-[48px] lg:text-[96px] font-[100] leading-[.7em] tracking-[-1.3px]">
    IPhone 14 <span className="font-[700]">Pro</span>
  </h1>

  <p className="lg:mb-[27px] mb-[16px] text-[#909090] text-[16px] lg:text-[20px] font-[400] leading-[1em] tracking-[-0.85px]">
    Created to change everything for the better. For everyone
  </p>

  <Button
    className="text-white text-[16px] font-[500] leading-[1em] tracking-[0.2px] px-[24px] 2xl:py-[16px] py-[12px] rounded-[8px] border-white border-[1px] lg:h-[56px] h-[40px] lg:min-w-[191px] min-w-[140px]"
    text="Shop Now"
    onClick={() => router.push('/products?category=iphone')}
  />
</div>
            <div className='flex items-center justify-center'>
                <Image src='/website/iphone.png' alt='Main Section' 
                 className='object-contain' width={406} height={632} />
            </div>
            </div>

        </div>
    </div>
  )
}

export default MainSection