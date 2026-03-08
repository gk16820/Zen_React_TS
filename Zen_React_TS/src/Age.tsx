interface AgeProps {
	age: number
}

function Age({ age }: AgeProps) {
	console.log("3 age")
	return (
		<>
			<h2>Age is {age}</h2>
		</>
	)
}

export default Age
