import { useEffect } from 'react';
import { isMobile } from '../capacitor';
import { setupStatusBar, setupKeyboard } from '../mobile/utils';

export const MobileInit = () => {
  useEffect(() => {
    if (isMobile()) {
      setupStatusBar();
      setupKeyboard();
    }
  }, []);

  return null;
};