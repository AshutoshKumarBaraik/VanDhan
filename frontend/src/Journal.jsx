import React from 'react';
import ragiProduction from './assets/ragiProduction.png';
import jharkhandWoodCraft from './assets/jharkhandWoodCraft.png';

function Journal({ onBack }) {
  const articles = [
    {
      title: "RAGI: THE ANCIENT SUPERFOOD",
      image: ragiProduction,
      desc: "Rich in calcium and gluten-free, our Ragi is harvested using traditional methods that preserve its earthy flavor and nutritional density. A powerhouse of energy for the modern ritual.",
      tag: "Nutrition"
    },
    {
      title: "THE WOODCRAFT OF KHUNTI",
      image: jharkhandWoodCraft,
      desc: "Every hand-carved piece tells a story of the Sal and Teak forests. Our artisans spend days perfecting a single sculpture, ensuring that the soul of the wood remains intact.",
      tag: "Craftsmanship"
    }
  ];

  return (
    <div className="journal-container-ritual">
      <div className="journal-header" style={{textAlign: 'center', padding: '60px 0'}}>
        <h1 className="luxury-title-serif">THE JOURNAL</h1>
        <p className="subtitle-premium">Stories of soil, soul, and sustenance.</p>
      </div>

      <div className="journal-grid">
        {articles.map((art, idx) => (
          <div key={idx} className="journal-card">
            <div className="journal-img-wrapper">
              <img src={art.image} alt={art.title} />
              <span className="journal-tag">{art.tag}</span>
            </div>
            <div className="journal-body">
              <h3>{art.title}</h3>
              <p>{art.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="ritual-footer-action" style={{textAlign: 'center', padding: '60px 0'}}>
        <button className="explore-btn" onClick={onBack}>BACK TO HARVEST</button>
      </div>
    </div>
  );
}

export default Journal;