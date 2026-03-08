import { useEffect, useState } from "react";

type User = {
	id: number;
	name: string;
	username: string;
	email: string;
	website: string;
};

function Fetch() {
	const [users, setUsers] = useState<User[]>([]);

	const getUsers = async () => {
		try {
			const response = await fetch("https://jsonplaceholder.typicode.com/users");
			const data: User[] = await response.json();
			const limitUsers = data.slice(0, 5);
			setUsers(limitUsers);
		} catch (error) {
			console.error(error);
		}
	};

	// useEffect(() => {
	// 	fetch("https://jsonplaceholder.typicode.com/users")
    //     // "https://jsonplaceholder.typicode.com/users?_limit=5" to limit the number of users
	// 		.then((response) => response.json())
	// 		.then((data: User[]) => setUsers(data));
	// }, []);


    // https://api.unsplash.com/photos/?client_id=wS9tTa0YyuoVSzAcZL3KajLq748MwkFWtHc36-KJW5k
	return (
		<div>
			<h2>Users List</h2>
			{users.map((user) => (
				<div
					key={user.id}
					style={{
						border: "1px solid black",
						padding: "20px",
						background: "skyblue",
						margin: "20px",
					}}
				>
					<strong>{user.username}</strong>
					<p>{user.name}</p>
					<em>{user.email}</em>
					<br />
					<mark>{user.website}</mark>
				</div>
			))}
		</div>
	);
}

export default Fetch;
