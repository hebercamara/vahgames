import { Capacitor } from '@capacitor/core';

// O "modo app" liga a interface pensada para celular: dentro do APK, no app instalado (PWA)
// ou ao abrir o site com ?app=1 (útil para testar no navegador).
export const isNative = () => Capacitor.isNativePlatform();

export function isAppMode() {
  try {
    if (isNative()) return true;
    if (new URLSearchParams(window.location.search).get('app') === '1') sessionStorage.setItem('vah:app', '1');
    if (sessionStorage.getItem('vah:app') === '1') return true;
    return window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches;
  } catch {
    return false;
  }
}

// Quando o app é aberto dentro da moldura de um jogo (link "voltar" do jogo), ele avisa e some
export const isEmbedded = () => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
};
