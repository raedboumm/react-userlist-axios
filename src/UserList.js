import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function UserList() {
  // State that holds the users returned by the API
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch the users once, when the component mounts
  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => setListOfUser(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status">Loading users...</p>;
  if (error) return <p className="status error">Error: {error}</p>;

  return (
    <div className="user-grid">
      {listOfUser.map((user) => (
        <div className="user-card" key={user.id}>
          <div className="avatar">
            {user.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </div>
          <h2>{user.name}</h2>
          <p className="username">@{user.username}</p>

          <ul className="details">
            <li>
              <span>Email</span>
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </li>
            <li>
              <span>Phone</span>
              {user.phone}
            </li>
            <li>
              <span>Website</span>
              <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
                {user.website}
              </a>
            </li>
            <li>
              <span>City</span>
              {user.address.city}
            </li>
            <li>
              <span>Company</span>
              {user.company.name}
            </li>
          </ul>
        </div>
      ))}
    </div>
  );
}

export default UserList;
