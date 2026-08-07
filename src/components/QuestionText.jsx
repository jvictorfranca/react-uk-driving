const QuestionText = ({text, as= "p"}) => {

    const Tag = as
    
    const pStyle = {
        marginBottom: "35px"
    }

    const h3Style = {}
    
    return (
        <Tag style={pStyle}>
            {text}
        </Tag>
    )
}

export default QuestionText