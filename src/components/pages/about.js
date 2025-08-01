import React from "react";
import "../style.css";
function about() {
  return (
    <section className="about" id="about">
      <div className="main">
        <img src="/images/about-img.jpg" alt="no-img" className="img-bounce" />
        <div className="about-text">
          <h2>About Me</h2>
          <h5>Web Developer | Computer Science Postgraduate 2025</h5>
          <p>
            I'm a self-motivated and enthusiastic web developer with a passion
            for front-end development. I’ve built multiple projects using HTML,
            CSS, JavaScript, and React. Currently seeking an opportunity to
            contribute to real-world projects and grow as a full-stack
            developer.
          </p>
          <a href="/AdarshkrishnanP.pdf" download>
            <button>📄Download Resume</button>
          </a>
        </div>
      </div>
    </section>
  );
}

export default about;
