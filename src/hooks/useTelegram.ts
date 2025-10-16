import { useEffect, useState } from 'react';

export function useTelegram() {
  const [tg, setTg] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Vérifier si l'app tourne dans Telegram
    const telegram = (window as any).Telegram?.WebApp;
    
    if (telegram) {
      telegram.ready();
      telegram.expand();
      setTg(telegram);
      setUser(telegram.initDataUnsafe?.user);
      
      console.log('✅ Telegram WebApp initialisé');
      console.log('User:', telegram.initDataUnsafe?.user);
    } else {
      console.log('⚠️ Pas dans Telegram, mode développement');
    }
  }, []);

  const showMainButton = (text: string, onClick: () => void) => {
    if (tg) {
      tg.MainButton.setText(text);
      tg.MainButton.onClick(onClick);
      tg.MainButton.show();
    }
  };

  const hideMainButton = () => {
    if (tg) {
      tg.MainButton.hide();
    }
  };

  const showBackButton = (onClick: () => void) => {
    if (tg) {
      tg.BackButton.onClick(onClick);
      tg.BackButton.show();
    }
  };

  const hideBackButton = () => {
    if (tg) {
      tg.BackButton.hide();
    }
  };

  const close = () => {
    if (tg) {
      tg.close();
    }
  };

  return {
    tg,
    user,
    showMainButton,
    hideMainButton,
    showBackButton,
    hideBackButton,
    close,
    isInTelegram: !!tg,
  };
}
