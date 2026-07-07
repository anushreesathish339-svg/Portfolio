import { BookOpen, GraduationCap, Laptop } from "lucide-react";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <p className="section-subtitle">
          I am still learning, and I care about building work that feels clear,
          useful, and honest. I enjoy understanding how a problem works first,
          then shaping it into a simple web solution.
        </p>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon">
              <Laptop size={30} />
            </div>

            <h3>How I Work</h3>

            <p>
              I usually start with small experiments, improve them step by
              step, and keep the interface easy to follow. My current work is
              centered around React, JavaScript, databases, and backend basics.
            </p>

            <p>
              I like projects where I can connect design decisions with real
              functionality, especially student-friendly tools and practical
              dashboards.
            </p>
          </div>

          <div className="about-card">
            <div className="about-info">
              <div className="info-item">
                <GraduationCap />
                <div>
                  <h4>Education</h4>
                  <p>MCA, currently pursuing</p>
                </div>
              </div>

              <div className="info-item">
                <BookOpen />
                <div>
                  <h4>Current Focus</h4>
                  <p>React, JavaScript, Node.js, MongoDB, and project practice</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
