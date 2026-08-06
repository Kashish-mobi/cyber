"use client";
import Button from "./Button";
type InputProps = {
    type: string;
    placeholder: string;
    className: string;
    inputClassName: string;
    value?: string;
    inlineButton?: boolean;
    buttonText?: string;
    variant?: keyof typeof inputStyles;
    btnAction?: () => void;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const inputStyles = {
    base: "h-[56px] border border-border-light rounded-[8px] p-[14px] outline-none focus:border-primary focus:ring-0 placeholder:tracking-[-1px]",
}

const Input = ({ type, placeholder, className, inputClassName, value, inlineButton, buttonText, variant, btnAction, onChange }: InputProps) => {
    return(
        <div className="relative">
            <input type={type} placeholder={placeholder} className={`${variant ? inputStyles[variant] : ""} ${inputClassName} ${className}`} value={value} onChange={onChange} />
            {inlineButton && (
                <Button variant="dark" text={buttonText} className="absolute right-[16px] top-1/2 -translate-y-1/2 !h-[32px] !min-w-[77px] !text-[12px] !leading-[16px] !px-[8px] !py-0" onClick={btnAction} />
            )}
        </div>
    )
}

export default Input;