import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <section id="home" className="header">
      <div className="header-content">
        <h1>Hi, I'm <span>MATHI PRAKASH</span></h1>
        <h2>FULLSTACK Developer</h2>
        <p>I build amazing web experiences with React.js</p>
        <a href="#contact" className="btn">Get In Touch</a>
      </div>
      <div className="header-img">
        <img src="img.jpg" alt="Profile" />
      </div>
    </section>
  );
};

export default Header;