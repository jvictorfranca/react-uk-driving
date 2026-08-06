import { formatTime } from "../utils/formatTime"

const QuestionHeader = ({currentQuestion, totalQuestions,timeLeft}) => {
    return (
        <div
            style = {{display: "flex", justifyContent:"space-between", marginBottom: "10px"}}
        >
            <h2>
                Question {currentQuestion + 1} out of {totalQuestions}
            </h2>
            <div style={{fontSize: "10px", fontWeight:"bold"}}> Time left: {formatTime(timeLeft)} </div>

        </div>
    )
}

export default QuestionHeader