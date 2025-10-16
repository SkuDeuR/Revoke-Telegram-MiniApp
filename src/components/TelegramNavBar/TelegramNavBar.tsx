import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useTelegram } from '../../hooks/useTelegram';
import './TelegramNavBar.css';

interface TelegramNavBarProps {
  language: string;
  onLanguageChange: (lang: string) => void;
  solBalance: number | null;
}

function TelegramNavBar({ language, onLanguageChange, solBalance }: TelegramNavBarProps) {
  const { connected, publicKey } = useWallet();
  const { user, isInTelegram } = useTelegram();

  return (
    <nav className="telegram-navbar">
      <div className="navbar-content">
        {/* Info utilisateur Telegram */}
        {isInTelegram && user && (
          <div className="telegram-user">
            <span>👋 {user.first_name}</span>
          </div>
        )}

        {/* Wallet connecté */}
        {connected && publicKey && (
          <div className="wallet-info">
            <span className="wallet-address">
              {publicKey.toString().slice(0, 4)}...{publicKey.toString().slice(-4)}
            </span>
            {solBalance !== null && (
              <span className="wallet-balance">
                {solBalance.toFixed(2)} SOL
              </span>
            )}
          </div>
        )}

        {/* Bouton de connexion wallet */}
        <div className="wallet-button">
          <WalletMultiButton />
        </div>

        {/* Sélecteur de langue */}
        <div className="language-selector">
          <button
            onClick={() => onLanguageChange(language === 'fr' ? 'en' : 'fr')}
            className="language-btn"
          >
            {language === 'fr' ? '🇫🇷 FR' : '🇬🇧 EN'}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default TelegramNavBar;
