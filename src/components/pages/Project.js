import React, { useState, useEffect } from "react";
import "../style.css";
import Card from "../card/card";
import AnimatedContent from "../../assets/animatecontent/AnimatedContent.jsx";

function Project() {
  const [data, setData] = useState([]);
  console.log("What is AnimatedContent?", AnimatedContent);
  useEffect(() => {
    fetch("./data/projectsData.json")
      .then((res) => res.json())
      .then((json) => {
        console.log(json);
        setData(json);
      });
  }, []);
  return (
    <div className="service" id="project">
      <div className="title">
        <h2>Projects</h2>

        <div className="Project-card">
          {data.map((data) => (
            <AnimatedContent
              distance={60}
              direction="vertical"
              reverse={true}
              duration={1.2}
              initialOpacity={0.2}
              animateOpacity
              scale={1.1}
              threshold={0.2}
              delay={0.3}
            >
              <Card
                key={data.id}
                image={data.image}
                title={data.title}
                id={data.id}
              />
            </AnimatedContent>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Project;
