import "./Button.css"

export const Button = ({children, selected, onClick, disabled}) => {
    return (
        <button onClick={onClick} className={`button ${selected ? "selected" : "outline"}`} disabled={disabled}>
            {children}
        </button>
    )
}