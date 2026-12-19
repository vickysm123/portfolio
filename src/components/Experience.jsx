
import { Briefcase, Calendar } from "lucide-react";
import "./Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <p className="section-label">MY JOURNEY</p>

        <h2>
          Work <span>Experience</span>
        </h2>

        <p className="experience-description">
          My professional journey and experience
          in frontend development.
        </p>

        <div className="experience-card">
          <div className="experience-icon">
            <Briefcase size={24} />
          </div>

          <div className="experience-content">
            <h3>Senior Web Developer</h3>

            <a href="https://www.grank.co.in/"  target="_blank"><h4>G Rank Digital Services Pvt. Ltd.</h4></a>

            <div className="experience-duration">
              <Calendar size={16} />
              <span>October 2025 – July 2026</span>
            </div>

            <ul>
              <li>
                Developed and maintained responsive
                websites for multiple clients.
              </li>
              <li>
                Worked with HTML, CSS, JavaScript,
                Bootstrap and React.js.
              </li>
              <li>
                Built reusable UI components and
                interactive website features.
              </li>
              <li>
                Implemented enquiry forms and
                integrated email functionality.
              </li>
              <li>
                Performed responsive testing and
                website performance checks.
              </li>
            </ul>

            <div className="experience-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React.js</span>
              <span>Bootstrap</span>
              <span>PHP</span>
            </div>
          </div>
        </div>
         <div className="experience-card-one">
          <div className="experience-icon">
            <Briefcase size={24} />
          </div>

          <div className="experience-content">
            <h3>Front-End Developer</h3>

            <a href="#"  target="_blank"><h4>Bmp Infotech</h4></a>

            <div className="experience-duration">
              <Calendar size={16} />
              <span>February 2023 – Septemper 2025</span>
            </div>

            <ul>
              <li>
              Started as a Web Development Intern and progressed to a Frontend Developer role.
              </li>
              <li>
               Developed responsive, user-friendly websites for multiple client projects using HTML5, CSS3, JavaScript and Bootstrap.
              </li>
              <li>
              Contributed to dynamic web application development using PHP and CodeIgniter.
              </li>
              <li>
               Implemented interactive UI components, enquiry forms and custom website functionalities.
              </li>
              <li>
              Performed debugging, bug fixing and cross-browser compatibility testing.
              </li>
              <li>
                Collaborated with team members to deliver high-quality web solutions based on client requirements.
              </li>
            </ul>

            <div className="experience-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Jquery</span>
              <span>Bootstrap</span>
              <span>PHP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
