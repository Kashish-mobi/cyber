import React from 'react'

type ButtonProps = {
  className: string
  text: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export default function Button({ className, text, ...props }: ButtonProps) {
  return (
    <button className={className + ' cursor-pointer'} {...props}>
      {text}
    </button>
  )
}
