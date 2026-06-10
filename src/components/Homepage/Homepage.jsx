import React from 'react';
import './Homepage.css';
import { HOMEPAGE_CONTENT } from './Homepage.js';

function Homepage({ onOpenContact }) {
  const { logo, navigation, hero } = HOMEPAGE_CONTENT;

  return (
    <div className="homepage">
      <header>
        <div className="logo">
          {logo.text}<span>{logo.dot}</span>
        </div>
        
        {/* Simplified Navigation Bar */}
        <nav>
          {navigation.map((item, idx) => (
            item.isModalTrigger ? (
              <button key={idx} onClick={onOpenContact} className="open-modal-btn">
                {item.label}
              </button>
            ) : (
              <a key={idx} href={item.href}>
                {item.label}
              </a>
            )
          ))}
        </nav>
      </header>

      <main className="main-content">
        <div className="welcome-msg">{hero.welcome}</div>
        <h1 className="company-name">{hero.title}</h1>
        <p>{hero.description}</p>
        <button className="open-modal-btn" onClick={onOpenContact}>
          {hero.ctaText} &rarr;
        </button>
      </main>

    </div>
  );
}

export default Homepage;
