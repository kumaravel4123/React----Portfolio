import Navbar from "./Navbar";

export default function Projects() {
  const projects = [
    { title: "Project 1", desc: "Description of project" },
    { title: "Project 2", desc: "Description of project" },
  ];

  return (
    <>
    <Navbar/>
    <section className="projects">
      <h2>Projects</h2>
      {projects.map((p, i) => (
        <div key={i} className="project-card">
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
        </div>
      ))}
    </section>
    </>
    
  );
}