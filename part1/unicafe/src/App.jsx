import { useState } from 'react'

const Header = (props) => {
  return <h2>{props.text}</h2>
}

const Button = (props) => {
  const { onClick, text } = props
  return (
    <button onClick={onClick}>
      {text}
    </button>
  )
}

const App = () => {

  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const goodScore = 1
  const neutralScore = 0
  const badScore = -1


  const handleGoodClick = () => {
    setGood(good + 1)
  }

  const handleNeutralClick = () => {
    setNeutral(neutral + 1)
  }

  const handleBadClick = () => {
    setBad(bad + 1)
  }

  const all = good + neutral + bad
  const totalScore = good * goodScore + neutral * neutralScore + bad * badScore

  let average = 0
  let positive = 0

  if (all > 0) {
  average = totalScore / all
  positive = (good / all) * 100
  }

  return (
  <div>
    <Header text="give feedback" />
    <Button onClick={handleGoodClick} text="good" />
    <Button onClick={handleNeutralClick} text="neutral" />
    <Button onClick={handleBadClick} text="bad" />

    <Header text="statistics" />
    <div>good {good}</div>
    <div>neutral {neutral}</div>
    <div>bad {bad}</div>
    <div>all {all}</div>
    <div>average {average}</div>
    <div>positive {positive} %</div>
  </div>
)
} 

export default App