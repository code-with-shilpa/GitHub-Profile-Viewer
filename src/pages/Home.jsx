import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (username.trim()) {
      navigate(`/profile/${username.trim()}`);
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow p-4">
        <h3 className="text-center mb-4">GitHub Profile Viewer</h3>
        <SearchBar
          username={username}
          setUsername={setUsername}
          onSearch={handleSearch}
          onClear={() => setUsername("")}
          loading={false}
        />
      </div>
    </div>
  );
};

export default Home;
