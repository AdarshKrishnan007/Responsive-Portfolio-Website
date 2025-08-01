import React from "react";
import "../style.css";
function footer() {
  return (
    <footer id="contact">
      <p class="name">Adarshkrishnan P</p>

      <p class="tagline">Web Developer | React Enthusiast | Open to Work</p>

      <div class="social">
        <a href="mailto:adarshkrishnanpalayil@gmail.com" title="Email">
          <i class="fas fa-envelope"></i>
        </a>

        <a href="https://www.linkedin.com/in/adarshkrishnanp" title="LinkedIn">
          <i class="fab fa-linkedin-in"></i>
        </a>

        <a href="https://github.com/AdarshKrishnan007" title="GitHub">
          <i class="fab fa-github"></i>
        </a>
      </div>

      <p class="resume">
        <a href="/AdarshkrishnanP.pdf" download>
          📄 Download Resume
        </a>
      </p>

      <p class="end">© 2025 Adarshkrishnan P. All rights reserved.</p>
    </footer>
  );
}

export default footer;
