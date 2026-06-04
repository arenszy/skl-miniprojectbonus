import React from "react";
import "./ProgressBar.css";

export default function ProgressBar({ completed, total, showLabel = true, size = "md" }) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const getColor = () => {
    if (percentage >= 80) return "excellent";
    if (percentage >= 50) return "good";
    if (percentage >= 25) return "fair";
    return "start";
  };

  return (
    <div className={`progress-wrapper progress-wrapper--${size}`}>
      {showLabel && (
        <div className="progress-header">
          <span className="progress-label">Progress Hafalan</span>
          <span className="progress-percent">{percentage}%</span>
        </div>
      )}
      <div className="progress-track">
        <div
          className={`progress-fill progress-fill--${getColor()}`}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {percentage > 10 && size !== "sm" && (
            <span className="progress-fill-text">{completed}/{total} Surah</span>
          )}
        </div>
      </div>
      {showLabel && (
        <div className="progress-milestones">
          {[25, 50, 75, 100].map((m) => (
            <div
              key={m}
              className={`milestone ${percentage >= m ? "milestone--reached" : ""}`}
              style={{ left: `${m}%` }}
              title={`${m}%`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
