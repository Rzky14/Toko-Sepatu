import { useEffect, useState } from 'react';

// State yang otomatis tersimpan di localStorage.
// Kalau data lama rusak atau localStorage diblokir, pakai nilai awal saja.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* abaikan */
    }
  }, [key, value]);

  return [value, setValue];
}
