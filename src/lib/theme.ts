export const THEME_STORAGE_KEY = "skyco.theme";

export const THEME_MODES = ["system", "light", "dark"] as const;

export type ThemeMode = (typeof THEME_MODES)[number];

export type ThemeDom = {
  /** `null` removes `data-theme` so the operating-system query can apply. */
  attribute: "light" | "dark" | null;
  darkClass: boolean;
};

type ThemeStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

export function parseThemeMode(value: string | null | undefined): ThemeMode {
  return value === "light" || value === "dark" || value === "system" ? value : "system";
}

/** Light forces light. Dark forces dark. System follows the operating system and still sets `.dark` when that system is dark. */
export function themeDom(mode: ThemeMode, systemDark: boolean): ThemeDom {
  if (mode === "light") return { attribute: "light", darkClass: false };
  if (mode === "dark") return { attribute: "dark", darkClass: true };
  return { attribute: null, darkClass: systemDark };
}

export function readStoredTheme(storage: Pick<ThemeStorage, "getItem"> | null): ThemeMode {
  try {
    return parseThemeMode(storage?.getItem(THEME_STORAGE_KEY));
  } catch {
    return "system";
  }
}

/** Returns false when storage is missing or blocked. The caller can still apply the choice for this visit. */
export function writeStoredTheme(
  storage: Pick<ThemeStorage, "setItem"> | null,
  mode: ThemeMode,
): boolean {
  try {
    if (!storage) return false;
    storage.setItem(THEME_STORAGE_KEY, mode);
    return true;
  } catch {
    return false;
  }
}

export function applyTheme(mode: ThemeMode, systemDark: boolean): void {
  const next = themeDom(mode, systemDark);
  const root = document.documentElement;
  if (next.attribute) root.setAttribute("data-theme", next.attribute);
  else root.removeAttribute("data-theme");
  root.classList.toggle("dark", next.darkClass);
}

/**
 * Blocking head script. It must run before the stylesheet paints.
 * Kept dependency-free so a blocked module cannot delay it.
 */
export const themeBootScript = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var s=localStorage.getItem(k);var m=s==="light"||s==="dark"?s:"system";var dark=m==="dark"||(m==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;if(m==="system")r.removeAttribute("data-theme");else r.setAttribute("data-theme",m);r.classList.toggle("dark",dark);}catch(e){}})();`;
