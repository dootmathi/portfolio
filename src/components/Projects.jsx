import React from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Student Management System',
    description: 'This project is beneficial to student attendance, mark updates,and student Name lists stored in the database and view updatesand delete',
    technologies: ['React', 'Node.js', 'MongoDB'],
   
  },
  {
    id: 2,
    title: 'QR-Code Creation',
    description: 'I created a QR code generation project in React JS, utilizing the useState hookand JavaScript events. I have implemented an input field whereusers can automatically generate a QR code for the providedlink.',
    technologies: ['React', 'Material UI'],
    
  }
 
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-container">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            {/* <div className="project-img">
              <img src={project.image} alt={project.title} />
            </div> */}
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>
              {/* <a href={project.link} className="btn">View Project</a> */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;