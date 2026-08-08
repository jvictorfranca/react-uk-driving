import {Card} from "./ui/Card"

const ScoreSummary = ({score, total}) => {
    const isPass = score > 42
    return(
        <Card>
            <h2 style = {{fontSize: "15px", marginBottom: "5px", color: isPass ? "green" : "red" }}
            > {isPass ? "You passed" : "You failed!"} </h2>
            <p>You scored: {score} out of {total}.</p>
        </Card>
    )
}

export default ScoreSummary