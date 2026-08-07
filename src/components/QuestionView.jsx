import AnswerOptions from "./AnswerOptions"
import MediaDisplay from "./MediaDisplay"
import NavigationControls from "./NavigationControl"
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

            <QuestionText
                text={q.question} as="p"/>

            <div style={{display: "flex", gap: "5px", flexDirection:"row"}}>
                <div style={{flex: 1}}>
                <AnswerOptions
                options={q.options}
                selectedIndex={selectedAnswer}
                onSelect={onAnswer}
                />
                </div>

                {
                    (q.type === "image" || q.type === "video") && (

                        <MediaDisplay 
                            key={q.id}
                            type= {q.type}
                            image= {q.image}
                            video={q.video}
                        />

                    )


                }

                
            </div>
                <NavigationControls currentQuestion={currentQuestion} totalQuestions={totalQuestions} dispatch={dispatch}/>

        </Card>
    )
}

export default QuestionView