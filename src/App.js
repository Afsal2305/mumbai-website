// src/App.js
import React from "react";
import "./index.css";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Places from "./components/Places";
import Culture from "./components/Culture";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Places />
        <Culture />
      </main>
      <Footer />
    </div>
  );
}

export default App;
