/**
 * Validation et nettoyage des entrées utilisateur.
 * Approche cybersécurité : prévention XSS, validation stricte des formats,
 * blocage des schémas d'URL dangereux.
 */

/**
 * Échappe les caractères HTML spéciaux pour prévenir les injections XSS.
 * À utiliser sur toute donnée utilisateur affichée dans le DOM.
 */
export function escapeHtml(str: string): string {
  const htmlEscapes: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#x27;",
    "/": "&#x2F;",
  };
  return str.replace(/[&<>"'/]/g, (char) => htmlEscapes[char] || char);
}

/**
 * Nettoie une chaîne utilisateur : supprime les caractères de contrôle,
 * limite la longueur et supprime les espaces superflus.
 */
export function sanitizeInput(input: string, maxLength = 200): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, "") // caractères de contrôle
    .replace(/\s+/g, " ") // espaces multiples → un seul
    .trim()
    .slice(0, maxLength);
}

/**
 * Valide une adresse e-mail (format basique, sans dépendance externe).
 */
export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailRegex.test(email);
}

/**
 * Valide un numéro de téléphone (format international ou local camerounais).
 * Accepte : +237XXXXXXXXX, 6XXXXXXXX, +33XXXXXXXXX, etc.
 */
export function isValidPhone(phone: string): boolean {
  if (!phone) return false;
  const cleaned = phone.replace(/[\s\-().]/g, "");
  // Format international : + suivi de 8 à 15 chiffres
  // Format local : 9 chiffres commençant par 6 (Cameroun) ou 0
  return /^\+?[0-9]{8,15}$/.test(cleaned);
}

/**
 * Valide un nom (lettres, espaces, tirets, apostrophes uniquement).
 * Longueur entre 2 et 60 caractères.
 */
export function isValidName(name: string): boolean {
  if (!name || name.length < 2 || name.length > 60) return false;
  return /^[\p{L}\s\-']+$/u.test(name);
}

/**
 * Valide un mot de passe : minimum 8 caractères, au moins une lettre et un chiffre.
 */
export function isValidPassword(password: string): boolean {
  if (!password || password.length < 8 || password.length > 128) return false;
  return /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
}

/**
 * Valide une URL externe : seuls les schémas https: sont autorisés.
 * Bloque javascript:, data:, vbscript:, etc.
 */
export function isSafeUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Retourne une URL sûre ou null si l'URL est invalide/dangereuse.
 */
export function getSafeUrl(url: string | undefined): string | null {
  if (!url) return null;
  return isSafeUrl(url) ? url : null;
}

/**
 * Attributs sécurisés pour les liens externes (à appliquer systématiquement).
 */
export const SAFE_LINK_ATTRS = {
  target: "_blank" as const,
  rel: "noopener noreferrer" as const,
};

/**
 * Valide un code de recherche (protection contre les injections).
 * Autorise lettres, chiffres, espaces, tirets et apostrophes.
 */
export function sanitizeSearchQuery(query: string): string {
  return sanitizeInput(query, 100).replace(/[<>"'`;\\]/g, "");
}
