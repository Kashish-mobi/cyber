import Paragraph from './ui/Paragraph'
import Image from 'next/image'
import Heading from './ui/Heading'

export default function CartStrip({ product }: { product: any }) {
  return (
    <div className="h-full lg:h-[138px] flex items-center justify-between">
   <div className="h-full lg:h-[138px] flex items-center justify-center gap-[15px]">
    <Image src={product.image} alt={product.title} width={90} height={90} />
    <div className="">
       <div className="flex flex-col gap-[8px] max-w-[196px] ">
        <Heading as="h3" variant="card" className="!text-left">{product.name}</Heading>
        <Paragraph as="p" type="body">{product.serialNumber}</Paragraph>
       </div>
   </div>
    </div>
    </div>
  )
}   