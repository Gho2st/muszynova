"use client";
import { useEffect, useState } from "react";

// Każda informacja znika sama po dacie `until`
const NOTICES = [
  {
    text: "24–25 grudnia 2026 park i restauracja nieczynne.",
    until: "2026-12-26T00:00:00",
  },
  {
    text: "31 grudnia 2026 (Sylwester) park i restauracja czynne do godz. 18:00.",
    until: "2027-01-01T00:00:00",
  },
];

// Po świętach życzenia znikają, zostaje samo podziękowanie
const WISHES_UNTIL = "2026-12-27T00:00:00";

const SEEN_KEY = "notice-seen:";

export default function Modal() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const now = new Date();
    const active = NOTICES.filter(({ until }) => now < new Date(until));
    if (active.length === 0) return;

    // Pokazujemy raz na wizytę: zmiana języka przeładowuje layout,
    // ale okienko nie wyskakuje drugi raz.
    const key = SEEN_KEY + active.map(({ until }) => until).join("|");
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {}
    setNotices(active);
  }, []);

  const handleClose = () => {
    setNotices([]);
  };

  if (notices.length === 0) return null;

  const closingText =
    new Date() < new Date(WISHES_UNTIL)
      ? "Dziękujemy za wyrozumiałość i życzymy Państwu spokojnych, radosnych Świąt Bożego Narodzenia. Do zobaczenia!"
      : "Dziękujemy za wyrozumiałość. Do zobaczenia!";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="restaurant-modal-title"
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors text-2xl leading-none"
          aria-label="Zamknij"
        >
          ×
        </button>

        <div className="text-center">
          <div className="text-5xl mb-4">🎄</div>
          <h2
            id="restaurant-modal-title"
            className="text-2xl font-semibold text-gray-900 mb-3"
          >
            Informacja
          </h2>
          {notices.map(({ text }) => (
            <p key={text} className="text-gray-600 mb-2 leading-relaxed">
              {text}
            </p>
          ))}
          <p className="text-gray-600 mb-6 leading-relaxed">
            {closingText}
          </p>

          <button
            onClick={handleClose}
            className="w-full cursor-pointer bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-lg transition-colors"
          >
            Rozumiem
          </button>
        </div>
      </div>
    </div>
  );
}
