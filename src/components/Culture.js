// src/components/Culture.js
import React from "react";

export default function Culture() {
  return (
    <section id="culture" className="section culture-section">
      <div className="container">
        <h2 className="culture-main-title">Mumbai's Rich Cultural Tapestry</h2>
        
        {/* Life & Culture */}
        <div className="culture-block reverse">
          <div className="culture-text">
            <h3 className="culture-subtitle">Life & Culture</h3>
            <p>
              Mumbai is a vibrant mosaic of cultures — a magnificent blend of Bollywood glamour, 
              colonial architecture, bustling bazaars, and neighborhoods where local communities 
              keep age-old traditions alive. The city pulses with energy, from the dawn prayers 
              at Haji Ali to the midnight traffic on Marine Drive.
            </p>
            <p>
              Festivals like Ganesh Chaturthi transform the entire city into a grand celebration, 
              with elaborate pandals and processions. Diwali, Eid, Christmas, and Navratri are 
              celebrated with equal fervor, showcasing Mumbai's secular spirit and unity in diversity.
            </p>
          </div>
          <div className="culture-image">
            <img
              src="https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=800&auto=format&fit=crop"
              alt="Mumbai culture and festivals"
            />
            <div className="image-overlay"></div>
          </div>
        </div>

        {/* Food */}
        <div className="culture-block">
          <div className="culture-text">
            <h3 className="culture-subtitle">Culinary Paradise</h3>
            <p>
              Mumbai's street food is legendary — from the iconic vada pav (the city's burger) 
              and spicy pav bhaji to crispy bhel puri, sev puri, and pani puri that explode with 
              flavors. The city's beaches come alive with food stalls serving grilled corn, 
              kebabs, and fresh coconut water.
            </p>
            <p>
              Beyond street food, Mumbai offers everything from authentic Maharashtrian thalis 
              and coastal seafood delicacies like bombil fry and koliwada prawns to Mughlai 
              biryanis and coastal cuisine. Irani cafes serve bun maska with cutting chai, 
              while upscale restaurants offer global cuisines. Don't miss specialties like 
              misal pav, keema pav, and the famous Mumbai sandwich!
            </p>
          </div>
          <div className="culture-image">
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop"
              alt="Mumbai street food"
            />
            <div className="image-overlay"></div>
          </div>
        </div>

        {/* Traditional Dances */}
        <div className="culture-block reverse">
          <div className="culture-text">
            <h3 className="culture-subtitle">Dance Forms</h3>
            <p>
              Mumbai's dance culture is as diverse as its population. <strong>Lavani</strong>, 
              Maharashtra's traditional folk dance, is characterized by powerful rhythm and 
              quick tempo. Performed by women in nine-yard saris, it combines traditional song 
              and dance forms.
            </p>
            <p>
              <strong>Koli dance</strong> celebrates the fishing community's heritage with 
              energetic movements mimicking fishing activities. During Ganesh Chaturthi, 
              <strong>dhol-tasha pathak</strong> groups perform synchronized drum dances. 
              The city also embraces <strong>Garba and Dandiya Raas</strong> during Navratri, 
              transforming grounds into colorful dance arenas where thousands participate nightly.
            </p>
          </div>
          <div className="culture-image">
            <img
              src="https://tripjive.com/wp-content/uploads/2023/12/Chennai-traditional-dance-and-music-performances-beyond-Bharatanatyam.jpg"
              alt="Traditional dance performance"
            />
            <div className="image-overlay"></div>
          </div>
        </div>

        {/* Traditional Dresses */}
        <div className="culture-block">
          <div className="culture-text">
            <h3 className="culture-subtitle">Traditional Attire</h3>
            <p>
              The <strong>Nauvari saree</strong> (nine-yard saree) is Maharashtra's iconic 
              traditional dress for women, worn in a distinctive style that allows freedom 
              of movement. It's commonly seen during festivals and cultural events. The 
              <strong>Paithani saree</strong>, with its gold borders and intricate peacock motifs, 
              is a prized possession passed down through generations.
            </p>
            <p>
              Men traditionally wear the <strong>dhoti-kurta</strong> or <strong>pheta</strong> 
              (traditional turban) during festivals. The Koli community's fisherwomen are 
              recognized by their colorful lugade (traditional saree) and distinctive nose rings. 
              Modern Mumbai seamlessly blends traditional wear with contemporary fashion, 
              especially visible during Ganpati visarjan and other celebrations.
            </p>
          </div>
          <div className="culture-image">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop"
              alt="Traditional Indian attire"
            />
            <div className="image-overlay"></div>
          </div>
        </div>

        {/* Arts & Crafts */}
        <div className="culture-highlight">
          <h3 className="culture-subtitle">Arts, Crafts & Markets</h3>
          <div className="culture-grid">
            <div className="culture-card">
              <div className="card-icon">🎨</div>
              <h4>Warli Art</h4>
              <p>Ancient tribal art form using geometric patterns, depicting daily life and nature in monochrome.</p>
            </div>
            <div className="culture-card">
              <div className="card-icon">🛍️</div>
              <h4>Bazaars</h4>
              <p>Crawford Market, Chor Bazaar, and Colaba Causeway offer everything from antiques to fashion.</p>
            </div>
            <div className="culture-card">
              <div className="card-icon">🎭</div>
              <h4>Theater</h4>
              <p>Prithvi Theatre and NCPA host plays in multiple languages, keeping theatrical traditions alive.</p>
            </div>
            <div className="culture-card">
              <div className="card-icon">🎬</div>
              <h4>Bollywood</h4>
              <p>The heart of Hindi cinema, where dreams are made and stars are born in Film City.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}