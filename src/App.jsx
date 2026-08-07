import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import {quizReducer} from "./state/quizReducer"
import './App.css'
import questions from "./data/questions"
import { useReducer } from 'react'
import QuestionView from './components/QuestionView'
import ProgressBar from './components/ProgressBar'
import AppBanner from './components/AppBanner'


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
    <ProgressBar currentQuestion={state.currentQuestion} totalQuestions = {questions.length} />
    <AppBanner />
    <div className='quiz-content'>
    {state.submitted ? resultView : questionView}

    </div>


    </div>
  )
}

export default App
