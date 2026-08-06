import "./Button.css"

export const Button = ({children, selected, onClick}) => {
    return (
        <button onClick={onClick} className={`button ${selected ? "selected" : "outline"}`}>
            {children}
        </button>
    )
}