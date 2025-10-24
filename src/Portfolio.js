import {Component} from 'react';
import './Portfolio.css';
import salon_image from "./assets/salon.jpg";
import web_scraping_image from "./assets/web scraping.png";

class Portfolio extends Component {

  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: salon_image,
          title: "Salon Management Tool",
          description: "A full-stack salon platform built with React and Express",
          technologies: ["React", "Node.js", "MySQL", "Flask"],
        },
        {
          project_image: web_scraping_image,
          title: "Acumatica Systems Web Scraper",
          description: "An individual project I completed to help with data integration at Colliers.",
          technologies: ["Javascript", "Bookmarklet", "Github", "README"],
        },
      ]
    };
  }

  render() {

    const {projects} = this.state;

    return (
      <section className="portfolio-section">
        <h2 className="portfolio-title">My Portfolio</h2>
        <div className="portfolio-underline" />

        <div className="project-grid">
          {projects.map((proj, idx) => (
            <article className="project-card" key={idx}>
              <div className="project-media">
                {proj.project_image ? (<img src={proj.project_image} alt={`${proj.title} preview`} />) : (<div className="project-placeholder">Project Image</div>)}
              </div>

              <div className="project-body">
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>

                <ul className="tech-list">
                  {proj.technologies.map((t, i) => (<li className="tech-pill" key={i}>{t}</li>))}
                </ul>

                <div className="project-actions">
                  <a className="btn btn-primary" href="#" target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                  <a className="btn btn-secondary" href="#" target="_blank" rel="noreferrer">
                    View Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }
}

export default Portfolio;

/* original code in case needs to be referenced back to
class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "",
          title: "E-commerce Website",
          description: "A full-stack e-commerce platform built with React and Node.js",
          technologies: ["React", "Node.js", "MongoDB", "CSS3"],
        },
        {
          project_image: "",
          title: "Task Management App",
          description: "A collaborative task management application with real-time updates",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
        },
      ]
    };
  }

  render() {
    return (
      <div className="portfolio-section">
      {
      //Use this section to list your projects dynamically from state using the map function
      }
      </div>
    );
  }
}

export default Portfolio;
*/
