import React from 'react';
import './Skills.css';

function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React', 'HTML/CSS', 'JavaScript', 'Responsive Design', 'UI/UX']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Python', 'Express', 'MongoDB', 'SQL']
    },
    {
      category: 'Tools & Others',
      skills: ['Git', 'Docker', 'VS Code', 'Figma', 'AWS']
    }
  ];

  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div className="skill-card" key={index}>
            <h3>{category.category}</h3>
            <ul>
              {category.skills.map((skill, idx) => (
                <li key={idx}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;