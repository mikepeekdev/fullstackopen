import { useState } from 'react'

const Filter = ({ searchText, handleSearchChange }) => (
	<div>
		filter shown with <input value={searchText} onChange={handleSearchChange} />
	</div>
)

const PersonForm = ({
	addPerson,
	newName,
	handleNameChange,
	newNumber,
	handleNumberChange,
}) => (
	<form onSubmit={addPerson}>
		<div>
			name: <input value={newName} onChange={handleNameChange} />
		</div>
		<div>
			number: <input value={newNumber} onChange={handleNumberChange} />
		</div>
		<div>
			<button type="submit">add</button>
		</div>
	</form>
)

const Persons = ({ persons }) => (
	<div>
		{persons.map(person => (
			<Person key={person.name} person={person} />
		))}
	</div>
)

const Person = ({ person }) => (
	<p>
		{person.name} {person.number}
	</p>
)

const App = () => {
	const [persons, setPersons] = useState([
		{ name: 'Arto Hellas', number: '040-1234567' },
	])
	const [newName, setNewName] = useState('')
	const [newNumber, setNewNumber] = useState('')
	const [searchText, setSearchText] = useState('')

	const addPerson = event => {
		event.preventDefault()

		if (persons.some(person => person.name === newName)) {
			alert(`${newName} is already added to the phonebook.`)
			setNewName('')
			setNewNumber('')
			return
		}

		const newPerson = {
			name: newName,
			number: newNumber,
		}

		setPersons(persons.concat(newPerson))
		setNewName('')
		setNewNumber('')
	}

	const handleSearchChange = event => setSearchText(event.target.value)
	const handleNameChange = event => setNewName(event.target.value)
	const handleNumberChange = event => setNewNumber(event.target.value)

	const visiblePersons = persons.filter(person =>
		person.name.toLowerCase().includes(searchText.toLowerCase()),
	)

	return (
		<div>
			<h2>Phonebook</h2>
			<Filter searchText={searchText} handleSearchChange={handleSearchChange} />
			<h3>add a new</h3>
			<PersonForm
				addPerson={addPerson}
				newName={newName}
				handleNameChange={handleNameChange}
				newNumber={newNumber}
				handleNumberChange={handleNumberChange}
			/>
			<h3>Numbers</h3>
			<Persons persons={visiblePersons} />
		</div>
	)
}

export default App
