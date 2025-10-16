import React from 'react';
import './ScannerSection.css';

interface Threat {
  name: string;
  address: string;
  description: string;
  link: string;
}

interface ScanResult {
  contractsScanned: number;
  maliciousFound: number;
  threats: Threat[];
}

interface ScannerSectionProps {
  language: string;
  isScanning: boolean;
  scanResults: ScanResult | null;
  threatsDetected: boolean;
  connected: boolean;
  performScan: () => void;
  openRevokePopup: () => void;
}

const ScannerSection: React.FC<ScannerSectionProps> = ({
  language,
  isScanning,
  scanResults,
  threatsDetected,
  connected,
  performScan,
  openRevokePopup
}) => {
  const translations = {
    fr: {
      scannerTitle: "Scanner de Vulnérabilités",
      startScan: "Lancer le scan",
      scanInProgress: "Scan en cours...",
      connectWallet: "Connecter le portefeuille pour scanner",
      revokePermissions: "Révoquer les autorisations",
      analyzing: "Analyse des contrats en cours...",
      resultsTitle: "Résultats du Scan",
      contractsScanned: "Contrats analysés",
      threatsDetected: "Menaces détectées",
      maliciousContracts: "Contrats Malveillants Détectés",
      walletAtRisk: "Votre portefeuille est à risque!",
      recommendRevoke: "Nous vous recommandons de révoquer les autorisations pour protéger vos fonds.",
      noContractsFound: "Aucun contrat détecté",
      walletClean: "Votre portefeuille est sûr!",
      noThreatsMessage: "Aucune menace détectée. Votre wallet ne contient pas de contrats malveillants.",
      viewOnSolscan: "Voir sur Solscan"
    },
    en: {
      scannerTitle: "Vulnerability Scanner",
      startScan: "Start Scan",
      scanInProgress: "Scanning...",
      connectWallet: "Connect wallet to scan",
      revokePermissions: "Revoke Permissions",
      analyzing: "Analyzing contracts...",
      resultsTitle: "Scan Results",
      contractsScanned: "Contracts scanned",
      threatsDetected: "Threats detected",
      maliciousContracts: "Malicious Contracts Detected",
      walletAtRisk: "Your wallet is at risk!",
      recommendRevoke: "We recommend revoking permissions to protect your funds.",
      noContractsFound: "No contracts detected",
      walletClean: "Your wallet is safe!",
      noThreatsMessage: "No threats detected. Your wallet does not contain any malicious contracts.",
      viewOnSolscan: "View on Solscan"
    }
  };
  
  const t = language === 'fr' ? translations.fr : translations.en;
  
  
  return (
    <div className="scanner-section">
      <h2>🔍 {t.scannerTitle}</h2>
      <div className="scanner-controls">
        <button 
          className="scan-button"
          onClick={performScan}
          disabled={isScanning}
        >
          {isScanning ? t.scanInProgress : connected ? t.startScan : t.connectWallet}
        </button>
        
        {threatsDetected && scanResults && !isScanning && (
          <button 
            className="revoke-button"
            onClick={openRevokePopup}
          >
            {t.revokePermissions}
          </button>
        )}
      </div>

      {isScanning && (
        <div className="scanning">
          <div className="spinner"></div>
          <p>{t.analyzing}</p>
        </div>
      )}

      {scanResults && (
        <div className="scan-results">
          <h3>📊 {t.resultsTitle}</h3>
          <div className="stats">
            <div className="stat">
              <span className="stat-number">{scanResults.contractsScanned}</span>
              <span className="stat-label">{t.contractsScanned}</span>
            </div>
            <div className="stat">
              <span className="stat-number danger">{scanResults.maliciousFound}</span>
              <span className="stat-label">{t.threatsDetected}</span>
            </div>
          </div>

          {scanResults.contractsScanned === 0 ? (
            // Affichage quand aucun contrat n'est scanné (solde = 0)
            <div className="no-threats">
              <h4>✅ {t.noContractsFound}</h4>
              <p>{t.walletClean}</p>
              <p>{t.noThreatsMessage}</p>
            </div>
          ) : scanResults.maliciousFound > 0 ? (
            // Affichage quand des menaces sont détectées
            <>
              <div className="threats-list">
                <h4>⚠️ {t.maliciousContracts}</h4>
                {scanResults.threats.map((threat, index) => (
                  <div key={index} className="threat-item">
                    <div className="threat-header">
                      <span className="threat-name">{threat.name}</span>
                    </div>
                    <div className="threat-address">
                      {threat.address}
                    </div>
                    <div className="threat-description">
                      {threat.description}
                    </div>
                    <div className="threat-link">
                      <a 
                        href={threat.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="solscan-link"
                      >
                        🔗 {t.viewOnSolscan}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              
              {threatsDetected && (
                <div className="risk-warning">
                  <p>⚠️ <strong>{t.walletAtRisk}</strong> {t.recommendRevoke}</p>
                  <button onClick={openRevokePopup} className="warning-revoke-button">
                    {t.revokePermissions}
                  </button>
                </div>
              )}
            </>
          ) : (
            // Affichage quand aucune menace n'est détectée mais des contrats ont été scannés
            <div className="no-threats">
              <h4>✅ {t.walletClean}</h4>
              <p>{t.noThreatsMessage}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ScannerSection;