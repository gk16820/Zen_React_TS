import React from "react";
import { Link, useParams } from "react-router-dom";

function Users() {
  // users data
  const users = [
    { id: 1, name: "venkat" },
    { id: 2, name: "rama" },
    { id: 3, name: "sai" },
  ];

  return (
    <div>
      <h2>Users List</h2>

      {/* loop through the users */}
      {users.map((user) => (
        <p key={user.id}>
          <Link to={`/users/${user.id}`}>
            View {user.name} details
          </Link>
        </p>
      ))}
    </div>
  );
}

function UserDetails() {
  // read the url id parameter
  const { id } = useParams();

  const users = [
    { id: 1, name: "venkat", city: "bangalore", state: "KA", country: "INDIA" },
    { id: 2, name: "rama", city: "chennai", state: "TA", country: "INDIA" },
    { id: 3, name: "sai", city: "hyderabad", state: "TN", country: "INDIA" },
  ];

  // find the user based on the URL ID
  const user = users.find((user) => user.id === Number(id));

  return (
    <div>
      <h2>User Details</h2>
      {/* conditional rendering */}
      {user ? (
        <>
          <p><strong>Id</strong> {user.id}</p>
          <p><strong>name</strong> {user.name}</p>
          <p><strong>city</strong> {user.city}</p>
          <p><strong>state</strong> {user.state}</p>
          <p><strong>country</strong> {user.country}</p>
        </>
      ) : (
        <p> User is not found</p>
      )}
    </div>
  );
}

export default Users;
export { UserDetails };
