
import { useEffect, useRef, useState } from "react";
import "./About.css";

function About() {
  const aboutRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      className={`about ${isVisible ? "is-visible" : ""}`}
      id="about"
      ref={aboutRef}
    >
      <div className="about-visual">
        <div className="about-card">
          <span className="about-number">03+</span>
          <h3>Years of Experience</h3>
          <p>
            Creating responsive and user-friendly
            web experiences.
          </p>
        </div>

        <div className="about-decoration"></div>
      </div>

      <div className="about-content">
        <p className="section-label">GET TO KNOW ME</p>

        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-intro">
          I'm Vivek SM, a Frontend Developer passionate
          about creating modern, responsive and
          user-friendly web applications.
        </p>

        <p className="about-description">
          I have a background in engineering and
          professional experience working with HTML,
          CSS, JavaScript and modern frontend technologies.
          I've worked on developing responsive websites,
          building reusable UI components and improving
          website performance.

          I also have hands-on exposure to React.js
          and enjoy continuously improving my skills
          by building practical projects.
        </p>

        <div className="about-details">
          <div>
            <span>Name:</span>
            <p>Vivek SM</p>
          </div>

          <div>
            <span>Degree:</span>
            <p>Engineering Graduate</p>
          </div>

          <div>
            <span>Specialization:</span>
            <p>Frontend Development</p>
          </div>

          <div>
            <span>Location:</span>
            <p>Bangalore, India</p>
          </div>
        </div>

        <a
          href="/Vivek_SM_Frontend_Resume.pdf"
          download="Vivek_SM_Frontend_Resume.pdf"
          className="about-button"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default About;
