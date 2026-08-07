import { Button } from "./ui/Button"

const AnswerOptions = ({options, selectedIndex, onSelect}) => {
    
    return (
        <div>

        {options.map((option,index) => {
            return (<div key={index}
                style = {{marginBottom:"5px"}}
            >
                <Button 
                    selected = {selectedIndex === index}
                    onClick = {() => onSelect(index)}
                >
                    {option}
                </Button>

            </div>)
        })}

        </div>
    )
}

export default AnswerOptions