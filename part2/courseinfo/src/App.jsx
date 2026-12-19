const Header = ({ text }) => <h1>{text}</h1>

const Content = ({ parts }) => (
	<div>
		{parts.map(part => (
			<Part part={part} key={part.id} />
		))}
	</div>
)

const Part = ({ part }) => (
	<p>
		{part.name} {part.exercises}
	</p>
)

const Total = ({ total }) => <strong>total of {total} exercises</strong>

const Course = ({ course }) => {
	let total = 0
	course.parts.forEach(part => {
		total += part.exercises
	})

	return (
		<div>
			<Header text={course.name} />
			<Content parts={course.parts} />
			<Total total={total} />
		</div>
	)
}

const App = () => {
	const course = {
		id: 1,
		name: 'Half Stack application development',
		parts: [
			{
				name: 'Fundamentals of React',
				exercises: 10,
				id: 1,
			},
			{
				name: 'Using props to pass data',
				exercises: 7,
				id: 2,
			},
			{
				name: 'State of a component',
				exercises: 14,
				id: 3,
			},
		],
	}

	return <Course course={course} />
}

export default App
