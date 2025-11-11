import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    if (!/^[a-zA-Z0-9-]+$/.test(username)) {
      setError("Only letters, numbers, and dashes are allowed");
      return;
    }

    setError("");
    navigate(`/profile/${username}`);
  };

  return (
    <div className="card p-4 shadow mx-auto" style={{ maxWidth: "500px" }}>
      <h2 className="text-center text-primary mb-3">GitHub Profile Viewer</h2>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        {error && <p className="text-danger text-center">{error}</p>}
        <div className="d-grid">
          <button className="btn btn-primary" type="submit">
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default Search;
