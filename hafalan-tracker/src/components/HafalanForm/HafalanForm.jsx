import React, { useState } from "react";
import { SURAHS } from "../../data/hafalanData";
import "./HafalanForm.css";

export default function HafalanForm({ onAdd, existingIds }) {
  const [selectedSurah, setSelectedSurah] = useState("");
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");

  const filteredSurahs = SURAHS.filter(
    (s) =>
      !existingIds.includes(s.id) &&
      (s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.arabic.includes(search) ||
        String(s.id).includes(search))
  );

  const selectedSurahData = SURAHS.find((s) => s.id === Number(selectedSurah));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedSurah) {
      setError("Pilih surah terlebih dahulu");
      return;
    }
    const surah = SURAHS.find((s) => s.id === Number(selectedSurah));
    if (!surah) return;

    onAdd({
      id: Date.now().toString(),
      surahId: surah.id,
      surahName: surah.name,
      arabic: surah.arabic,
      juz: surah.juz,
      ayat: surah.ayat,
      completed: false,
      dateAdded: new Date().toISOString(),
      dateCompleted: null,
      notes: notes.trim(),
      dailyChecked: false,
    });

    setSelectedSurah("");
    setNotes("");
    setSearch("");
    setError("");
    setIsOpen(false);
  };

  return (
    <div className="hafalan-form-wrapper">
      {!isOpen ? (
        <button className="btn-add-trigger" onClick={() => setIsOpen(true)}>
          <span className="btn-add-icon">＋</span>
          <span>Tambah Target Hafalan</span>
        </button>
      ) : (
        <div className="hafalan-form-card">
          <div className="form-header">
            <h3 className="form-title">📝 Tambah Target Hafalan</h3>
            <button
              className="form-close"
              onClick={() => { setIsOpen(false); setError(""); }}
              aria-label="Tutup form"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="hafalan-form">
            <div className="form-group">
              <label className="form-label">Cari & Pilih Surah</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ketik nama surah atau nomor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <div className="surah-dropdown">
                  {filteredSurahs.length === 0 ? (
                    <div className="surah-dropdown-empty">
                      Tidak ada surah yang tersedia
                    </div>
                  ) : (
                    filteredSurahs.slice(0, 8).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        className={`surah-option ${Number(selectedSurah) === s.id ? "surah-option--selected" : ""}`}
                        onClick={() => {
                          setSelectedSurah(String(s.id));
                          setSearch(s.name);
                          setError("");
                        }}
                      >
                        <span className="surah-option-num">{s.id}</span>
                        <span className="surah-option-name">{s.name}</span>
                        <span className="surah-option-arabic">{s.arabic}</span>
                        <span className="surah-option-meta">Juz {s.juz} · {s.ayat} ayat</span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {selectedSurahData && (
              <div className="selected-surah-preview">
                <div className="preview-number">{selectedSurahData.id}</div>
                <div className="preview-info">
                  <span className="preview-name">{selectedSurahData.name}</span>
                  <span className="preview-arabic">{selectedSurahData.arabic}</span>
                </div>
                <div className="preview-meta">
                  <span>Juz {selectedSurahData.juz}</span>
                  <span>{selectedSurahData.ayat} ayat</span>
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Catatan (opsional)</label>
              <textarea
                className="form-input form-textarea"
                placeholder="Tambahkan catatan hafalan..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
              />
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setIsOpen(false); setError(""); }}
              >
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                ＋ Tambah Hafalan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
