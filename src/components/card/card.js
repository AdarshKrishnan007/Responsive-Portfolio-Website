import React from "react";
import "../style.css";
import { Link } from "react-router-dom";
function Card({ image, title, id }) {
  return (
    <div className="box">
      <div className="card">
        <img src={image} alt="no-image" />

        <h5>{title}</h5>
        <div className="pra">
          <p>
            <Link to={`/projects/${id}`}>
              <button className="button">Read More</button>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Card;
