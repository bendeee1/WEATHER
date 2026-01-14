import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Cities from './pages/Cities';
import Details from './pages/Details';
import Search from './pages/Search';
import SiteNavbar from './components/SiteNavbar';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header>
          <SiteNavbar />
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cities" element={<Cities />} />
            <Route path="/cities/:id" element={<Details />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
