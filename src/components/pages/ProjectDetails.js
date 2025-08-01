import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

import "../style.css";

const ProjectDetail = () => {
  const [data, setData] = useState([]);
  const { id } = useParams();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch("/data/projectsData.json")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
      })
      .catch((err) => {
        console.error("Failed to load project data:", err);
      });
  }, []);

  if (!data.length) return <p>Loading...</p>;

  const project = data.find((p) => String(p.id) === id);

  if (!project) return <h2>Project Not Found</h2>;
  const handleDemoClick = () => {
    if (project.link) {
      window.open(project.link, "_blank");
    } else if (project.screenshots) {
      setShowModal(true);
    }
  };
  return (
    <div className="project-detail">
      <div className="project-content">
        <img
          src={project.image}
          alt={project.title}
          style={{ width: "300px" }}
        />
      </div>
      <div className="project-description">
        <h2 style={{ width: "80%" }}>{project.title}</h2>
        <p style={{ marginTop: "20px" }}>
          <b>Short-Description:</b> {project.shortDesc}
        </p>
        <p style={{ marginTop: "10px" }}>
          <b>Full-Description:</b> {project.fullDesc}
        </p>
        <div className="Button-ctn">
          <button onClick={handleDemoClick} className="back-button">
            Live Demo
          </button>
          {/* Modal for screenshots */}
          {showModal && (
            <div className="modal-overlay" onClick={() => setShowModal(false)}>
              <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <h3>{project.title} - Screenshots</h3>

                <Carousel
                  showThumbs={true}
                  dynamicHeight={true}
                  infiniteLoop={true}
                  useKeyboardArrows
                  emulateTouch
                >
                  {project.screenshots.map((img, index) => (
                    <div key={index}>
                      <img src={img} alt={`Screenshot ${index + 1}`} />
                    </div>
                  ))}
                </Carousel>

                <button onClick={() => setShowModal(false)}>Close</button>
              </div>
            </div>
          )}
          <Link
            to="/#project"
            className="back-button"
            style={{ backgroundColor: "red" }}
          >
            ← Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
