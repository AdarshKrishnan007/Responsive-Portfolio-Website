import React from "react";
import "../style.css";
import TextType from "../../assets/text animations/TextType";
import AnimatedContent from "../../assets/animatecontent/AnimatedContent";
function home() {
  return (
    <div className="hero" id="home">
      <div className="content">
        <h4 style={{ paddingBottom: "1px" }}>Hello, I'm </h4>
        <h1>AdarshKrishnan P</h1>
        <h3 className="TextAnimation">
          <TextType
            text={[
              "Front-End Developer",
              "Back-End Developer",
              "Full Stack Developer",
            ]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
          />
        </h3>
        <h4>
          I specialize in building responsive websites with clean code and
          modern UI. I'm eager to contribute and learn in real-world projects.
        </h4>

        <a href="#about">
          <button type="button"> About Me</button>
        </a>
      </div>

      <div className="bgImg">
        <AnimatedContent
          distance={3}
          direction="horizontal"
          reverse={false}
          duration={1.2}
          initialOpacity={0.2}
          animateOpacity
          scale={1.1}
          threshold={0.2}
          delay={0.3}
        >
          <img src="/images/bgimg3.png" alt="no-img" />
        </AnimatedContent>
      </div>
    </div>
  );
}

export default home;
