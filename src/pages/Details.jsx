import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function Details() {
  const { id } = useParams();

  return (
    <div className="details-page">
      <h2>{id}</h2>
      <p>Havazas varhato</p>
      <Link to="/cities">Vissza a varosokhoz</Link>
    </div>
  );
}
