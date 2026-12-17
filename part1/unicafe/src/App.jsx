import { useState } from 'react'

const Header = ({headerText}) => {
	return (
		<h1>{headerText}</h1>
	)
}

const Statistics = ({good, neutral, bad}) => {
	const all = good + neutral + bad
	const average = all === 0 ? 0 : (good - bad) / all
	const positive = all === 0 ? 0 : good / all * 100

	if (all === 0) {
		return (
			<>
				<Header headerText="statistics" />
			<p>No feedback given</p>
			</>
		)
	}

	return (
		<>
			<Header headerText="statistics" />
			<p>good {good}</p>
			<p>neutral {neutral}</p>
			<p>bad {bad}</p>
			<p>all {all}</p>
			<p>average {average}</p>
			<p>positive {positive} %</p>
		</>
	)
}

const App = () => {
	const [good, setGood] = useState(0)
	const [neutral, setNeutral] = useState(0)
	const [bad, setBad] = useState(0)

	return (
		<div>
			<Header headerText="give feedback" />
			<button onClick={() => setGood(good + 1)}>good</button>
			<button onClick={() => setNeutral(neutral + 1)}>neutral</button>
			<button onClick={() => setBad(bad + 1)}>bad</button>
			<Statistics good={good} neutral={neutral} bad={bad} />
		</div>
	)
}

export default App
