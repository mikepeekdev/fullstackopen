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
			<table>
				<tbody>
					<StatisticLine text="good" value={good} />
					<StatisticLine text="neutral" value={neutral} />
					<StatisticLine text="bad" value={bad} />
					<StatisticLine text="all" value={all} />
					<StatisticLine text="average" value={average} />
					<StatisticLine text="positive" value={`${positive} %`} />
				</tbody>
			</table>
		</>
	)
}

const StatisticLine = ({text, value}) => {
	return (
		<tr>
			<td>{text}</td>
			<td>{value}</td>
		</tr>
	)
}

const Button = ({text, onClick}) => {
	return (
		<button onClick={onClick}>{text}</button>
	)
}

const App = () => {
	const [good, setGood] = useState(0)
	const [neutral, setNeutral] = useState(0)
	const [bad, setBad] = useState(0)

	return (
		<div>
			<Header headerText="give feedback" />
			<Button text="good" onClick={() => setGood(good + 1)} />
			<Button text="neutral" onClick={() => setNeutral(neutral + 1)} />
			<Button text="bad" onClick={() => setBad(bad + 1)} />
			<Statistics good={good} neutral={neutral} bad={bad} />
		</div>
	)
}

export default App
