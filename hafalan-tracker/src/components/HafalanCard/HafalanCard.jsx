import React, { useState } from "react";
import ProgressBar from "../ProgressBar/ProgressBar";
import "./HafalanCard.css";

export default function HafalanCard({ hafalan, onComplete, onDelete, onDailyCheck, onUpdateNotes }) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(hafalan.notes || "");

  const dateAdded = new Date(hafalan.dateAdded).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const dateCompleted = hafalan.dateCompleted
    ? new Date(hafalan.dateCompleted).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const handleSaveNotes = () => {
    onUpdateNotes(hafalan.id, notesValue);
    setEditingNotes(false);
  };

  return (
    <div className={`hafalan-card ${hafalan.completed ? "hafalan-card--completed" : ""} ${hafalan.dailyChecked ? "hafalan-card--checked" : ""}`}>
      {/* Juz badge */}
      <div className="card-juz-badge">Juz {hafalan.juz}</div>

      <div className="card-main">
        {/* Left: surah info */}
        <div className="card-surah-info">
          <div className="card-surah-number">{hafalan.surahId}</div>
          <div className="card-surah-details">
            <h3 className="card-surah-name">{hafalan.surahName}</h3>
            <p className="card-surah-arabic">{hafalan.arabic}</p>
            <p className="card-surah-meta">{hafalan.ayat} ayat</p>
          </div>
        </div>

        {/* Right: status & actions */}
        <div className="card-actions">
          {/* Daily check */}
          <button
            className={`btn-daily-check ${hafalan.dailyChecked ? "btn-daily-check--done" : ""}`}
            onClick={() => onDailyCheck(hafalan.id)}
            title={hafalan.dailyChecked ? "Sudah muraja'ah hari ini" : "Tandai muraja'ah hari ini"}
          >
            {hafalan.dailyChecked ? "✓ Muraja'ah" : "○ Muraja'ah"}
          </button>

          {/* Complete toggle */}
          {!hafalan.completed ? (
            <button
              className="btn-complete"
              onClick={() => onComplete(hafalan.id)}
              title="Tandai selesai dihafal"
            >
              🎯 Selesai Hafal
            </button>
          ) : (
            <div className="card-completed-badge">
              <span>✅ Hafal</span>
              {dateCompleted && <span className="completed-date">{dateCompleted}</span>}
            </div>
          )}

          {/* Delete */}
          {!showConfirmDelete ? (
            <button
              className="btn-delete"
              onClick={() => setShowConfirmDelete(true)}
              title="Hapus hafalan"
              aria-label="Hapus hafalan"
            >
              🗑
            </button>
          ) : (
            <div className="confirm-delete">
              <span>Hapus?</span>
              <button className="btn-confirm-yes" onClick={() => onDelete(hafalan.id)}>Ya</button>
              <button className="btn-confirm-no" onClick={() => setShowConfirmDelete(false)}>Tidak</button>
            </div>
          )}
        </div>
      </div>

      {/* Notes section */}
      <div className="card-notes">
        {editingNotes ? (
          <div className="notes-edit">
            <textarea
              className="notes-input"
              value={notesValue}
              onChange={(e) => setNotesValue(e.target.value)}
              placeholder="Tambahkan catatan..."
              rows={2}
              autoFocus
            />
            <div className="notes-edit-actions">
              <button className="btn-notes-save" onClick={handleSaveNotes}>Simpan</button>
              <button className="btn-notes-cancel" onClick={() => { setEditingNotes(false); setNotesValue(hafalan.notes || ""); }}>Batal</button>
            </div>
          </div>
        ) : (
          <button className="notes-display" onClick={() => setEditingNotes(true)}>
            {hafalan.notes ? (
              <span className="notes-text">📝 {hafalan.notes}</span>
            ) : (
              <span className="notes-placeholder">+ Tambah catatan</span>
            )}
          </button>
        )}
      </div>

      {/* Footer */}
      <div className="card-footer">
        <span className="card-date">Ditambah: {dateAdded}</span>
        {hafalan.completed && (
          <span className="card-status-tag card-status-tag--done">✓ Selesai</span>
        )}
        {!hafalan.completed && (
          <span className="card-status-tag card-status-tag--progress">⏳ Dalam Hafalan</span>
        )}
      </div>
    </div>
  );
}
