const Part = (props) => {
    return (
        <p>{props.part.name} {props.part.exercises}</p>
    )
}

const Content = (props) => {
    return (
        <>
        {
            props.parts.map((part, index) => (
                <Part key={index} part={part} />
            ))
        }
        </>
    )
}

export default Content