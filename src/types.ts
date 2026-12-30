import { t, bindTranslation, language } from './i18n';
export interface Entity { entity_id: string; state: string; attributes: Record<string, any>; last_changed?: string; last_updated?: string; last_reported?: string; }
export interface Hass { states: Record<string, Entity>; entities?: Record<string, any>; devices?: Record<string, any>; areas?: Record<string, any>; floors?: Record<string, any>; user?: {name?: string; is_admin?: boolean}; themes?: {darkMode?: boolean}; locale?: {language?: string}; config?: {unit_system?: {temperature?: string}}; connection?: {connected?: boolean}; callService: (domain:string, service:string, data?:Record<string,unknown>)=>Promise<unknown>; callWS?: (message:Record<string,unknown>)=>Promise<any>; }
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text?: string): HTMLElementTagNameMap[K] { const e=document.createElement(tag); if(className)e.className=className; if(text!==undefined)bindTranslation(e,text); return e; }
export function icon(name:string) { const e=document.createElement('ha-icon');e.setAttribute('icon',name);return e; }
export function button(label:string, glyph:string, action:()=>void, cls='icon-button') {const e=el('button',cls);e.type='button';bindTranslation(e,label,'aria-label');bindTranslation(e,label,'title');e.append(icon(glyph));e.addEventListener('click',action);return e;}
/** `graph`: what the home card should graph when it isn't simply the entity's state (see graph.ts). */
export function moreInfo(target:HTMLElement, id:string, graph:{attribute?:string;celsius?:boolean}={}) {if(id)target.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id,...graph},bubbles:true,composed:true}));}
export function readable(value?:string) {return !value||value==='unknown'||value==='unavailable'?t('Unavailable'):t(value.replace(/_/g,' ').replace(/^./,c=>c.toUpperCase()));}
export function connected(hass?:Hass) {return !!hass && hass.connection?.connected!==false;}
export function emitError(target:HTMLElement, message:string) {target.dispatchEvent(new CustomEvent('hass-notification',{detail:{message:t(message)},bubbles:true,composed:true}));}
export function loadPrefs(key:string):Record<string,string> {try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}}
export function savePrefs(key:string,prefs:Record<string,string>) {try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}}
export function syncRange(target:EventTarget|null){const r=target as HTMLInputElement|null;if(!r||r.tagName!=='INPUT'||r.type!=='range')return;const min=Number(r.min||0),max=Number(r.max||100);r.style.setProperty('--v',`${Math.max(0,Math.min(100,(Number(r.value)-min)/((max-min)||1)*100))}%`);}
export function fillRanges(root:ParentNode){for(const r of root.querySelectorAll<HTMLInputElement>('input[type=range]'))syncRange(r);}

/**
 * Leading + trailing throttle for live controls: the device follows a drag while it happens
 * (one call every `ms`), and the final value always lands. `final` sends immediately.
 */
export function throttle(send:(value:number)=>void, ms=300){let last=0,timer:number|undefined,value=0;return (v:number,final=false)=>{value=v;if(timer!==undefined){clearTimeout(timer);timer=undefined;}const go=()=>{last=Date.now();timer=undefined;send(value);};const wait=ms-(Date.now()-last);if(final||wait<=0)go();else timer=window.setTimeout(go,wait);};}

/*
 * Stable rendering: a Home Assistant update that changes nothing a card shows must not add,
 * remove or replace a single node (on iOS WebKit a burst of node swaps across every card at
 * once can make the page jump). Update paths write through these, which do nothing when
 * the value is already there.
 */
const childKeys = new WeakMap<Node, string>();
/** Sets an element's text only if it differs. */
export function setText(e: Element, text: string) { if (e.textContent !== t(text)) childKeys.delete(e); bindTranslation(e,text); }
/** Rebuilds `parent`'s children only when `key` (derived from exactly what they show) differs from the last one used for it. */
export function setChildren(parent: Element, key: string, build: () => (Node | string)[]) { const localizedKey = language() + key; if (childKeys.get(parent) === localizedKey) return; parent.replaceChildren(...build().map(x => typeof x === 'string' ? t(x) : x)); childKeys.set(parent, localizedKey); }
export function setAttr(e: Element, name: string, value: string) { if (['title','aria-label','aria-valuetext','data-label'].includes(name)) { bindTranslation(e,value,name); return; } if (e.getAttribute(name) !== value) e.setAttribute(name, value); }
export function setStyleProp(e: HTMLElement, prop: string, value: string) { if (e.style.getPropertyValue(prop) !== value) e.style.setProperty(prop, value); }
