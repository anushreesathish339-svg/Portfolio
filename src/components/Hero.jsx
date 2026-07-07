import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-tag">Hello, I am Anushree Gowda</span>

          <h2>MCA Student / Web Developer / Practical Learner</h2>

          <p className="hero-description">
            I am an MCA student who enjoys creating clean, useful websites and
            applications. My focus is on clear design, reliable code, and
            learning steadily through real projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="hero-social">
            <a
              href="https://github.com/anushreesathish339-svg"
              target="_blank"
              rel="noreferrer"
              aria-label="Open GitHub profile"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/anushree-gowda-796052282"
              target="_blank"
              rel="noreferrer"
              aria-label="Open LinkedIn profile"
            >
              <FaLinkedin size={22} />
            </a>

            <a href="mailto:anushreesathish339@gmail.com" aria-label="Email Anushree">
              <Mail size={22} />
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-card">
            <div className="profile-circle">AG</div>

            <span className="status">Open to internships and project work</span>

            <h3>Student Developer</h3>

            <p>
              I like turning class concepts and project ideas into simple,
              usable web experiences.
            </p>

            <div className="hero-stats">
              <div>
                <h4>3+</h4>
                <span>Projects</span>
              </div>

              <div>
                <h4>10+</h4>
                <span>Tools</span>
              </div>

              <div>
                <h4>100+</h4>
                <span>Hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
