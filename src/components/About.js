import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about" id="about">
      <h2>About Me</h2>

      <div className="about-content">

        {/* TEXT SECTION */}
        <div className="about-text">
          <p>
            I'm Vinay Singh, a B.Tech Computer Science student (2024–2028)
            with a strong interest in frontend development, JavaScript, and data analytics.
          </p>

          <p>
            I enjoy building interactive web applications using HTML, CSS, and JavaScript.
            I have worked on projects like a Snake Game and a data analytics dashboard
            analyzing customer shopping behavior.
          </p>

          <p>
            I am continuously improving my problem-solving skills in DSA (C++) and exploring
            tools like Power BI, SQL, and Excel for data analysis.
          </p>
        </div>

        {/* STATS SECTION (REALISTIC) */}
        <div className="about-stats">

          <div className="stat">
            <h3>2+</h3>
            <p>Projects Built</p>
          </div>

          <div className="stat">
            <h3>3+</h3>
            <p>Technologies</p>
          </div>

          <div className="stat">
            <h3>2024–28</h3>
            <p>B.Tech Journey</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;