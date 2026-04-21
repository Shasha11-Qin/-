import { StatusBar, Style } from '@capacitor/status-bar';
import { Keyboard } from '@capacitor/keyboard';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

export const setupStatusBar = async () => {
  try {
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: '#000000' });
  } catch (error) {
    console.log('StatusBar setup failed:', error);
  }
};

export const hideStatusBar = async () => {
  try {
    await StatusBar.hide();
  } catch (error) {
    console.log('StatusBar hide failed:', error);
  }
};

export const showStatusBar = async () => {
  try {
    await StatusBar.show();
  } catch (error) {
    console.log('StatusBar show failed:', error);
  }
};

export const setupKeyboard = () => {
  Keyboard.addListener('keyboardWillShow', (info) => {
    document.body.style.paddingBottom = `${info.keyboardHeight}px`;
  });

  Keyboard.addListener('keyboardWillHide', () => {
    document.body.style.paddingBottom = '0';
  });
};

export const hapticImpact = async (style: ImpactStyle = ImpactStyle.Medium) => {
  try {
    await Haptics.impact({ style });
  } catch (error) {
    console.log('Haptic impact failed:', error);
  }
};

export const hapticNotification = async (type: 'success' | 'warning' | 'error') => {
  try {
    await Haptics.notification({
      type: type === 'success' ? NotificationType.Success :
        type === 'warning' ? NotificationType.Warning :
          NotificationType.Error
    });
  } catch (error) {
    console.log('Haptic notification failed:', error);
  }
};