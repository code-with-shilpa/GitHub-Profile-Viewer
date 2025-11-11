import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Repos from "./Repo";


const Profile = () => {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError("");

    axios
      .get(`https://api.github.com/users/${username}`)
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("User not found or rate limit exceeded");
        setLoading(false);
      });
  }, [username]);

  if (loading)
    return (
      <h4 className="text-center mt-5 text-primary">Loading profile...</h4>
    );

  if (error)
    return (
      <div className="text-center mt-5">
        <p className="text-danger">{error}</p>
        <Link to="/" className="btn btn-secondary">
          Back
        </Link>
      </div>
    );

  return (
    <div className="text-center">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "600px" }}>
        <img
          src={user.avatar_url}
          alt="avatar"
          className="rounded-circle mx-auto mb-3"
          width="120"
        />
        <h3 className="text-primary">{user.name || user.login}</h3>
        <p>{user.bio}</p>
        <p>
          Followers: {user.followers} | Following: {user.following}
        </p>
        <p>Public Repos: {user.public_repos}</p>
        <a href={user.html_url} target="_blank" rel="noreferrer">
          <button className="btn btn-outline-dark m-2">View on GitHub</button>
        </a>
        <Link to="/" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <Repos username={username} />
    </div>
  );
};

export default Profile;
