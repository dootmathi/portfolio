import React from 'react';
 import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-container">
        <div className="about-img">
          <img src="971.jpg" alt="About" />
        </div>
        <div className="about-content">
          <p>
            I'm a passionate Full Stack developer with expertise in React.js, JavaScript, 
            and modern web technologies. I love creating responsive, user-friendly 
            websites and applications.
          </p>
          <p>
            With a background in design and development, I bring a unique perspective 
            to every project, focusing on both functionality and aesthetics.
          </p>
          <div className="about-info">
            <div>
              <span>Name:</span> MATHI PRAKASH J
            </div>
            <div>
              <span>Email:</span> mathi.ecrrede@gmail.com
            </div>
            <div>
              <span>Experience:</span> 0
            </div>
            <div>
              <span>Location:</span> chennai
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;