import { useCallback, useEffect, useState } from 'react';

// Favoritos e jogos recentes ficam só neste aparelho (localStorage).
const read = (key) => {
  try {
    const v = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* sem armazenamento: segue sem salvar */
  }
};

const FAV = 'vah:app:favoritos';
const REC = 'vah:app:recentes';
const listeners = new Set();
const emit = () => listeners.forEach((fn) => fn());

function useStored(key) {
  const [value, setValue] = useState(() => read(key));
  useEffect(() => {
    const fn = () => setValue(read(key));
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, [key]);
  return value;
}

export function useFavorites() {
  const favs = useStored(FAV);
  const toggle = useCallback((id) => {
    const cur = read(FAV);
    write(FAV, cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
    emit();
  }, []);
  return { favs, toggle, has: (id) => favs.includes(id) };
}

export const useRecents = () => useStored(REC);

export function pushRecent(id) {
  write(REC, [id, ...read(REC).filter((x) => x !== id)].slice(0, 8));
  emit();
}
