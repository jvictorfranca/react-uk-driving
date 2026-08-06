const QuestionText = ({text, as= "p"}) => {

    const Tag = as
    
    const pStyle = {
        fontSize: "10px",
        marginBottom: "5px"
    }

    const h3Style = {}
    
    return (
        <Tag>
            {text}
        </Tag>
    )
}

export default QuestionText