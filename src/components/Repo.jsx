import React, { useEffect, useState } from "react";
import axios from "axios";

const Repos = ({ username }) => {
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`https://api.github.com/users/${username}/repos`)
      .then((res) => setRepos(res.data))
      .catch(() => setError("Could not fetch repositories"));
  }, [username]);

  if (error) return <p className="text-danger text-center mt-4">{error}</p>;

  return (
    <div className="mt-5">
      <h4 className="text-center mb-4 text-primary">Repositories</h4>
      <div className="row">
        {repos.map((repo) => (
          <div className="col-md-4 mb-3" key={repo.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">{repo.name}</h5>
                <p className="card-text">
                  {repo.description || "No description"}
                </p>
                <p>stars: {repo.stargazers_count} | forks: {repo.forks_count}</p>
                <a
                  href={repo.html_url}
                  className="btn btn-outline-primary btn-sm"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Repo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Repos;
