import React, { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  return (
    <div className="container">

      <h1>My Portfolio</h1>

      <h2>About Me</h2>

      <p>
        I am a Full Stack Development student passionate about web development.
      </p>

      <h2>Skills</h2>

      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React.js</li>
        <li>Node.js</li>
      </ul>

      <h2>Projects</h2>

      {projects.map((project) => (
        <div className="card" key={project.id}>

          <h3>{project.title}</h3>

          <p>{project.description}</p>

          <a href={project.githubLink}>
            GitHub Link
          </a>

        </div>
      ))}

    </div>
  );
}

export default App;