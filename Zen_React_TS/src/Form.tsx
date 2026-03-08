import React, { useState } from "react";

function Form() {
	const [email, setEmail] = useState<string>("");

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		console.log("submitted the email", email);
	}

	function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
		setEmail(event.target.value);
	}

	return (
		<>
			<form onSubmit={handleSubmit}>
				<input
					type="text"
					placeholder="Enter the username"
					value={email}
					onChange={handleChange}
				/>
				<button type="submit">Login</button>
			</form>
		</>
	);
}

export default Form;
