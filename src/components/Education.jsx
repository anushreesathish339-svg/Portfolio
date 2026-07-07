import { BookOpen, GraduationCap } from "lucide-react";

const educationDetails = [
  {
    icon: GraduationCap,
    label: "Undergraduate",
    title: "Bachelor of Computer Science",
    college: "Alva's Degree College",
    period: "2022 - 2025",
  },
  {
    icon: BookOpen,
    label: "Postgraduate",
    title: "Master of Computer Applications",
    college: "BMS Institute of Technology & Management",
    period: "Currently pursuing",
  },
];

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">
          My academic journey is helping me connect technical concepts with
          practical software projects.
        </p>

        <div className="education-grid">
          {educationDetails.map(({ icon: Icon, label, title, college, period }) => (
            <article className="education-card" key={label}>
              <div className="education-icon">
                <Icon size={28} />
              </div>
              <span>{label}</span>
              <h3>{title}</h3>
              <p className="education-college">{college}</p>
              <p className="education-period">{period}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
