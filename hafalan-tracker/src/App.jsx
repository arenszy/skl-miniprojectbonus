import React, { useMemo, useEffect } from "react";
import Header from "./components/Header/Header";
import StatsCard from "./components/StatsCard/StatsCard";
import ProgressBar from "./components/ProgressBar/ProgressBar";
import HafalanForm from "./components/HafalanForm/HafalanForm";
import HafalanList from "./components/HafalanList/HafalanList";
import QuoteSection from "./components/QuoteSection/QuoteSection";
import Achievements from "./components/Achievements/Achievements";
import WeeklyChart from "./components/WeeklyChart/WeeklyChart";
import Toast from "./components/Toast/Toast";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useToast } from "./hooks/useToast";
import { INITIAL_HAFALAN } from "./data/hafalanData";
import "./App.css";

const TOTAL_SURAHS = 114;

export default function App() {
  const [hafalanList, setHafalanList] = useLocalStorage("hafalan-list", INITIAL_HAFALAN);
  const [darkMode, setDarkMode] = useLocalStorage("dark-mode", false);
  const [streak, setStreak] = useLocalStorage("streak", 0);
  const [lastActiveDate, setLastActiveDate] = useLocalStorage("last-active", null);
  const { toasts, addToast, removeToast } = useToast();

  // Apply dark mode to document
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Streak logic: reset daily checks and update streak
  useEffect(() => {
    const today = new Date().toDateString();
    if (lastActiveDate !== today) {
      // New day — reset daily checks
      setHafalanList((prev) =>
        prev.map((h) => ({ ...h, dailyChecked: false }))
      );
      // Update streak
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastActiveDate === yesterday.toDateString()) {
        setStreak((s) => s + 1);
      } else if (lastActiveDate !== null) {
        setStreak(0);
      }
      setLastActiveDate(today);
    }
  }, []);

  // Stats
  const stats = useMemo(() => {
    const completed = hafalanList.filter((h) => h.completed).length;
    const inProgress = hafalanList.filter((h) => !h.completed).length;
    const dailyChecked = hafalanList.filter((h) => h.dailyChecked).length;
    const juzCovered = new Set(hafalanList.filter((h) => h.completed).map((h) => h.juz)).size;
    return { completed, inProgress, dailyChecked, juzCovered, total: hafalanList.length };
  }, [hafalanList]);

  const existingIds = useMemo(() => hafalanList.map((h) => h.surahId), [hafalanList]);

  // Handlers
  const handleAdd = (newHafalan) => {
    setHafalanList((prev) => [newHafalan, ...prev]);
    addToast(`✨ "${newHafalan.surahName}" ditambahkan ke daftar hafalan!`, "success");
  };

  const handleComplete = (id) => {
    setHafalanList((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, completed: true, dateCompleted: new Date().toISOString() }
          : h
      )
    );
    const hafalan = hafalanList.find((h) => h.id === id);
    if (hafalan) {
      addToast(`🎉 Alhamdulillah! "${hafalan.surahName}" selesai dihafal!`, "success", 4000);
    }
  };

  const handleDelete = (id) => {
    const hafalan = hafalanList.find((h) => h.id === id);
    setHafalanList((prev) => prev.filter((h) => h.id !== id));
    if (hafalan) {
      addToast(`🗑 "${hafalan.surahName}" dihapus dari daftar`, "info");
    }
  };

  const handleDailyCheck = (id) => {
    setHafalanList((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, dailyChecked: !h.dailyChecked } : h
      )
    );
    const hafalan = hafalanList.find((h) => h.id === id);
    if (hafalan && !hafalan.dailyChecked) {
      addToast(`📅 Muraja'ah "${hafalan.surahName}" tercatat!`, "success");
    }
  };

  const handleUpdateNotes = (id, notes) => {
    setHafalanList((prev) =>
      prev.map((h) => (h.id === id ? { ...h, notes } : h))
    );
  };

  return (
    <div className="app">
      <Header
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        streak={streak}
      />

      <main className="app-main">
        <div className="container">

          {/* Quote */}
          <section className="section">
            <QuoteSection />
          </section>

          {/* Stats Grid */}
          <section className="section">
            <div className="stats-grid">
              <StatsCard
                icon="📖"
                label="Total Hafalan"
                value={stats.total}
                sub={`dari ${TOTAL_SURAHS} surah`}
                color="green"
              />
              <StatsCard
                icon="✅"
                label="Selesai Dihafal"
                value={stats.completed}
                sub={stats.completed > 0 ? "Alhamdulillah!" : "Ayo mulai!"}
                color="blue"
              />
              <StatsCard
                icon="⏳"
                label="Sedang Dihafal"
                value={stats.inProgress}
                sub="dalam proses"
                color="amber"
              />
              <StatsCard
                icon="📅"
                label="Muraja'ah Hari Ini"
                value={stats.dailyChecked}
                sub={`dari ${stats.total} hafalan`}
                color="purple"
              />
              <StatsCard
                icon="📚"
                label="Juz Dikuasai"
                value={stats.juzCovered}
                sub="dari 30 juz"
                color="rose"
              />
              <StatsCard
                icon="🔥"
                label="Streak"
                value={streak}
                sub="hari berturut-turut"
                color="amber"
              />
            </div>
          </section>

          {/* Progress Bar */}
          <section className="section">
            <div className="progress-card">
              <ProgressBar completed={stats.completed} total={TOTAL_SURAHS} />
            </div>
          </section>

          {/* Main content: form + list on left, sidebar on right */}
          <div className="content-layout">
            <div className="content-main">
              {/* Add Form */}
              <HafalanForm onAdd={handleAdd} existingIds={existingIds} />

              {/* List */}
              <HafalanList
                hafalanList={hafalanList}
                onComplete={handleComplete}
                onDelete={handleDelete}
                onDailyCheck={handleDailyCheck}
                onUpdateNotes={handleUpdateNotes}
              />
            </div>

            <aside className="content-sidebar">
              <WeeklyChart hafalanList={hafalanList} />
              <Achievements completedCount={stats.completed} streak={streak} />
            </aside>
          </div>

        </div>
      </main>

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
