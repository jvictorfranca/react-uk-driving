import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import {quizReducer} from "./state/quizReducer"
import './App.css'
import questions from "./data/questions"
import { useReducer } from 'react'
import QuestionView from './components/QuestionView'


const initialState = {
  currentQuestion: 0,
  answers: Array(questions.length).fill(null),
  submitted: false,
  timeLeft: 60*60

}

function App() {
  const [state, dispatch] = useReducer(
    (state, action) => quizReducer(state,action, questions.length),
    initialState
  )

  const q = questions[state.currentQuestion]

  const handleAnswer = (index) => {
    dispatch({type: "ANSWER", payload: index})
  }

  const questionView =  (
    <QuestionView 
    q={q}
    currentQuestion={state.currentQuestion}
    totalQuestions={questions.length}
    selectedAnswer={state.answers[state.currentQuestion]}
    timeLeft={state.timeLeft}
    onAnswer={handleAnswer}

    dispatch = {dispatch}

  />)

  const resultView = (
    <></>
  )

  return (
    <div className='app-container'>
    <h2>Driving test app</h2>

    <p>
      <strong> Current Question Index: </strong> {state.currentQuestion}
    </p>

    <div className='quiz-content'>
    {state.submitted ? resultView : questionView}

    </div>

    <div style={{display: "flex", gap: "5px", flexWrap: "wrap"}}>


      <button onClick={() => {dispatch({type: "NEXT"})}}>
        Next
      </button>

        <button onClick={() => {dispatch({type: "PREV"})}}>
        Prev
      </button>

        <button onClick={() => {dispatch({type: "SUBMIT"})}}>
        Submit
      </button>

    </div>
    </div>
  )
}

export default App
