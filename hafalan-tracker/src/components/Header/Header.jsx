import React from "react";
import "./Header.css";

export default function Header({ darkMode, onToggleDark, streak }) {
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-logo">
            <span className="logo-icon">📖</span>
          </div>
          <div className="header-title-group">
            <h1 className="header-title">Hafalan Tracker</h1>
            <p className="header-subtitle">Bismillahirrahmanirrahim</p>
          </div>
        </div>

        <div className="header-right">
          <div className="header-date">{today}</div>

          {streak > 0 && (
            <div className="streak-badge" title={`${streak} hari berturut-turut`}>
              <span className="streak-fire">🔥</span>
              <span className="streak-count">{streak}</span>
            </div>
          )}

          <button
            className="dark-toggle"
            onClick={onToggleDark}
            aria-label="Toggle dark mode"
            title={darkMode ? "Mode Terang" : "Mode Gelap"}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}
