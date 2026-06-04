import React from "react";
import "./WeeklyChart.css";

export default function WeeklyChart({ hafalanList }) {
  // Build last 7 days data
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });

  const dayLabels = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  const data = days.map((day) => {
    const dayStr = day.toDateString();
    const count = hafalanList.filter((h) => {
      if (!h.dateCompleted) return false;
      return new Date(h.dateCompleted).toDateString() === dayStr;
    }).length;
    return {
      label: dayLabels[day.getDay()],
      date: day.getDate(),
      count,
      isToday: day.toDateString() === new Date().toDateString(),
    };
  });

  const maxCount = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="weekly-chart">
      <div className="chart-header">
        <h3 className="chart-title">📊 Progress Mingguan</h3>
        <span className="chart-sub">Hafalan selesai per hari</span>
      </div>
      <div className="chart-bars">
        {data.map((d, i) => (
          <div key={i} className={`chart-bar-col ${d.isToday ? "chart-bar-col--today" : ""}`}>
            <div className="chart-bar-value">{d.count > 0 ? d.count : ""}</div>
            <div className="chart-bar-track">
              <div
                className="chart-bar-fill"
                style={{ height: `${(d.count / maxCount) * 100}%` }}
              />
            </div>
            <div className="chart-bar-label">{d.label}</div>
            <div className="chart-bar-date">{d.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
