import type  { InputProps} from "../types.ts"


const Input = ({placeholder , type='text' , name , className, onChange , value}: InputProps) => {
    return (
        <input
            placeholder={placeholder}
            type={type}
            name={name}
            className={className}
            value={value}
            onChange={onChange}
        />
    )
}

export default Input;