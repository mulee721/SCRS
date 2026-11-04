/**
 * useAvatar — lightweight client-side avatar store.
 *
 * Stores a base64 data-URL for each user (keyed by email) in localStorage.
 * No backend, no extra dependencies — just file input + FileReader.
 *
 * Usage:
 *   const { avatarUrl, pickAvatar, clearAvatar } = useAvatar(email);
 */

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "scrs-avatars"; // { [email]: dataURL }

function loadAll(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function saveAll(map: Record<string, string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

export function useAvatar(email: string | undefined) {
  const key = (email ?? "").toLowerCase();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(() =>
    key ? loadAll()[key] ?? null : null,
  );

  /* Sync across tabs / multiple hook instances */
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setAvatarUrl(key ? loadAll()[key] ?? null : null);
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [key]);

  /**
   * Open a native file picker and persist the chosen image.
   * Accepts JPEG, PNG, WebP and GIF, max 4 MB.
   */
  const pickAvatar = useCallback(() => {
    if (!key) return;
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/jpeg,image/png,image/webp,image/gif";
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      if (file.size > 4 * 1024 * 1024) {
        alert("Image must be smaller than 4 MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        const map = loadAll();
        map[key] = dataUrl;
        saveAll(map);
        setAvatarUrl(dataUrl);
      };
      reader.readAsDataURL(file);
    };
    input.click();
  }, [key]);

  /** Remove the stored avatar for this user. */
  const clearAvatar = useCallback(() => {
    if (!key) return;
    const map = loadAll();
    delete map[key];
    saveAll(map);
    setAvatarUrl(null);
  }, [key]);

  return { avatarUrl, pickAvatar, clearAvatar };
}
