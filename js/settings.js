// Configuration des indicatifs : stockée uniquement sur l'appareil (localStorage).
const KEY = 'radioassist.settings.v1';

export const DEFAULT_SETTINGS = {
  emet: '', dest: 'VECTRA Seine', affectation: '', dispositif: '', favoris: [],
  theme: 'auto', meter: null, wakeLock: true, dictationConsent: false, showSources: true,
};

export function loadSettings() {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...DEFAULT_SETTINGS }; }
}
export function saveSettings(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* stockage indisponible (navigation privée) */ }
}
export function clearAll() {
  try { localStorage.removeItem(KEY); } catch { /* */ }
}
