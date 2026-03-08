import { useRef } from "react";

function Login() {
	const usernameRef = useRef<HTMLInputElement>(null);
	const passwordRef = useRef<HTMLInputElement>(null);

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		console.log("Username", usernameRef.current?.value);
		console.log("Password", passwordRef.current?.value);
	};

	return (
		<div>
			<form onSubmit={handleSubmit}>
				<h2>Login Form</h2>

				<input
					type="text"
					placeholder="Enter the username"
					ref={usernameRef}
				/>

				<input
					type="password"
					placeholder="Enter the password"
					ref={passwordRef}
				/>

				<br />
				<br />
				<button type="submit">Login</button>
			</form>
		</div>
	);
}

export default Login;
