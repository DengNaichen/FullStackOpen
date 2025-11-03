import Header from "./Header"
import Content from "./Content"
import Total from "./Total"

const App = () => {
  const course = 'Half Stack application development'

    
  const parts = [
    {
      name: 'Fundamentals of React',
      exercises: 10
    },
    {
      name: 'Using props to pass data',
      exercises: 7
    },
    {
      name: 'State of component',
      exercises: 14
    }
  ]

  return (
    <div>
      <Header name={course}/>
      <Content parts={parts}/>
      <Total parts={parts}/>
    </div>
  )
}

export default App



const Hello = (props) => {

  const bornYear = () => {
    // this is the helper function for components
    // here, we don't need to pass the parameter age to this function, explictly
    // as the function can fully access the props
    const yearNow = new Date().getFullYear()
    return yearNow - props.age
  }
  return (
    <div>
      <p>
        Hello {props.name}, you are {props.age} years old
      </p>
      <p>So you were probably born in {bornYear()}</p>
    </div>
  )
}


const Hello = (props) => {

  const name = props.name
  const age = props.age

  const bornYear = () => new Date().getFullYear() - age
    // this is the helper function for components
    // here, we don't need to pass the parameter age to this function, explictly
    // as the function can fully access the props
    // const yearNow = new Date().getFullYear()
    // return yearNow - props.age
  // }
  return (
    <div>
      <p>
        Hello {name}, you are {age} years old
      </p>
      <p>So you were probably born in {bornYear()}</p>
    </div>
  )
}


const App = () => {
  const name = 'Peter'
  const age = 10

  return (
    <div>
      <h1> Greetings</h1>
      <Hello name="Maya" age = {26 + 10} />
      <Hello name={name} age={age} />
    </div>
  )
}


