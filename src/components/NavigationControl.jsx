import { Button } from "./ui/Button"
import {ArrowLeft, ArrowRight, CheckCircle} from "lucide-react"

const NavigationControls = ({currentQuestion, totalQuestions, dispatch}) => {

    return (
            <div style={{display: "flex", justifyContent: "space-between", marginTop: "15px"}}>

        <Button onClick={() => {dispatch({type: "PREV"})}} disabled = {currentQuestion === 0}>
        <ArrowLeft/>
      </Button>


            {currentQuestion !== totalQuestions - 1
            ? (<Button onClick={() => {dispatch({type: "NEXT"})}}>
                <ArrowRight />
                </Button> ) 
            : (<Button onClick={() => {dispatch({type: "SUBMIT"})}} >
                <CheckCircle />
                </Button>)

        }


    
    </div>
    )
}

export default NavigationControls