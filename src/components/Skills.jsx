import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills">

      <div className="container">

        <h2 className="section-title">
          Skills
        </h2>

        <p className="section-subtitle">
          Technologies and tools I use while building frontend, backend,
          and database-driven projects.
        </p>

        <div className="skills-grid">

          {skills.map((skill) => (

            <div
              className="glass skill-box"
              key={skill.name}
            >
              <div className="skill-icon">
                {skill.icon}
              </div>

              <h3>{skill.name}</h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
