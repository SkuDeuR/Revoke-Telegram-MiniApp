import React from 'react';
import './RevokePopup.css';

interface PDAAccount {
  publicKey: string;
  privateKey: string;
  mnemonic: string;
}

interface CopyStatus {
  publicKey: boolean;
  privateKey: boolean;
  mnemonic: boolean;
}

interface RevokePopupProps {
  language: string;
  showRevokePopup: boolean;
  isRevoking: boolean;
  revocationComplete: boolean;
  solBalance: number | null;
  pdaAccount: PDAAccount | null;
  transactionSignature: string | null;
  copyStatus: CopyStatus;
  closePopup: () => void;
  initiateRevocation: () => void;
  closeAccountDisplay: () => void;
  copyToClipboard: (text: string, field: 'publicKey' | 'privateKey' | 'mnemonic') => void;
}

const RevokePopup: React.FC<RevokePopupProps> = ({
  language,
  showRevokePopup,
  isRevoking,
  revocationComplete,
  solBalance,
  transactionSignature,
  closePopup,
  initiateRevocation,
}) => {
  if (!showRevokePopup) return null;
  
  const translations = {
    fr: {
      revokeTitle: "Révocation de Programme Solana",
      introText: "Vous êtes sur le point de révoquer définitivement un programme Solana malveillant. Prenez un moment pour comprendre cette action importante.",
      
      whatIsRevocation: "Qu'est-ce que la révocation ?",
      revocationExplain: "La révocation est une action de sécurité qui bloque définitivement l'accès d'un programme à votre portefeuille.",
      
      characteristicsTitle: "Caractéristiques de cette action :",
      irreversible: "Irréversible",
      irreversibleDesc: "Une fois révoqué, le programme ne pourra plus jamais accéder à votre portefeuille",
      definitive: "Définitive",
      definitiveDesc: "Cette action est permanente et ne peut pas être annulée",
      radical: "Radicale",
      radicalDesc: "Toute interaction future avec ce programme sera impossible",
      
      accomplishmentsTitle: "Ce que la révocation accomplit :",
      blockExecution: "Bloque toutes les nouvelles exécutions du programme malveillant",
      preserveHistory: "Conserve l'historique de vos transactions passées",
      protectWallet: "Protège votre portefeuille contre de futures attaques",
      
      importantWarning: "⚠️ Information Importante sur les Actifs",
      protectionNotice: "La révocation protège uniquement :",
      solanaProtected: "Les SOL (monnaie native de Solana) - Entièrement sécurisés",
      
      riskNotice: "Les actifs suivants peuvent être perdus :",
      usdcRisk: "USDC - Stablecoins en dollars",
      usdtRisk: "USDT - Tether tokens",
      splTokensRisk: "SPL Tokens - Tous les autres tokens basés sur Solana",
      
      recommendation: "💡 Recommandation",
      recommendationText: "Avant de continuer, nous vous recommandons fortement de convertir vos USDC, USDT et SPL tokens en SOL. Cela garantira la protection totale de vos actifs.",
      
      confirmationMessage: "En cliquant sur 'Confirmer la Révocation', vous acceptez que des fonds (USDC, USDT, SPL tokens) peuvent être perdus définitivement.",
      
      amountToSecure: "Solde SOL actuel :",
      confirmRevocation: "Confirmer la Révocation",
      revocationInProgress: "Révocation en cours...",
      revocationComplete: "Révocation Réussie !",
      cancel: "Annuler",
      
      processingStatus: "Traitement de la révocation en cours...",
      pleaseWait: "Veuillez patienter, cette opération peut prendre quelques instants.",
      
      successTitle: "Révocation Terminée avec Succès",
      successMessage: "Le programme malveillant a été révoqué avec succès. Votre portefeuille est maintenant protégé contre toute interaction future avec ce contrat.",
      walletSecured: "Votre wallet est maintenant sécurisé",
      transactionConfirmed: "Transaction confirmée sur la blockchain",
      viewOnExplorer: "Voir la transaction sur Solana Explorer",
      close: "Fermer",
      
      copy: "Copier",
      copied: "✓ Copié!"
    },
    en: {
      revokeTitle: "Solana Program Revocation",
      introText: "You are about to permanently revoke a malicious Solana program. Take a moment to understand this important action.",
      
      whatIsRevocation: "What is Revocation?",
      revocationExplain: "Revocation is a security action that permanently blocks a program's access to your wallet.",
      
      characteristicsTitle: "Characteristics of this action:",
      irreversible: "Irreversible",
      irreversibleDesc: "Once revoked, the program can never access your wallet again",
      definitive: "Definitive",
      definitiveDesc: "This action is permanent and cannot be undone",
      radical: "Radical",
      radicalDesc: "Any future interaction with this program will be impossible",
      
      accomplishmentsTitle: "What revocation accomplishes:",
      blockExecution: "Blocks all new executions of the malicious program",
      preserveHistory: "Preserves your past transaction history",
      protectWallet: "Protects your wallet against future attacks",
      
      importantWarning: "⚠️ Important Asset Information",
      protectionNotice: "Revocation only protects:",
      solanaProtected: "SOL (Solana native currency) - Fully secured",
      
      riskNotice: "The following assets may be lost:",
      usdcRisk: "USDC - Dollar stablecoins",
      usdtRisk: "USDT - Tether tokens",
      splTokensRisk: "SPL Tokens - All other Solana-based tokens",
      
      recommendation: "💡 Recommendation",
      recommendationText: "Before proceeding, we strongly recommend converting your USDC, USDT, and SPL tokens to SOL. This will ensure complete protection of your assets.",
      
      confirmationMessage: "By clicking 'Confirm Revocation', you acknowledge that funds (USDC, USDT, SPL tokens) may be permanently lost.",
      
      amountToSecure: "Current SOL balance:",
      confirmRevocation: "Confirm Revocation",
      revocationInProgress: "Revocation in progress...",
      revocationComplete: "Revocation Successful!",
      cancel: "Cancel",
      
      processingStatus: "Processing revocation...",
      pleaseWait: "Please wait, this operation may take a few moments.",
      
      successTitle: "Revocation Completed Successfully",
      successMessage: "The malicious program has been successfully revoked. Your wallet is now protected against any future interaction with this contract.",
      walletSecured: "Your wallet is now secured",
      transactionConfirmed: "Transaction confirmed on the blockchain",
      viewOnExplorer: "View transaction on Solana Explorer",
      close: "Close",
      
      copy: "Copy",
      copied: "✓ Copied!"
    }
  };
  
  const t = language === 'fr' ? translations.fr : translations.en;
  
  return (
    <div className="popup-overlay" onClick={closePopup}>
      <div className="popup-container" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <h3>🛡️ {t.revokeTitle}</h3>
          <button className="close-button" onClick={closePopup} title={t.cancel}>×</button>
        </div>

        <div className="popup-content">
          {!revocationComplete && !isRevoking && (
            <>
              <div className="intro-message">
                <p>{t.introText}</p>
              </div>

              <div className="info-section">
                <h4>🔍 {t.whatIsRevocation}</h4>
                <p>{t.revocationExplain}</p>
              </div>

              <div className="characteristics-section">
                <h4>{t.characteristicsTitle}</h4>
                <div className="characteristic-grid">
                  <div className="characteristic-item">
                    <div className="characteristic-icon">🔒</div>
                    <div className="characteristic-content">
                      <strong>{t.irreversible}</strong>
                      <p>{t.irreversibleDesc}</p>
                    </div>
                  </div>
                  <div className="characteristic-item">
                    <div className="characteristic-icon">⚡</div>
                    <div className="characteristic-content">
                      <strong>{t.definitive}</strong>
                      <p>{t.definitiveDesc}</p>
                    </div>
                  </div>
                  <div className="characteristic-item">
                    <div className="characteristic-icon">🚫</div>
                    <div className="characteristic-content">
                      <strong>{t.radical}</strong>
                      <p>{t.radicalDesc}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="accomplishments-section">
                <h4>✅ {t.accomplishmentsTitle}</h4>
                <ul className="accomplishments-list">
                  <li>
                    <span className="check-icon">✓</span>
                    {t.blockExecution}
                  </li>
                  <li>
                    <span className="check-icon">✓</span>
                    {t.preserveHistory}
                  </li>
                  <li>
                    <span className="check-icon">✓</span>
                    {t.protectWallet}
                  </li>
                </ul>
              </div>

              <div className="warning-section">
                <h4>{t.importantWarning}</h4>
                
                <div className="protection-box">
                  <p className="protection-title">{t.protectionNotice}</p>
                  <div className="protected-item">
                    <span className="icon-safe">✅</span>
                    <strong>{t.solanaProtected}</strong>
                  </div>
                </div>

                <div className="risk-box">
                  <p className="risk-title">{t.riskNotice}</p>
                  <div className="risk-items">
                    <div className="risk-item">
                      <span className="icon-warning">⚠️</span>
                      {t.usdcRisk}
                    </div>
                    <div className="risk-item">
                      <span className="icon-warning">⚠️</span>
                      {t.usdtRisk}
                    </div>
                    <div className="risk-item">
                      <span className="icon-warning">⚠️</span>
                      {t.splTokensRisk}
                    </div>
                  </div>
                </div>

                <div className="recommendation-box">
                  <h5>{t.recommendation}</h5>
                  <p>{t.recommendationText}</p>
                </div>
              </div>

              {solBalance !== null && (
                <div className="balance-display">
                  <span className="balance-label">{t.amountToSecure}</span>
                  <div className="balance-value">
                    <span className="sol-icon">◎</span>
                    <span className="sol-amount">{solBalance.toFixed(4)}</span>
                    <span className="sol-text">SOL</span>
                  </div>
                </div>
              )}

              <div className="confirmation-notice">
                <p>{t.confirmationMessage}</p>
              </div>

              <div className="action-buttons">
                <button 
                  className="confirm-button"
                  onClick={initiateRevocation}
                >
                  🛡️ {t.confirmRevocation}
                </button>
                <button className="cancel-button" onClick={closePopup}>
                  {t.cancel}
                </button>
              </div>
            </>
          )}

          {isRevoking && (
            <div className="processing-section">
              <div className="processing-spinner"></div>
              <h4>{t.processingStatus}</h4>
              <p>{t.pleaseWait}</p>
            </div>
          )}

          {revocationComplete && (
            <div className="success-section">
                <div className="success-animation">
                  <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                    <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
                    <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                  </svg>
                </div>
            
              <h2 className="success-title">{t.successTitle}</h2>
              <p className="success-message">{t.successMessage}</p>
              
              <div className="success-badges">
                <div className="badge">
                  <div className="badge-icon">🛡️</div>
                  <p>{t.walletSecured}</p>
                </div>
                <div className="badge">
                  <div className="badge-icon">✓</div>
                  <p>{t.transactionConfirmed}</p>
                </div>
              </div>
              
              {transactionSignature && (
                <div className="transaction-section">
                  <a 
                    href={`https://explorer.solana.com/tx/${transactionSignature}?cluster=devnet`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="explorer-link"
                  >
                    🔗 {t.viewOnExplorer}
                  </a>
                </div>
              )}

              <button className="close-success-button" onClick={closePopup}>
                {t.close}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RevokePopup;