import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
const { language, setLocale, t, installLanguageControl, uiLocale, reloadOverride } = await import('../src/i18n');
const { el, button, setText, setAttr } = await import('../src/types');
afterEach(() => {
  localStorage.removeItem('flatwhite-language');
  reloadOverride();
  document.documentElement.lang = 'en';
  setLocale('en');
  document.body.replaceChildren();
});
afterAll(() => GlobalRegistrator.unregister());

describe('Flatwhite language selection', () => {
  test('Home Assistant locale takes precedence and French regional variants work', () => {
    document.documentElement.lang = 'en';
    setLocale('fr-CH');
    expect(language()).toBe('fr');
    expect(t('Room lights')).toBe('Éclairage de la pièce');
    setLocale('en-GB');
    expect(t('Room lights')).toBe('Room lights');
  });
  test('manual override takes precedence and auto removes it', () => {
    setLocale('fr');
    localStorage.setItem('flatwhite-language', 'en');
    reloadOverride();
    expect(language()).toBe('en');
    expect(uiLocale('fr-CH')).toBe('en');
    expect(uiLocale('en-GB')).toBe('en-GB');
    localStorage.setItem('flatwhite-language', 'fr');
    reloadOverride();
    setLocale('en');
    expect(language()).toBe('fr');
    localStorage.removeItem('flatwhite-language');
    reloadOverride();
    expect(language()).toBe('en');
    installLanguageControl();
    expect(typeof (window as any).flatwhiteSetLanguage).toBe('function');
  });
  test('translates messages with values and preserves names', () => {
    setLocale('fr');
    expect(t('Good morning, Alice.')).toBe('Bonjour, Alice.');
    expect(t('2 lights on')).toBe('2 lumières allumées');
    expect(t('Turn Kitchen on')).toBe('Allumer Kitchen');
    expect(t('Show Kitchen in room')).toBe('Afficher Kitchen dans la pièce');
    expect(t('Layer 3 of 12')).toBe('Couche 3 sur 12');
    expect(t('Coffee ready in 3 min')).toBe('Café prêt dans 3 min');
    expect(t('Charging · 12 kW · full at 18:30')).toBe('En charge · 12 kW · charge complète à 18:30');
    expect(t('Custom room name')).toBe('Custom room name');
  });
  test('leaves names that only look like messages alone', () => {
    setLocale('fr');
    expect(t('Bedside left')).toBe('Bedside left');
    expect(t('12 min left')).toBe('Reste 12 min');
    expect(t('Now Playing lamp')).toBe('Now Playing lamp');
    expect(t('Now 14°')).toBe('Maintenant 14°');
    expect(t('Chargedock')).toBe('Chargedock');
    expect(t('Charged · limit 80%')).toBe('Chargé · limite 80%');
  });
  test('English pages do not track labels that have no French form', () => {
    setLocale('en');
    const name = el('span', '', 'Bedside left');
    setLocale('fr');
    expect(name.textContent).toBe('Bedside left');
    setLocale('en');
  });
  test('updates labels created before the Home Assistant locale arrives', () => {
    setLocale('en');
    const heading = el('h2', '', 'Rooms');
    const control = button('Close', 'mdi:close', () => {});
    const status = el('p');
    setText(status, 'Cleaning');
    setAttr(status, 'aria-label', 'Cleaning');
    setLocale('fr-FR');
    expect(heading.textContent).toBe('Pièces');
    expect(control.title).toBe('Fermer');
    expect(control.getAttribute('aria-label')).toBe('Fermer');
    expect(status.textContent).toBe('Nettoyage');
    expect(status.getAttribute('aria-label')).toBe('Nettoyage');
    setLocale('en');
    expect(heading.textContent).toBe('Rooms');
    expect(control.title).toBe('Close');
  });
  test('renders a dishwasher card in French and switches back to English', async () => {
    const { FlatwhiteDishwasherCard } = await import('../src/dishwasher');
    if (!customElements.get('flatwhite-test-dishwasher')) customElements.define('flatwhite-test-dishwasher', FlatwhiteDishwasherCard);
    setLocale('en');
    const card = document.createElement('flatwhite-test-dishwasher') as InstanceType<typeof FlatwhiteDishwasherCard>;
    card.setConfig({ prefix: 'dishwasher' });
    document.body.append(card);
    const hass = { states: {}, locale: { language: 'fr-CH' }, callService: async () => undefined };
    card.hass = hass;
    expect(card.shadowRoot?.querySelector('h2')?.textContent).toBe('Lave-vaisselle');
    expect(card.shadowRoot?.querySelector('[role="radiogroup"]')?.getAttribute('aria-label')).toBe('Programme');
    card.hass = { ...hass, locale: { language: 'en' } };
    expect(card.shadowRoot?.querySelector('h2')?.textContent).toBe('Dishwasher');
  });
});
