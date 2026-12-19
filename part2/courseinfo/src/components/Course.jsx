const Subheader = ({ text }) => <h2>{text}</h2>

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
	const total = course.parts.reduce((s, p) => s + p.exercises, 0)

	return (
		<div>
			<Subheader text={course.name} />
			<Content parts={course.parts} />
			<Total total={total} />
		</div>
	)
}

export default Course
