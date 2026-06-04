import React, { useState, useMemo } from "react";
import HafalanCard from "../HafalanCard/HafalanCard";
import "./HafalanList.css";

const FILTER_OPTIONS = [
  { value: "all", label: "Semua" },
  { value: "completed", label: "✅ Selesai" },
  { value: "inprogress", label: "⏳ Proses" },
  { value: "daily", label: "📅 Hari Ini" },
];

const JUZ_OPTIONS = Array.from({ length: 30 }, (_, i) => ({
  value: String(i + 1),
  label: `Juz ${i + 1}`,
}));

export default function HafalanList({ hafalanList, onComplete, onDelete, onDailyCheck, onUpdateNotes }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [juzFilter, setJuzFilter] = useState("all");
  const [sortBy, setSortBy] = useState("dateAdded");

  const filtered = useMemo(() => {
    let list = [...hafalanList];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (h) =>
          h.surahName.toLowerCase().includes(q) ||
          h.arabic.includes(q) ||
          String(h.surahId).includes(q)
      );
    }

    // Status filter
    if (filter === "completed") list = list.filter((h) => h.completed);
    if (filter === "inprogress") list = list.filter((h) => !h.completed);
    if (filter === "daily") list = list.filter((h) => h.dailyChecked);

    // Juz filter
    if (juzFilter !== "all") list = list.filter((h) => h.juz === Number(juzFilter));

    // Sort
    list.sort((a, b) => {
      if (sortBy === "dateAdded") return new Date(b.dateAdded) - new Date(a.dateAdded);
      if (sortBy === "surahId") return a.surahId - b.surahId;
      if (sortBy === "juz") return a.juz - b.juz;
      if (sortBy === "completed") return b.completed - a.completed;
      return 0;
    });

    return list;
  }, [hafalanList, search, filter, juzFilter, sortBy]);

  return (
    <div className="hafalan-list-wrapper">
      {/* Toolbar */}
      <div className="list-toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Cari surah..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        <div className="toolbar-filters">
          <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter status"
          >
            {FILTER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={juzFilter}
            onChange={(e) => setJuzFilter(e.target.value)}
            aria-label="Filter juz"
          >
            <option value="all">Semua Juz</option>
            {JUZ_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Urutkan"
          >
            <option value="dateAdded">Terbaru</option>
            <option value="surahId">No. Surah</option>
            <option value="juz">Juz</option>
            <option value="completed">Status</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="list-meta">
        <span className="list-count">
          {filtered.length} dari {hafalanList.length} hafalan
        </span>
        {(search || filter !== "all" || juzFilter !== "all") && (
          <button
            className="btn-clear-filters"
            onClick={() => { setSearch(""); setFilter("all"); setJuzFilter("all"); }}
          >
            Hapus Filter
          </button>
        )}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="list-empty">
          <div className="list-empty-icon">📚</div>
          <p className="list-empty-title">
            {hafalanList.length === 0
              ? "Belum ada hafalan ditambahkan"
              : "Tidak ada hafalan yang cocok"}
          </p>
          <p className="list-empty-sub">
            {hafalanList.length === 0
              ? "Klik tombol di atas untuk mulai menambahkan target hafalan"
              : "Coba ubah filter atau kata kunci pencarian"}
          </p>
        </div>
      ) : (
        <div className="hafalan-grid">
          {filtered.map((h) => (
            <HafalanCard
              key={h.id}
              hafalan={h}
              onComplete={onComplete}
              onDelete={onDelete}
              onDailyCheck={onDailyCheck}
              onUpdateNotes={onUpdateNotes}
            />
          ))}
        </div>
      )}
    </div>
  );
}
