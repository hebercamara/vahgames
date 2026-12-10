import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { App as CapApp } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { isNative } from './env';

const TAB_ROOTS = ['/', '/jogos', '/grupo', '/ranking', '/mais'];

// Ponte com o Android: barra de status, tela de abertura e botão voltar
export default function NativeBridge() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isNative()) return;
    SplashScreen.hide().catch(() => {});
  }, []);

  useEffect(() => {
    if (!isNative()) return undefined;
    const sub = CapApp.addListener('backButton', () => {
      if (pathname === '/') CapApp.exitApp();
      else if (TAB_ROOTS.includes(pathname)) navigate('/', { replace: true });
      else navigate(-1);
    });
    return () => {
      sub.then((h) => h.remove());
    };
  }, [pathname, navigate]);

  return null;
}
