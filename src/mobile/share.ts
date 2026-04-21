import { Share } from '@capacitor/share';

export interface ShareOptions {
  title?: string;
  text?: string;
  url?: string;
  dialogTitle?: string;
}

export const shareContent = async (options: ShareOptions) => {
  try {
    await Share.share(options);
    return true;
  } catch (error) {
    console.log('Share failed:', error);
    return false;
  }
};

export const shareImage = async (imageData: string, title: string = 'Drama Diary') => {
  try {
    await Share.share({
      title,
      text: '分享我的影视感悟',
      url: imageData,
    });
    return true;
  } catch (error) {
    console.log('Share image failed:', error);
    return false;
  }
};