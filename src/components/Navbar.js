// src/components/Navbar.js
import React from "react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
        <div className="brand">✨ Mumbai - City of Dreams</div>
        <nav className="nav-links">
          <a href="#places">Places</a>
          <a href="#culture">Culture</a>
          <a href="#places">Explore</a>
        </nav>
      </div>
    </header>
  );
}