import type  { ButtonProps} from "../types.ts"

export default function Button({children , variant = 'default' , onClick , isSelected = false}:  ButtonProps){
    const styles = {
        default :  isSelected 
        ? 'bg-green-400 text-grey-900'
        : "bg-green-900 text-white hover:bg-green-400 hover:text-grey-200",
        custom : "bg-grey-50 text-grey-500 hover:bg-grey-200"
    }
    return (
        <button
            type="button"
            onClick={onClick}
            className={`rounded-md px-6 py-3  font-display  active:text-grey-500 ${styles[variant]}`}
        >
            {children}
        </button>
    )
}