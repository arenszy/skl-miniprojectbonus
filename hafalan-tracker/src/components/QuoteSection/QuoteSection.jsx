import React, { useState, useEffect } from "react";
import { MOTIVATIONAL_QUOTES } from "../../data/hafalanData";
import "./QuoteSection.css";

export default function QuoteSection() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const changeQuote = (newIndex) => {
    setFade(false);
    setTimeout(() => {
      setIndex(newIndex);
      setFade(true);
    }, 300);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      changeQuote((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const quote = MOTIVATIONAL_QUOTES[index];

  return (
    <div className="quote-section">
      <div className="quote-ornament quote-ornament--left">❝</div>
      <div className={`quote-content ${fade ? "quote-content--visible" : "quote-content--hidden"}`}>
        <p className="quote-arabic">{quote.arabic}</p>
        <p className="quote-translation">"{quote.translation}"</p>
        <p className="quote-source">— {quote.source}</p>
      </div>
      <div className="quote-ornament quote-ornament--right">❞</div>

      <div className="quote-dots">
        {MOTIVATIONAL_QUOTES.map((_, i) => (
          <button
            key={i}
            className={`quote-dot ${i === index ? "quote-dot--active" : ""}`}
            onClick={() => changeQuote(i)}
            aria-label={`Quote ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
