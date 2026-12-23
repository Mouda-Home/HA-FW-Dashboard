import { el, icon, connected, setText, type Hass, type Entity } from './types';
import { bindTranslation } from './i18n';
import css from './doorbell.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };

/**
 * Doorbell popup: when the doorbell's event entity reports a ring, a live view of its camera opens
 * over the dashboard. It closes by itself, or on Close, Escape or a tap outside.
 *
 * It must stay inside the home card's shadow root: Home Assistant's stream element asks its
 * ancestors for the connection, so it stays blank when it is attached to <body>. A modal <dialog>
 * is drawn above the page from there.
 */
export interface DoorbellConfig {
  /** The doorbell's event entity, e.g. event.front_door_doorbell. */
  event: string;
  camera: string;
  name?: string;
  /** Seconds until it closes by itself. */
  duration?: number;
}

const DURATION_S = 60;
/** A ring older than this is history: a page that was asleep or has just loaded doesn't show it. */
const FRESH_MS = 60000;
/** The last ring handled per entity. Home Assistant rebuilds the card on navigation; a closed ring must not reopen. */
const handled = new Map<string, string>();

export function checkDoorbell(config?: DoorbellConfig) {
  if (!config) return;
  if (!config.event?.startsWith?.('event.')) throw new Error('doorbell.event must be an event entity');
  if (!config.camera?.startsWith?.('camera.')) throw new Error('doorbell.camera must be a camera entity');
  if (config.duration !== undefined && !(config.duration > 0)) throw new Error('doorbell.duration must be a number of seconds');
}

/** The time of a ring that has just happened. An event entity's state is the time of its last event. */
export function freshRing(entity?: Entity, now = Date.now()): string | undefined {
  if (entity?.attributes.event_type !== 'ring') return undefined;
  const at = Date.parse(entity.state);
  return Number.isFinite(at) && Math.abs(now - at) < FRESH_MS ? entity.state : undefined;
}

/** Loads Home Assistant's stream element ahead of the first ring: it only comes with cards that show a camera. */
function preloadStream(camera: string) {
  if (customElements.get('ha-camera-stream')) return;
  void (window as any).loadCardHelpers?.().then((h: any) => h.createCardElement({ type: 'picture-entity', entity: camera })).catch(() => {});
}

export class FlatwhiteDoorbellPopup extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config?: DoorbellConfig;
  private data?: Hass;
  private preloaded = '';
  private timer?: ReturnType<typeof setTimeout>;
  private stream?: HTMLElement & Record<string, any>;
  private dialog = el('dialog');
  private name = el('h2');
  private status = el('p', 'status');
  private view = el('div', 'view');

  constructor() {
    super();
    const style = el('style');
    style.textContent = css + glass;
    const head = el('header');
    const bell = el('span', 'bell');
    bell.append(icon('mdi:doorbell-video'));
    const titles = el('div', 'titles');
    titles.append(this.name, this.status);
    const close = el('button', 'close', 'Close');
    close.type = 'button';
    close.addEventListener('click', () => this.dialog.close());
    head.append(bell, titles, close);
    this.dialog.append(head, this.view);
    bindTranslation(this.dialog, 'Doorbell', 'aria-label');
    // The dialog fills its own box with children, so a click on the dialog itself is on the backdrop.
    this.dialog.addEventListener('click', (e) => { if (e.target === this.dialog) this.dialog.close(); });
    // Someone is using it: start the countdown again.
    this.dialog.addEventListener('pointerdown', () => { if (this.dialog.open) this.countdown(); });
    this.dialog.addEventListener('close', () => this.stop());
    this.root.append(style, this.dialog);
  }

  disconnectedCallback() {
    if (this.dialog.open) this.dialog.close();
    this.stop();
  }

  update(config: DoorbellConfig | undefined, hass: Hass, dark: boolean) {
    this.config = config;
    this.data = hass;
    if (!config) { if (this.dialog.open) this.dialog.close(); return; }
    if (this.preloaded !== config.camera) { this.preloaded = config.camera; preloadStream(config.camera); }
    this.dialog.className = dark ? 'dark' : 'light';
    const ring = freshRing(hass.states[config.event]);
    if (ring && this.isConnected && handled.get(config.event) !== ring) {
      handled.set(config.event, ring);
      if (!this.dialog.open) this.dialog.showModal();
      this.countdown();
    }
    if (this.dialog.open) this.render();
  }

  private countdown() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.dialog.close(), (this.config?.duration ?? DURATION_S) * 1000);
  }

  private stop() {
    clearTimeout(this.timer);
    this.timer = undefined;
    // Removing it ends the video connection.
    this.stream?.remove();
    this.stream = undefined;
  }

  private render() {
    const { config, data } = this;
    if (!config || !data) return;
    const cam = data.states[config.camera];
    const online = connected(data) && !!cam && cam.state !== 'unavailable';
    setText(this.name, config.name || 'Doorbell');
    setText(this.status, online ? 'Someone is at the door' : !cam ? 'Camera not found' : 'The camera is offline');
    if (!online) { this.stream?.remove(); this.stream = undefined; return; }
    if (!customElements.get('ha-camera-stream')) {
      void customElements.whenDefined('ha-camera-stream').then(() => { if (this.dialog.open) this.render(); });
      return;
    }
    if (!this.stream) {
      this.stream = document.createElement('ha-camera-stream') as HTMLElement & Record<string, any>;
      // Browsers only start a video by themselves when it is muted; the controls turn the sound on.
      this.stream.muted = true;
      this.stream.controls = true;
      this.stream.allowExoPlayer = false;
      this.stream.fitMode = 'contain';
      this.view.replaceChildren(this.stream);
    }
    if (this.stream.hass !== data) this.stream.hass = data;
    if (this.stream.stateObj !== cam) this.stream.stateObj = cam;
  }
}
