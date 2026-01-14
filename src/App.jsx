import React, { useState } from 'react';

export default function App() {
  const [city, setCity] = useState('');
  const [info, setInfo] = useState(null);

  const search = () => {
    if (!city.trim()) return;
    // Placeholder behavior: no external API called yet
    setInfo({ city: city.trim(), temp: '—', condition: 'Nincs adat (placeholder)' });
  };

  return (
    <div className="app">
      <header>
        <h1>WEATHER</h1>
      </header>
      <main>
        <div className="search">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Írj be egy várost..."
          />
          <button onClick={search}>Keresés</button>
        </div>
        {info && (
          <div className="result">
            <h2>{info.city}</h2>
            <p>Hőmérséklet: {info.temp}</p>
            <p>Állapot: {info.condition}</p>
          </div>
        )}
      </main>
    </div>
  );
}
