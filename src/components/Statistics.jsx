import { statistics } from "../data/statistics";

export default function Statistics() {
  return (
    <section id="statistics">
      <div className="container">

        <h2 className="section-title">
          My Journey in Numbers
        </h2>

        <p className="section-subtitle">
          A quick look at the practice and consistency behind my learning.
        </p>

        <div className="stats-grid">

          {statistics.map((item, index) => (
            <div
              className="glass stat-card"
              key={index}
            >
              <h2>{item.number}</h2>

              <p>{item.title}</p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
