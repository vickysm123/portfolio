
import { Mail, BriefcaseBusiness, GitFork, Send } from "lucide-react";

import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <p className="section-label">GET IN TOUCH</p>

        <h2>
          Let's Work <span>Together</span>
        </h2>

        <p className="contact-description">
          I'm open to frontend development opportunities
          and exciting projects. Feel free to reach out!
        </p>

        <div className="contact-content">

          <div className="contact-info">

            <h3>Let's connect</h3>

            <p>
              Have an opportunity or project in mind?
              I'd love to hear from you.
            </p>

            <a href="mailto:vickysm1998@gmail.com">
              <Mail size={20} />
              vickysm1998@gmail.com
            </a>

            <a
              href="https://www.linkedin.com/in/your-profile/"
              target="_blank"
              rel="noreferrer"
            >
              <BriefcaseBusiness size={20}/>
              LinkedIn Profile
            </a>

            <a
              href="https://github.com/vickysm123"
              target="_blank"
              rel="noreferrer"
            >
              <GitFork size={20} />
              GitHub Profile
            </a>

          </div>

          <form
            className="contact-form"
            action="mailto:vickysm1998@gmail.com"
            method="post"
            encType="text/plain"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>

            <button type="submit">
              Send Message
              <Send size={18} />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
