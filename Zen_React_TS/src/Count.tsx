interface CountProps {
	count: number
}

function Count({count}: CountProps) {

	console.log("2 count")

	return (
		<>
			<h2>Count value is {count}</h2>
		</>
	)
}

export default Count
