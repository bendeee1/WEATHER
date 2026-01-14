import React from 'react';
import { useNavigate } from 'react-router-dom';
import Slideshow from '../components/Slideshow';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <section className="hero">
        <h2>Udvozollek oldalunkon</h2>
        <p>Az oldalunkon belul megtekintheti az adott varosok idojarasi viszonyait</p>
        <button className="primary" onClick={() => navigate('/cities')}>
          Varosok
        </button>
      </section>

      <section className="slideshow-section">
        <h3>Galeria</h3>
        <Slideshow />
      </section>
    </div>
  );
}
