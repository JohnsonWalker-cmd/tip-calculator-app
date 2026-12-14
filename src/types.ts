export type ButtonProps = {
    children : React.ReactNode,
    onClick: () => void,
    variant?: 'default' | 'custom',
    isSelected?: boolean,
}
export type  InputProps = {
    name? : string,
    onChange : (e: React.ChangeEvent<HTMLInputElement>)=> void;
    placeholder?: string,
    value : string | number ,
    type?: React.HTMLInputTypeAttribute,
    className?: string,
}