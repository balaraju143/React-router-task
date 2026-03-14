import React from "react";
import { Routes, Route } from "react-router-dom";
import UsersList from "./components/UsersList";
import UserDetails from "./components/UserDetails";
import "./APP.css"
function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>User Directory</h1>

      <Routes>
        <Route path="/" element={<UsersList />} />
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
    </div>
  );
}

export default App;