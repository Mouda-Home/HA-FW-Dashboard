import { extraFrench, translatePattern } from './fr';
/**
 * Lightweight UI localisation. Home Assistant's document language is preferred; browser language
 * is the fallback. A user override can be set with localStorage key `flatwhite-language` (fr/en/auto).
 */
export const FR: Record<string, string> = {
  'Unavailable':'Indisponible','Off':'Éteint','On':'Allumé','Home':'Maison','Home Assistant':'Home Assistant',
  'Rooms':'Pièces','Room':'Pièce','Lights':'Éclairage','Listening':'Audio','Coffee':'Café','TV':'TV',
  'Dishwasher':'Lave-vaisselle','Tesla':'Tesla','Robot vacuum':'Robot aspirateur','Vacuum':'Aspirateur',
  'Printer':'Imprimante 3D','Network':'Réseau','Electricity':'Électricité','Energy':'Énergie','Weather':'Météo',
  'Happening now':'En cours','All quiet':'Tout est calme','All lights are off':'Toutes les lumières sont éteintes',
  'All lights on':'Toutes les lumières allumées','No lights on':'Aucune lumière allumée','Customise':'Personnaliser',
  'Customising':'Personnalisation','Done':'Terminé','Cancel':'Annuler','Close':'Fermer','Confirm':'Confirmer',
  'Discard':'Abandonner','Discard changes?':'Abandonner les modifications ?','Keep editing':'Continuer les modifications',
  'Appearance':'Apparence','Change appearance':'Modifier l’apparence','Close appearance settings':'Fermer les paramètres d’apparence',
  'Automatic (Home Assistant)':'Automatique (Home Assistant)','Auto':'Auto','Name':'Nom','Icon':'Icône','Hide':'Masquer',
  'Show':'Afficher','Copy':'Copier','Copied':'Copié','Download':'Télécharger','Earlier':'Précédent','Later':'Suivant',
  'Day':'Jour','Week':'Semaine','Month':'Mois','Night':'Nuit','Live':'En direct','NOW':'MAINTENANT',
  'Next hours':'Prochaines heures','Next days':'Prochains jours','Hour by hour':'Heure par heure','Day by day':'Jour par jour',
  'Battery':'Batterie','Charging':'En charge','Charge port':'Prise de recharge','Climate':'Climatisation',
  'Climate on':'Climatisation activée','Lock':'Verrouillage','Locked':'Verrouillé','Away':'Absent',
  'Asleep':'En veille','Awake':'Actif','Ready':'Prêt','Finished':'Terminé','Finish':'Fin','Cleaning':'Nettoyage',
  'Cleaning mode':'Mode de nettoyage','Clean all':'Tout nettoyer','Dock':'Retour à la base','Docked':'À la base',
  'Map not available yet':'Carte pas encore disponible','Cleaning map':'Carte de nettoyage',
  'Dishwasher running':'Lave-vaisselle en marche','Dishwasher paused':'Lave-vaisselle en pause',
  'Dishwasher finished':'Lave-vaisselle terminé','Delayed start':'Départ différé','Refill needed':'Recharge nécessaire',
  'Coffee on':'Machine à café allumée','Coffee boiler ready':'Chaudière à café prête','Coffee target':'Température cible du café',
  'Good morning':'Bonjour','Good afternoon':'Bon après-midi','Good evening':'Bonsoir',
  'Clear':'Dégagé','Clear night':'Nuit dégagée','Cloudy':'Nuageux','Fog':'Brouillard','Heavy rain':'Forte pluie',
  'Hail':'Grêle','Humidity':'Humidité','Internet down':'Internet indisponible','Ad blocking':'Blocage des publicités',
  'Ad blocking on':'Blocage des publicités activé','Ad blocking paused':'Blocage des publicités suspendu',
  'Run test':'Lancer le test','Disconnected':'Déconnecté','Error':'Erreur','Failed':'Échec','Checking…':'Vérification…',
  'Testing…':'Test en cours…','Check the Home Assistant connection':'Vérifiez la connexion à Home Assistant',
  'Home Assistant is disconnected. Controls are unavailable.':'Home Assistant est déconnecté. Les commandes sont indisponibles.',
  'Could not read the energy statistics.':'Impossible de lire les statistiques énergétiques.',
  'Could not update the machine. Try again.':'Impossible de mettre à jour la machine. Réessayez.',
  'No readings for this day.':'Aucune mesure pour cette journée.','No readings for this period.':'Aucune mesure pour cette période.',
  'Drag to reorder':'Faire glisser pour réorganiser','Edit, or hold and drag to reorder':'Modifier, ou maintenir et faire glisser pour réorganiser',
  'Liquid Glass':'Liquid Glass','Appearance saves on this browser. Configure the power entity in the card editor.':'L’apparence est enregistrée dans ce navigateur. Configurez l’entité d’alimentation dans l’éditeur de carte.'
  ,...extraFrench
};
let homeAssistantLocale: string | undefined;
const localeListeners = new Set<() => void>();
export function onLanguageChange(listener: () => void) { localeListeners.add(listener); }
export function setLocale(locale?: string) {
  const before = language();
  if (locale) homeAssistantLocale = locale;
  if (before !== language()) {
    refreshBindings();
    for (const listener of localeListeners) listener();
  }
}
// Read once: flatwhiteSetLanguage reloads the page, and t() runs on every label update.
function readOverride(): 'fr'|'en'|'auto' {
  try { const v=localStorage.getItem('flatwhite-language'); if(v==='fr'||v==='en') return v; } catch {}
  return 'auto';
}
let override = readOverride();
function storedOverride(): 'fr'|'en'|'auto' { return override; }
/** Re-reads the saved override. Only tests need this; the page reloads when it changes. */
export function reloadOverride() { override = readOverride(); }
export function language(): 'fr'|'en' {
  const o=storedOverride();
  if(o!=='auto') return o;
  const lang=(homeAssistantLocale || document.documentElement.lang || navigator.language || 'en').toLowerCase();
  return lang.startsWith('fr') ? 'fr' : 'en';
}
/** The locale for dates and numbers. A language override keeps the regional variant when it matches (en-GB stays en-GB). */
export function uiLocale(locale?: string): string {
  const chosen = storedOverride();
  const auto = locale || homeAssistantLocale || document.documentElement.lang || navigator.language;
  return chosen === 'auto' || (auto || '').toLowerCase().startsWith(chosen) ? auto : chosen;
}
// French forms already worked out. Labels repeat on every Home Assistant update, and a miss runs every pattern.
const french = new Map<string, string>();
function toFrench(value: string): string {
  const known = french.get(value);
  if (known !== undefined) return known;
  let translated = FR[value] ?? translatePattern(value);
  if (translated === undefined) translated = value.includes(' · ') ? value.split(' · ').map(toFrench).join(' · ') : value;
  if (french.size > 2000) french.clear();
  french.set(value, translated);
  return translated;
}
export function t(value: string): string {
  return language() === 'fr' ? toFrench(value) : value;
}

