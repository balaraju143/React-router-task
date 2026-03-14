import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function UsersList() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="container">

      <h2>User List</h2>

      <ul className="userList">
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/user/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default UsersList;