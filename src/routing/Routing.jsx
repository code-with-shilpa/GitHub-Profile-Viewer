import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Search from "../components/Search";
import Profile from "../components/Profile";

function App() {
  return (
    <Router>
      <div className="container mt-5">
        <Routes>
          <Route path="/" element={<Search/>} />
          <Route path="/profile/:username" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
