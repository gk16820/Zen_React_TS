import Title from "./Title"
import Age from "./Age"
import AgeBtn from "./AgeBtn"
import Count from "./Count"
import CountBtn from "./CountBtn"
import { useState } from "react"

function App() {
   //state variables for count and age
	// create the state variables for the count and age
	const[count, setCount] = useState(0);
	const[age, setAge] = useState(18)

	// function to increase the count
	const handleCount = () => {
		setCount(count + 1)
	}

	// function to increase the age
	const handleAge = () => {
		setAge(age + 1)
	}

	return (
		<div>
			<Title />
			<Count count = {count} />
			<CountBtn handleCount = {handleCount}/>
			<Age age = {age}/>
			<AgeBtn handleAge = {handleAge}/>
		</div>
	)
}

export default App
