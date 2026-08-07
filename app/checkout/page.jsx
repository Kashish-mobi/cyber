'use client'
import React, { useState } from 'react'
import { Address, Shipping, Payment, Edit, Delete, PlusLine } from '@/app/icons'
import Heading from '@/app/components/ui/Heading'
import  Radio  from '@/app/components/ui/Radio'
import  Paragraph  from '@/app/components/ui/Paragraph'
import  Button  from '@/app/components/ui/Button'
const checkoutSteps = [
    {
        id: 1,
        step: 1,
        title: 'Address',
        icon: <Address />,
    },
    {
        id: 2,
        step: 2,
        title: 'Shipping',
        icon: <Payment />,
    },
    {
        id: 3,
        step: 3,
        title: 'Payment',
        icon: <Shipping />,
    },
]
const addresses = [
    {
      id: 1,
      address: "2118 Thornridge",
      fullAddress: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      phone: "(209) 555-0104",
      email: "",
      type: "HOME",
      isDefault: true,
    },
    {
      id: 2,
      address: "Headoffice",
      fullAddress: "2715 Ash Dr. San Jose, South Dakota 83475",
      phone: "(704) 555-0127",
      email: "",
      type: "OFFICE",
      isDefault: false,
    },
  ];
const TypeStripe = ({ type }) => {
  return (
    <div className='bg-primary px-[8px] rounded-[4px] h-[23px] flex items-center justify-center'>
      <Paragraph type='typeStripe' className='text-white'>{type}</Paragraph>
    </div>
  )
}
const AddressCard = ({ address }) => {
  return (
    <div className='bg-surface-card p-[24px] rounded-[8px] flex justify-between items-center'>
      <div className='flex items-start gap-[16px]'>
        <Radio
          id={address.id}
          name='address'
          value={address.id}
          checked={address.id === address.id}
          onChange={() => {}}
          width='24px'
          height='24px'
        />
         <div className='flex flex-col items-start justify-start gap-[16px]'>
            <div className='flex items-center gap-[16px]'>
            <Paragraph type='address'>{address.address}</Paragraph>
            <TypeStripe type={address.type} />
            </div>

         <div className='flex flex-col items-start justify-start gap-[8px]'>
         <Paragraph type='address' className='!tracking-[-1.1px]'>{address.fullAddress}</Paragraph>
         <Paragraph type='address' className='!tracking-[-1.1px]'>{address.phone}</Paragraph>
         </div>
         </div>
       </div>
       <div className='flex items-center gap-[24px]'>
        <Edit />
        <Delete />
       </div>
       
     </div>
   )
 }
const AddressForm = () => {
  const handleBack = () => {
    setStep(step - 1)
  }
  const handleNext = () => {
    setStep(step + 1)
  }
  return (
    <div className='my-[48px] flex flex-col gap-[32px]'>
      <Heading as='h3' variant='checkoutStepTitle'>Select Address</Heading>
      <div className='flex flex-col gap-[24px]'>   
          {addresses.map((address) => (
            <AddressCard key={address.id} address={address} />
          ))}
        </div>
        <div className='flex items-center justify-center gap-[8px] pt-[16px] cursor-pointer flex-col'>
          <PlusLine />  
          <Paragraph type='cart'>Add New Address</Paragraph>
        </div>
        <div className='flex  items-center justify-end gap-[24px] pt-[32px] cursor-pointer'>
            <Button variant='dark' className='!h-[64px] !w-[210px]' onClick={handleBack}>Back</Button>
            <Button variant='fill-dark' className='!h-[64px] !w-[210px]' onClick={handleNext}>Next</Button>
        </div>
    </div>
  )
}
const ShippingForm = () => {
  return (
    <div>
      <Heading as='h3' variant='checkoutStepTitle'>Shipping</Heading>
    </div>
  )
}
const PaymentForm = () => {
  return (
    <div>
      <Heading as='h3' variant='checkoutStepTitle'>Payment</Heading>
    </div>
  )
}
export default function CheckoutPage() {
    const [step, setStep] = useState(1)
  return (
    <div>
      <div className='container'>
        <div className='md:py-[72px] py-[40px]'>
            <div className='md:flex md:items-center md:justify-between'>
                {checkoutSteps.map((step) => (
                    <div key={step.id} className='flex items-center gap-[8px] lg:w-[160px]'>
                       {step.icon}
                       <div>
                        <Heading as='h3' variant='checkoutStep'>Step {step.step}</Heading>
                        <Heading as='h4' variant='checkoutStepTitle'>{step.title}</Heading>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        {/* step 1 */}
        {step === 1 && <AddressForm />}
        {step === 2 && <ShippingForm />}
        {step === 3 && <PaymentForm />}
    </div>
    </div>
    )
}