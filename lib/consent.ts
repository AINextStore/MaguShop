/**
 * Cookie choice of the visitor.
 *
 * "all"       – necessary cookies plus the optional ones (today: the list of
 *               recently viewed products kept in the browser).
 * "necessary" – only what the shop needs to work: cart, order session and
 *               this choice itself.
 *
 * Nothing optional may be stored before the visitor picks "all". Any future
 * analytics or advertising script has to check `hasOptionalConsent()` first.
 */
export type ConsentChoice = "all" | "necessary";

export const CONSENT_COOKIE = "magushop_consent";
export const CONSENT_EVENT = "magu-consent-change";
export const CONSENT_OPEN_EVENT = "magu-consent-open";

/** Six months, then the question is asked again. */
const CONSENT_MAX_AGE = 60 * 60 * 24 * 182;

/** Browser storage that is only allowed with the "all" choice. */
const OPTIONAL_STORAGE_KEYS = ["magushop_recently_viewed"];

export function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE}=(all|necessary)(?:;|$)`),
  );
  return match ? (match[1] as ConsentChoice) : null;
}

export function hasOptionalConsent(): boolean {
  return readConsent() === "all";
}

export function saveConsent(choice: ConsentChoice) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${choice}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`;

  if (choice === "necessary") {
    try {
      OPTIONAL_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    } catch {
      // Storage unavailable (private mode) – nothing to remove.
    }
  }

  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
