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
          I build responsive, user-friendly and modern web applications using
          React.js, JavaScript, HTML and CSS.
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
  <img src="/profile.png" alt="Vivek - Frontend Developer" />
</div>

          <p className="visual-label">DEVELOPER PROFILE</p>

          <h3>Building for the Web.</h3>

          <p className="visual-text">
            Turning ideas into responsive digital experiences.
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
