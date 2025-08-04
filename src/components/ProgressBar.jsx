import React from "react";

function ProgressBar({ progress }) {
  return (
    <div className="progress-bar" aria-label={`Progress: ${progress}%`}>
      <div
        className="progress-bar-fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default ProgressBar;
