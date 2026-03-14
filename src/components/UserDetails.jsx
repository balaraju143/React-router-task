import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function UserDetails() {

  const { id } = useParams();

  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="details">

      <h2>User Details</h2>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>

      <p><strong>Company Name:</strong> {user.company.name}</p>

      <p><strong>Street:</strong> {user.address.street}</p>
      <p><strong>City:</strong> {user.address.city}</p>
      <p><strong>Zip Code:</strong> {user.address.zipcode}</p>

      <p><strong>Latitude:</strong> {user.address.geo.lat}</p>
      <p><strong>Longitude:</strong> {user.address.geo.lng}</p>

    </div>
  );
}

export default UserDetails;