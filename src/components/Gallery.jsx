import React from 'react';
import { portfolioItems } from '../data/portfolio';
import './Gallery.css';

const Gallery = () => {
    return (
        <section id="work" className="gallery-section">
            <div className="section-header">
                <h2>Selected Works</h2>
                <div className="section-line"></div>
            </div>

            <div className="gallery-grid">
                {portfolioItems.map((item) => (
                    <div key={item.id} className={`gallery-item item-${item.size}`}>
                        <div className="item-content">
                            {/* Fallback pattern for the box */}
                            <div className="item-visual pattern-grid">
                                <span className="item-type-badge">{item.type}</span>
                            </div>

                            <div className="item-overlay">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
