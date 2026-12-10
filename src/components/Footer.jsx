
import { GitFork, Mail } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h2>Vivek <span>SM.</span></h2>

        <p>
          Building responsive and user-friendly web experiences.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-socials">
          <a href="https://github.com/vickysm123" target="_blank" rel="noreferrer">
            <GitFork size={20} />
          </a>
          <a href="mailto:vickysm1998@gmail.com">
            <Mail size={20} />
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vivek SM. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
