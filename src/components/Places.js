// src/components/Places.js
import React from "react";

const places = [
  {
    id: 1,
    name: "Gateway of India",
    img: "https://wallpaperaccess.com/full/4851549.jpg",
    desc: "The iconic arch-monument built during the British era overlooking the Arabian Sea."
  },
  {
    id: 2,
    name: "Marine Drive",
    img: "https://www.visittnt.com/blog/wp-content/uploads/2018/05/Marine-Drive-by-night.jpg",
    desc: "A beautiful seaside promenade known as the Queen's Necklace at night."
  },
  {
    id: 3,
    name: "Juhu Beach",
    img: "https://mumbaitourism.co.in/wp-content/uploads/2024/02/Juhu-Beach-in-Mumbai.webp",
    desc: "Popular beach with street-food stalls and lively evenings."
  },
  {
    id: 4,
    name: "Taj Mahal Palace",
    img: "http://www.travelmango.in/wp-content/uploads/2016/04/taj-mahal-mumbai.png",
    desc: "A landmark luxury hotel opposite the Gateway of India."
  }
];

function PlaceCard({ place }) {
  return (
    <article className="card">
      <div className="imgwrap">
        <img src={place.img} alt={place.name} style={{width:"100%", height:"100%", objectFit:"cover"}} />
      </div>
      <div className="content">
        <h3>{place.name}</h3>
        <p>{place.desc}</p>
      </div>
    </article>
  );
}

export default function Places() {
  return (
    <section id="places" className="section">
      <div className="container">
        <h2>Major Places to Visit</h2>
        <div className="places-grid">
          {places.map(p => <PlaceCard key={p.id} place={p} />)}
        </div>
      </div>
    </section>
  );
}
