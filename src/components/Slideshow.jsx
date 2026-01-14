import React, { useState, useEffect } from 'react';
import slide1 from '../slideshow/Debrecen.jpg';
import slide2 from '../slideshow/gyor.jpg';
import slide3 from '../slideshow/parlament.jpg';

const slides = [slide1, slide2, slide3];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="slideshow">
      <button className="prev" onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}>
        ‹
      </button>
      <div className="slide">
        <img src={slides[index]} alt={`Slide ${index + 1}`} />
      </div>
      <button className="next" onClick={() => setIndex((i) => (i + 1) % slides.length)}>
        ›
      </button>
      <div className="dots">
        {slides.map((_, i) => (
          <button key={i} className={`dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}
