// src/components/Footer.js
import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <small>© {new Date().getFullYear()} Welcome to Mumbai • Made with ❤️</small>
        <div>
          <a href="https://en.wikipedia.org/wiki/Mumbai" target="_blank" rel="noreferrer">About</a>
          <span style={{marginLeft:12, marginRight:12}}>•</span>
          <a href="#places">Places</a>
        </div>
      </div>
    </footer>
  );
}
