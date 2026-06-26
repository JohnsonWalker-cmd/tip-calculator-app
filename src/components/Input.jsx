const Input = ({placeholder , type , name , className, onChange , value}) => {
    return (
        <input
            placeholder={placeholder}
            type={type}
            name={name}
            className={className}
            value={value}
            onChange={onChange}
        >

        </input>
    )
}

export default Input;