// Static labels can be created before Home Assistant supplies its locale.
type Binding = { node: WeakRef<Element>; source: string; attribute?: string; rendered: string };
const bindings = new Set<Binding>();
const byNode = new WeakMap<Element, Map<string, Binding>>();
const cleanup = new FinalizationRegistry<Binding>(binding => bindings.delete(binding));
export function bindTranslation(node: Element, source: string, attribute?: string) {
  const rendered = t(source);
  // Names, numbers and anything else with no French form never change language: no need to track them.
  if (!byNode.has(node) && toFrench(source) === source) {
    if (attribute) { if (node.getAttribute(attribute) !== rendered) node.setAttribute(attribute, rendered); }
    else if (node.textContent !== rendered) node.textContent = rendered;
    return rendered;
  }
  let entries = byNode.get(node);
  if (!entries) { entries = new Map(); byNode.set(node, entries); }
  const key = attribute ?? '';
  let binding = entries.get(key);
  if (!binding) {
    binding = { node: new WeakRef(node), source, attribute, rendered };
    entries.set(key, binding);
    bindings.add(binding);
    cleanup.register(node, binding);
  } else {
    binding.source = source;
    binding.rendered = rendered;
    bindings.add(binding);
  }
  if (attribute) {
    if (node.getAttribute(attribute) !== rendered) node.setAttribute(attribute, rendered);
  } else if (node.textContent !== rendered) node.textContent = rendered;
  return rendered;
}
function refreshBindings() {
  for (const binding of bindings) {
    const node = binding.node.deref();
    if (!node) { bindings.delete(binding); continue; }
    const current = binding.attribute ? node.getAttribute(binding.attribute) : node.textContent;
    if (current !== binding.rendered) { bindings.delete(binding); continue; }
    binding.rendered = t(binding.source);
    if (binding.attribute) node.setAttribute(binding.attribute, binding.rendered);
    else if (node.childElementCount && node.firstChild?.nodeType === Node.TEXT_NODE) node.firstChild.nodeValue = binding.rendered;
    else if (!node.childElementCount) node.textContent = binding.rendered;
  }
}
export function installLanguageControl() {
  (window as any).flatwhiteSetLanguage = (lang: 'fr'|'en'|'auto') => {
    try { if(lang==='auto') localStorage.removeItem('flatwhite-language'); else localStorage.setItem('flatwhite-language',lang); } catch {}
    window.location.reload();
  };
}
