import React from 'react';
import './Footer.css';

interface FooterProps {
  language: string;
  onLanguageChange: (lang: string) => void;
}

const Footer: React.FC<FooterProps> = ({ language, onLanguageChange }) => {
  const currentYear = new Date().getFullYear();
  
  // Traductions du footer
  const translations = {
    fr: {
      protection: "Protégez vos actifs Solana contre les menaces",
      about: "À propos",
      aboutContent: "SolRevoke est un outil de sécurité open-source pour l'écosystème Solana",
      resources: "Ressources",
      docs: "Documentation",
      github: "GitHub",
      security: "Sécurité",
      social: "Réseaux sociaux",
      language: "Langue",
      rights: "Tous droits réservés",
      powered: "Propulsé par Anchor Framework",
      privacy: "Politique de confidentialité",
      terms: "Conditions d'utilisation",
      contact: "Contact"
    },
    en: {
      protection: "Protect your Solana assets against threats",
      about: "About",
      aboutContent: "SolRevoke is an open-source security tool for the Solana ecosystem",
      resources: "Resources",
      docs: "Documentation",
      github: "GitHub",
      security: "Security",
      social: "Social Media",
      language: "Language",
      rights: "All rights reserved",
      powered: "Powered by Anchor Framework",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      contact: "Contact"
    }
  };
  
  const t = language === 'fr' ? translations.fr : translations.en;
  
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>{t.about}</h3>
          <p>{t.aboutContent}</p>
          <div className="footer-logo">
            <span className="logo-icon">🛡️</span> SolRevoke
          </div>
          <p className="footer-tagline">{t.protection}</p>
        </div>
        
        <div className="footer-section">
          <h3>{t.resources}</h3>
          <ul>
            <li><a href="#">{t.docs}</a></li>
            <li><a href="https://github.com/SkuDeuR/Revoke-web-app" target="_blank" rel="noopener noreferrer">{t.github}</a></li>
            <li><a href="#">{t.security}</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>{t.social}</h3>
          <div className="social-icons">
            <a href="#" className="social-icon" title="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="#" className="social-icon" title="Discord">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 9a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v5a5 5 0 0 0 5 5h1l1-2h2l1 2h1a5 5 0 0 0 5-5V9z"></path><path d="M9 12h.01M15 12h.01"></path></svg>
            </a>
            <a href="#" className="social-icon" title="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>{t.language}</h3>
          <div className="language-selector">
            <button 
              className={`language-btn ${language === 'fr' ? 'active' : ''}`} 
              onClick={() => onLanguageChange('fr')}
            >
              🇫🇷 Français
            </button>
            <button 
              className={`language-btn ${language === 'en' ? 'active' : ''}`} 
              onClick={() => onLanguageChange('en')}
            >
              🇬🇧 English
            </button>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-legal">
          <span>© {currentYear} SolRevoke. {t.rights}.</span>
          <span>{t.powered}</span>
        </div>
        <div className="footer-links">
          <a href="#">{t.privacy}</a>
          <a href="#">{t.terms}</a>
          <a href="#">{t.contact}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;