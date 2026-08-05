type InputProps = {
    type: string;
    placeholder: string;
    className: string;
    inputClassName: string;
    value?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = ({ type, placeholder, className, inputClassName, value, onChange }: InputProps) => {
    return(
        <input type={type} placeholder={placeholder} className={`${inputClassName} ${className}`} value={value} onChange={onChange} />
    )
}

export default Input;