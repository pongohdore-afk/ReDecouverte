/**
 * Génération d'identifiants uniques Re-Découverte
 * Formats :
 * - Habitant local / Touriste : RD-2026-LOC-XXXX
 * - Diaspora : RD-2026-DIA-XXXX
 * - Urbain (réservations/demandes) : RD-2026-URB-XXXX
 * - Culture : RD-2026-CUL-XXXX
 * - Suivi général : RD-2026-TRK-XXXX
 */

export type UserProfile = "local" | "diaspora";

export type TrackingType = "URB" | "CUL" | "LOC" | "DIA" | "TRK";

const STORAGE_KEY_PREFIX = "rd_ids_";

/**
 * Génère un suffixe aléatoire de 4 caractères alphanumériques majuscules.
 * Utilise crypto.getRandomValues pour une entropie suffisante côté client.
 */
function generateSuffix(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const array = new Uint8Array(4);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => chars[byte % chars.length]).join("");
}

/**
 * Vérifie si un identifiant a déjà été généré (évite les collisions locales).
 */
function isIdTaken(id: string): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_PREFIX + id);
    return stored !== null;
  } catch {
    return false;
  }
}

/**
 * Enregistre un identifiant généré dans le stockage local.
 */
function registerId(id: string): void {
  try {
    localStorage.setItem(STORAGE_KEY_PREFIX + id, Date.now().toString());
  } catch {
    // localStorage indisponible (mode privé) — on ignore silencieusement
  }
}

/**
 * Génère un identifiant utilisateur unique.
 * @param profile - "local" pour Habitant local / Touriste, "diaspora" pour Diaspora
 * @returns Identifiant au format RD-2026-LOC-XXXX ou RD-2026-DIA-XXXX
 */
export function generateUserId(profile: UserProfile): string {
  const prefix = profile === "local" ? "LOC" : "DIA";
  let id: string;
  let attempts = 0;
  do {
    id = `RD-2026-${prefix}-${generateSuffix()}`;
    attempts++;
  } while (isIdTaken(id) && attempts < 10);
  registerId(id);
  return id;
}

/**
 * Génère un code de suivi pour une demande/réservation/contact.
 * @param type - Type de suivi (URB, CUL, LOC, DIA, TRK)
 * @returns Code au format RD-2026-{TYPE}-XXXX
 */
export function generateTrackingCode(type: TrackingType = "TRK"): string {
  let code: string;
  let attempts = 0;
  do {
    code = `RD-2026-${type}-${generateSuffix()}`;
    attempts++;
  } while (isIdTaken(code) && attempts < 10);
  registerId(code);
  return code;
}

/**
 * Valide le format d'un identifiant Re-Découverte.
 */
export function isValidRdId(id: string): boolean {
  return /^RD-2026-(LOC|DIA|URB|CUL|TRK)-[A-Z0-9]{4}$/.test(id);
}

/**
 * Extrait le type d'un identifiant RD-2026.
 */
export function parseRdId(id: string): { type: string; suffix: string } | null {
  const match = id.match(/^RD-2026-([A-Z]{3})-([A-Z0-9]{4})$/);
  if (!match) return null;
  return { type: match[1], suffix: match[2] };
}
