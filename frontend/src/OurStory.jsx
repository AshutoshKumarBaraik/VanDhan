import React from 'react';
import mahuaForest from './assets/mahuaForest.png';
import jharkhandClothMaking from './assets/jharkhandClothMaking.png';

function OurStory({ onBack }) {
  return (
    <div className="story-page-wrapper">
      {/* Hero Section */}
      <section className="story-hero-section">
        <img src={mahuaForest} alt="Jharkhand Forest" className="story-hero-bg" />
        <div className="story-hero-content">
          <h1 className="luxury-title-serif">BORN FROM THE FOREST</h1>
          <div className="gold-accent-line"></div>
          <p className="subtitle-premium">A JOURNEY OF SOUL AND SUSTENANCE</p>
        </div>
      </section>

      {/* Split Content Section */}
      <section className="story-mission-grid">
        <div className="mission-text-container">
          <span className="section-label">OUR MISSION</span>
          <h2 className="serif-heading-large">Empowering the <br/>Spirit of Jharkhand</h2>
          <p className="mission-description">
            Van Dhan isn't just a marketplace; it is a bridge. We work directly with 
            tribal cooperatives in Jharkhand to ensure that every Ragi cookie, 
            every Lac bangle, and every hand-woven cloth reflects the true value 
            of the hands that made them.
          </p>
          <p className="mission-description">
            By eliminating middlemen, we ensure that the forest-dwelling communities 
            receive a fair share of the 'Van Dhan'—the wealth of the forest.
          </p>
        </div>
        
        <div className="mission-image-container">
          <img src={jharkhandClothMaking} alt="Traditional Weaving" className="mission-img-editorial" />
          <div className="image-caption-box">
             <span>ESTD. 2026</span>
             <p>AUTHENTIC TRIBAL CRAFTSMANSHIP</p>
          </div>
        </div>
      </section>

      <div className="story-footer-action">
        <button className="explore-btn-gold" onClick={onBack}>BACK TO COLLECTION</button>
      </div>
    </div>
  );
}

export default OurStory;