import { useEffect, useState } from "react";

function Useeffect() {
	const [count, setCount] = useState(0);
	const [age, setAge] = useState(18);

	function increment() {
		setCount(count + 1);
	}

	function ageIncrement() {
		setAge(age + 1);
	}

	useEffect(() => {
		console.log("inside the useEffect");
	});

	useEffect(() => {
		console.log("inside the useEffect");
	}, []);

	useEffect(() => {
		console.log("count is", count);
	}, [count]);

	useEffect(() => {
		console.log("Age is", age);
	}, [age]);

	return (
		<div>
			Count value is: {count}
			<button onClick={increment}>Increment</button>

			Age is: {age}
			<button onClick={ageIncrement}>Age Increment</button>
		</div>
	);
}

export default Useeffect;
