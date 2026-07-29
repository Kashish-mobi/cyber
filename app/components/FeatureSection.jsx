'use client';
import Image from 'next/image'
import Button from './ui/Button'
import { useRouter } from 'nextjs-toploader/app';
const FeatureSection = () => {
  const router = useRouter();
  return (
   <div>
    <div className='grid grid-cols-1 md:grid-cols-2'>
        <div className='grid grid-cols-1'>
        <div className="relative grid min-h-[328px] grid-cols-1 bg-white">
  {/* PlayStation Image */}
  <Image
    src="/website/PlayStation.png"
    alt="PlayStation 5"
    width={360}
    height={343}
    className="absolute top-0 left-0 h-[328px] w-[360px] object-cover"
  />

  {/* Text */}
  <div className="relative h-[328px] bg-white overflow-hidden">
  <Image
    src="/website/PlayStation.png"
    alt="PlayStation 5"
    width={360}
    height={343}
    className="absolute top-0 left-0 h-[328px] w-[360px] object-cover"
  />

  <div className="relative z-10 ml-auto flex h-full max-w-[385px] flex-col justify-center pr-[48px] text-left">
    <p className="mb-[16px] text-[49px] font-[500] leading-[40px] text-black">
      Playstation 5
    </p>

    <p className="text-[14px] font-[500] leading-[24px] text-[#909090]">
      Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will
      redefine your PlayStation experience.
    </p>
  </div>
</div>
</div>
<div className="grid grid-cols-2">
  {/* First Card */}
  <div className="relative h-[272px] overflow-hidden bg-[#f1f1f1]">
    <Image
      src="/website/headphone.png"
      alt="Apple AirPods Max"
      fill
      className="object-contain object-left-bottom"
    />

<div className="flex h-full items-center justify-end pr-[48px] 2xl:pr-[66px]">
  <div>
    <h2 className="text-[29px] font-[300] leading-[40px]">
      Apple
      <br />
      AirPods
      <br />
      <span className="font-[500]">Max</span>
    </h2>

    <p className="mt-[8px] text-[14px] font-[500] leading-[24px] text-[#909090]">
      Computational audio.
      <br />
      Listen, it&apos;s powerful
    </p>
  </div>
</div>
  </div>

  {/* Second Card */}
  <div className="relative h-[272px] overflow-hidden bg-[#333333]">
  <Image
    src="/website/game.png"
    alt="Apple Vision Pro"
    width={136}
    height={190}
    className="absolute bottom-0 2xl:bottom-[42px] left-0 object-contain"
  />

  <div className="flex h-full items-center justify-end pr-[48px] 2xl:pr-[70px]">
    <div>
      <h2 className="text-[29px] font-[300] leading-[40px] text-white">
        Apple
        <br />
        Vision <span className="font-medium">Pro</span>
      </h2>

      <p className="mt-[8px] text-[14px] font-[500] leading-[24px] text-gray-400">
        An immersive way to
        <br />
        experience
        <br />
        entertainment
      </p>
    </div>
  </div>
</div>
</div>
        </div>
        <div className="grid grid-cols-1 min-h-[600px] bg-[#EDEDED] relative">
  <Image
    src="/website/macbook.png"
    alt="Feature 2"
    width={292}
    height={502}
    className="absolute bottom-[50px] right-0"
  />

  <div className="relative z-10 flex items-center justify-start">
    <div className='flex flex-col items-start justify-start max-w-[405px] text-left pl-[56px]'>
      <p className="mb-[16px] text-[32px] md:text-[48px] lg:text-[64px] font-[100] leading-[56px] tracking-[0px] text-black">
        Macbook <span className='font-[500]'>Air</span>
      </p>

      <p className="text-[14px] font-[500] leading-[24px] tracking-[0px] text-[#909090]">
      The new 15‑inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.
      </p>
      <Button className='text-[#000000] text-[16px] mt-[16px] font-[500] leading-[1em] tracking-[0.2px] px-[24px] py-[16px] rounded-[8px] border-[#000000] border-[1px] h-[56px] min-w-[191px] cursor-pointer' text="Shop Now" onClick={() => router.push('/products')} />
    </div>
  </div>
</div>
    </div>
   </div>
  )
}

export default FeatureSection