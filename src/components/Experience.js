import React from 'react';
import './Experience.css';

function Experience() {
  return (
    <section className="experience" id="experience">
      <h2>Learning & Project Experience</h2>

      <div className="experience-timeline">

        {/* 1 */}
        <div className="experience-item">
          <div className="exp-date">2025</div>

          <div className="exp-content">
            <h3>Frontend Development Practice</h3>
            <p className="exp-company">Personal Projects</p>
            <p className="exp-description">
              Built interactive web applications using HTML, CSS, and JavaScript.
              Developed a Snake Game with real-time movement, collision detection,
              and scoring system. Focused on improving UI and JavaScript logic skills.
            </p>
          </div>
        </div>

        {/* 2 */}
        <div className="experience-item">
          <div className="exp-date">2025</div>

          <div className="exp-content">
            <h3>Data Analytics Practice</h3>
            <p className="exp-company">Self Learning (Excel, Power BI)</p>
            <p className="exp-description">
              Analyzed shopping dataset of 3,900+ records.
              Created dashboards using Excel and Power BI to visualize sales trends,
              customer behavior, and payment preferences.
              Extracted insights to improve decision-making.
            </p>
          </div>
        </div>

        {/* 3 */}
        <div className="experience-item">
          <div className="exp-date">2025</div>

          <div className="exp-content">
            <h3>Hackathon Participation</h3>
            <p className="exp-company">Kokathon</p>
            <p className="exp-description">
              Participated in a team hackathon and worked on a Mental Health Check-in app concept.
              Contributed to UI/UX design and dashboard structure planning.
              Gained experience in teamwork and rapid prototyping.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;