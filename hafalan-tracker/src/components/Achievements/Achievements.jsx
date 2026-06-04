import React from "react";
import { ACHIEVEMENTS } from "../../data/hafalanData";
import "./Achievements.css";

export default function Achievements({ completedCount, streak }) {
  const isUnlocked = (achievement) => {
    if (achievement.type === "streak") return streak >= achievement.threshold;
    return completedCount >= achievement.threshold;
  };

  const unlockedCount = ACHIEVEMENTS.filter(isUnlocked).length;

  return (
    <div className="achievements-section">
      <div className="achievements-header">
        <h3 className="achievements-title">🏅 Pencapaian</h3>
        <span className="achievements-count">{unlockedCount}/{ACHIEVEMENTS.length}</span>
      </div>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map((achievement) => {
          const unlocked = isUnlocked(achievement);
          return (
            <div
              key={achievement.id}
              className={`achievement-badge ${unlocked ? "achievement-badge--unlocked" : "achievement-badge--locked"}`}
              title={achievement.description}
            >
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-info">
                <span className="achievement-title">{achievement.title}</span>
                <span className="achievement-desc">{achievement.description}</span>
              </div>
              {unlocked && <div className="achievement-check">✓</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
