import React from "react";

function education() {
  return (
    <section className="education-section" id="education">
      <h2 className="section-title">Education</h2>
      <div className="education-timeline">
        <div className="education-item">
          <h3>M.Sc. Computer Science</h3>
          <p className="education-college">
            <b>Sreekrishnapuram VTB College, Palakkad</b>
          </p>
          <p className="education-duration">2023 – 2025</p>
          <p className="education-grade">CGPA: 3.63 / 5.0 </p>
        </div>
        <div className="education-item">
          <h3>B.Sc. Computer Science</h3>
          <p className="education-college">
            <b>Mar Ivanios College, Trivandrum</b>
          </p>
          <p className="education-duration">2020 – 2023</p>
          <p className="education-grade">CGPA: 8.05 / 10</p>
        </div>
      </div>
    </section>
  );
}

export default education;
