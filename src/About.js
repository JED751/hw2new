import {Component} from 'react';
import './About.css';
import myPhoto from "./assets/me.jpg";

class About extends Component {
  render() {
    return (
      <div className="about-section">
        <h2 className="about-title">About Me</h2> 
        <div className="about-underline" />

        <div className="about-content">
          <div className="about-photo">
            <img src={myPhoto} alt="Mitchell Lipnitsky" className="about-img" /> {/* my picture */}
          </div>

          <div className="about-body">
            <p>
              Hi! I am a hard working developer who loves solving real problems with code. I enjoy critical
              thinking and always learning.
            </p>
            <p>
              With a background in computer science and a natural curiousity, I purposefully chose this field to 
              never stop learning!
            </p>

            <h3 className="skills-heading">Skills &amp; Technologies</h3>
            <ul className="skills-list">
              <li className="skill-pill">React</li>
              <li className="skill-pill">JavaScript</li>
              <li className="skill-pill">C++</li>
              <li className="skill-pill">HTML5</li>
              <li className="skill-pill">Node.js</li>
              <li className="skill-pill">Git</li>
              <li className="skill-pill">Github</li>
              <li className="skill-pill">Python</li>
              <li className="skill-pill">Java</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }
}

export default About;