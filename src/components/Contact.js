import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
    alert('Message sent successfully!');
  };

  return (
    <section className="contact" id="contact">
      <h2>Get In Touch</h2>

      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-info">
          <h3>Let’s Work Together</h3>
          <p>
            I’m open to internships, frontend opportunities, and freelance projects.
          </p>

          <div className="contact-details">

            <div className="detail">
              <span className="icon">📧</span>
              <div>
                <p className="label">Email</p>
                <p>
                  <a href="mailto:vinay22102004@gmail.com">
                    vinay22102004@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="detail">
              <span className="icon">🔗</span>
              <div>
                <p className="label">LinkedIn</p>
                <p>
                  <a
                    href="https://www.linkedin.com/in/vinay-singh-182062351/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/vinay-singh
                  </a>
                </p>
              </div>
            </div>

            <div className="detail">
              <span className="icon">💻</span>
              <div>
                <p className="label">GitHub</p>
                <p>
                  <a
                    href="https://github.com/Garry-129"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/Garry-129
                  </a>
                </p>
              </div>
            </div>

            <div className="detail">
              <span className="icon">📱</span>
              <div>
                <p className="label">Phone</p>
                <p>
                  <a href="tel:+919138592984">
                    +91 9138592984
                  </a>
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" className="submit-btn">
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;