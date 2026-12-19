import "./Hero.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
function Hero() {
    const heroRef = useRef(null);

useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.from(".hero-content", {
      opacity: 0,
      y: 60,
      duration: 1.2,
      ease: "power3.out",
    });
  }, heroRef);

  return () => ctx.revert();
}, []);
  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-content">
        <p className="hero-greeting">HELLO, I'M</p>

        <h1>
          Vivek <span>SM</span>
        </h1>

        <h2>Frontend Developer</h2>

        <p className="hero-description">
         With 3+ years of professional frontend development experience, I build responsive, high-performance web applications using React.js and modern JavaScript, combining reusable components, clean code and seamless user experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-button">
  View Work
</a>
       <a href="#contact" className="hero-button secondary">
  Contact Me
</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <div className="visual-circle">
  <img src="/resume.jpeg" alt="Vivek - Frontend Developer" />
</div>

          <p className="visual-label">DEVELOPER PROFILE</p>

          <h3>Crafting Beyond the Interface.</h3>

          <p className="visual-text">
            Building intuitive, high-performance experiences with React.js and modern JavaScript.
          </p>

          <div className="tech-stack">
            <span>HTML</span>
            <span>CSS</span>
            <span>JS</span>
            <span>React</span>
          </div>
        </div>

        <div className="floating-tag tag-one">
          {"<"} Code {"/>"}
        </div>
        <div className="floating-tag tag-two">Creative UI</div>
      </div>
    </section>
  );
}

export default Hero;
