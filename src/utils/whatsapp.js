import { FIRM_INFO } from '../data/firmData';

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${FIRM_INFO.whatsappNumber}?text=${encoded}`;
}

export function saveLocalSubmission(entry) {
  try {
    const key = 'pka_submissions_v1';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const updated = [entry, ...existing].slice(0, 10);
    localStorage.setItem(key, JSON.stringify(updated));
    return updated;
  } catch {
    return [entry];
  }
}

export function getLocalSubmissions() {
  try {
    return JSON.parse(localStorage.getItem('pka_submissions_v1') || '[]');
  } catch {
    return [];
  }
}
