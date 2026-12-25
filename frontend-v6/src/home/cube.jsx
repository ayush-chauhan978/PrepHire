import React from "react";
import "./cub.scss";

const Animation3D = () => {
  return (
    <div className="animation-container">
      <div className="cube">
        <div className="cube-face cube-front">Resume</div>
        <div className="cube-face cube-back">Quiz</div>
        <div className="cube-face cube-right">Jobs</div>
        <div className="cube-face cube-left">AI</div>
        <div className="cube-face cube-top">PrepHire</div>
        <div className="cube-face cube-bottom">Career</div>
      </div>
    </div>
  );
};

export default Animation3D;