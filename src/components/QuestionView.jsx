import AnswerOptions from "./AnswerOptions"
import QuestionHeader from "./QuestionHeader"
import QuestionText from "./QuestionText"
import { Card } from "./ui/Card"

const QuestionView = ({
    q,
    currentQuestion,
    totalQuestions,
    selectedAnswer,
    onAnswer,
    timeLeft,
    dispatch,
}) => {

    return (
        <Card>
            <QuestionHeader 
                currentQuestion={currentQuestion}
                totalQuestions={totalQuestions}
                timeLeft={timeLeft}
            />

            <div style={{display: "flex", gap: "5px", flexDirection:"row"}}>
                <div style={{flex: 1}}>
                    <QuestionText
                     text={q.question} as="p"/>
                </div>

                <AnswerOptions
                options={q.options}
                selectedIndex={selectedAnswer}
                onSelect={onAnswer}
                />

            </div>

        </Card>
    )
}

export default QuestionView