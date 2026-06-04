import React from "react";
import "./StatsCard.css";

export default function StatsCard({ icon, label, value, sub, color, animate }) {
  return (
    <div className={`stats-card stats-card--${color} ${animate ? "stats-card--animate" : ""}`}>
      <div className="stats-card-icon">{icon}</div>
      <div className="stats-card-body">
        <div className="stats-card-value">{value}</div>
        <div className="stats-card-label">{label}</div>
        {sub && <div className="stats-card-sub">{sub}</div>}
      </div>
    </div>
  );
}
