import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" tabIndex="-1" aria-labelledby="contact-title">

      <div className="container">

        <h2 id="contact-title" className="section-title">
          Get In Touch
        </h2>

        <p className="section-subtitle">
          If you want to talk about projects, internships, or just connect,
          feel free to reach out.
        </p>

        <div className="contact-grid">

          {/* Contact Information */}

          <div className="glass contact-info">

            <a className="contact-item" href="mailto:anushreesathish339@gmail.com">
              <Mail size={22} />
              <div>
                <h4>Email</h4>
                <p>anushreesathish339@gmail.com</p>
              </div>
            </a>

            <a
              className="contact-item"
              href="https://github.com/anushreesathish339-svg"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={22} />
              <div>
                <h4>GitHub</h4>
                <p>https://github.com/anushreesathish339-svg</p>
              </div>
            </a>

            <a
              className="contact-item"
              href="https://www.linkedin.com/in/anushree-gowda-796052282"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={22} />
              <div>
                <h4>LinkedIn</h4>
                <p>linkedin.com/in/anushree-gowda-796052282</p>
              </div>
            </a>

            <div className="contact-item">
              <MapPin size={22} />
              <div>
                <h4>Location</h4>
                <p>Karnataka, India</p>
              </div>
            </div>

          </div>

          {/* Contact Form */}

          <form className="glass contact-form">

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button className="btn btn-primary">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}
