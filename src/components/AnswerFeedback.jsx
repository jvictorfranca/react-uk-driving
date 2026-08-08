const AnswerFeedback = ({options, correctAnswer, userAnswer}) => {
    return (
        <div>
            {options.map((option, index) => {
                const isUserAnswer = userAnswer === index;
                const isCorrectAnswer = correctAnswer === index
                const isWrongAnswer = isUserAnswer && !isCorrectAnswer
                return (
                    <div
                    key={index}
                    style={{
                        backgroundColor: isCorrectAnswer ? "green" : isWrongAnswer ? "red" : "transparent",
                        color: isWrongAnswer || isCorrectAnswer ? "white" : "inherit" ,
                        border: isUserAnswer ? "2px solid teal" : "1px solid gray",
                        whiteSpace: "pre-wrap",
                        borderRadius: "8px",
                        padding: "5px 10px"
                    }}
                    >
                        {option}
                        {isCorrectAnswer ? " ✓" : ""}
                        {isWrongAnswer ? " ✗" : " "}
                    </div>
                )
            })}
        </div>
    )
}

export default AnswerFeedback