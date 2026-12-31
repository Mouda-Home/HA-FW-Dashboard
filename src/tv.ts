import { bindTranslation, t as translate, setLocale } from './i18n';
import { el, icon, connected, emitError, fillRanges, setChildren, setText, syncRange, throttle, type Hass, type Entity } from './types';
import css from './tv.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };
import { TvModel, tvShape, type TvModelConfig } from './tv-model';
import { photo as photoUrl, hasPhoto, knownRatio, reserveBox } from './photos';

/** Where the screen sits inside tv.webp, in % of the photo. Set `screen` to match your own photo. */
export const DEFAULT_SCREEN = { left: 0.833, top: 1.689, width: 98.333, height: 90.203 };

/**
 * TV card: the user's TV, with a daily illustration on its screen
 * (optional `daily` site serving latest.webp + history.json), power, volume, mute, source and play / pause.
 */
export interface TvConfig {
  type?: string;
  entity: string;
  name?: string;
  /** v2: the TV's `remote.*` entity; adds arrows, OK, Back and Home. Key codes are Samsung's. */
  remote?: string;
  /** v2: apps to open by their app id, for TVs that don't report their apps as sources. */
  apps?: { name: string; id: string }[];
  /** v2: input buttons, each sending a remote key; they replace the source menu. */
  inputs?: { name: string; key: string }[];
  /** v2: the TV in 3D, lit while it's on, in place of the photo. */
  model?: TvModelConfig | false;
  /** Site that publishes latest.webp and history.json. */
  daily?: string;
  /**
   * Caption under the daily picture. A string names the series ("Two of a
   * Kind"), joined with the day's title when the daily site reports one;
   * `false` or `""` hides it. Left out, the caption is the day's title from
   * history.json / latest.json (`caption`/`title`/`file` fields), or hidden
   * when the daily source provides neither.
   */
  caption?: string | false;
  /** Screen area inside your tv.webp photo, in % of the photo. */
  screen?: { left: number; top: number; width: number; height: number };
}

/** Remote keys in reading order of the 3 × 3 pad. */
const KEYS: [string, string, string][] = [
  ['KEY_RETURN', 'Back', 'mdi:arrow-left'], ['KEY_UP', 'Up', 'mdi:chevron-up'], ['KEY_HOME', 'Home', 'mdi:home-outline'],
  ['KEY_LEFT', 'Left', 'mdi:chevron-left'], ['KEY_ENTER', 'OK', ''], ['KEY_RIGHT', 'Right', 'mdi:chevron-right'],
  ['KEY_SOURCE', 'Inputs', 'mdi:video-input-hdmi'], ['KEY_DOWN', 'Down', 'mdi:chevron-down'], ['KEY_MENU', 'Settings', 'mdi:cog-outline'],
];
/** A TV can take a while to report that it's on after being woken. */
const WAKE_MS = 30000;

const FAVOURITES: [string, string][] = [['Netflix', 'Netflix'], ['YouTube AdFree', 'YouTube'], ['YouTube', 'YouTube'], ['Prime Video', 'Prime'], ['Disney+', 'Disney+'], ['Apple TV', 'Apple TV'], ['NOW', 'NOW'], ['Live TV', 'Live TV']];
const SMALL = new Set(['a', 'an', 'and', 'of', 'the', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'or']);

/**
 * The caption under the daily picture. An explicit caption names the series
 * and is joined with the day's title; `false`/`""` hides it. Without an
 * explicit caption, the daily source's own caption is used, else just the
 * day's title, else nothing — never a hardcoded series name.
 */
export function dailyCaption(configCaption: string | false | undefined, daily?: { caption?: unknown; file?: unknown }): string {
  if (configCaption === false || configCaption === '') return '';
  const file = typeof daily?.file === 'string' && daily.file ? dailyTitle(daily.file) : '';
  const base = typeof configCaption === 'string' && configCaption ? configCaption
    : typeof daily?.caption === 'string' && daily.caption.trim() ? daily.caption.trim() : '';
  return base && file ? `${base} · ${file}` : base || file;
}

/** Same title rule as the daily site: "125-blanket-burritos.webp" → "Blanket Burritos". */
export function dailyTitle(file: string) {
  return file.replace(/\.webp$/i, '').replace(/^\d+-/, '').split('-')
    .map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}

export class FlatwhiteTvCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: TvConfig = { entity: '' };
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private model?: TvModel;
  private busy = false;
  private wakeTimer?: number;
  private dailyDay = '';
  private dailyCaptionText = '';
  private setVolume = throttle((v) => void this.call('volume_set', { volume_level: v / 100 }));

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: TvConfig) {
    if (!config.entity?.startsWith('media_player.')) throw new Error(translate('Select the TV media player.'));
    if (config.remote && !config.remote.startsWith('remote.')) throw new Error(translate('The TV remote must be a remote entity.'));
    this.config = { ...config };
    this.build();
    this.update();
  }
  set hass(value: Hass) {setLocale(value.locale?.language); this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() { this.build(); this.update(); }
  disconnectedCallback() { this.stopWaking(); }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: 5, min_columns: 6, min_rows: 4 }; }

  private get tv(): Entity | undefined { return this.data?.states[this.config.entity]; }
  private get site() { return (this.config.daily || '').replace(/\/$/, ''); }

  private applyAppearance() {
    const card = this.nodes.card;
    if (!card) return;
    const dark = this.getAttribute('appearance') === 'dark';
    card.classList.toggle('dark', dark);
    card.classList.toggle('light', !dark);
    if (this.data) this.update();
  }

  private build() {
    if (this.nodes.card || !this.config.entity) return;
    const style = el('style');
    style.textContent = css + glass;
    const card = el('article', 'tv light');
    this.nodes.card = card;

    const head = el('header');
    const titles = el('div', 'titles');
    this.nodes.name = el('h2');
    this.nodes.status = el('p', 'status');
    titles.append(this.nodes.name, this.nodes.status);
    this.nodes.power = el('button', 'power');
    (this.nodes.power as HTMLButtonElement).type = 'button';
    this.nodes.power.append(icon('mdi:power'));
    this.nodes.power.addEventListener('click', () => void this.togglePower());
    head.append(titles, this.nodes.power);

    // The set: photo of the TV, with the daily illustration placed exactly over its screen.
    const set = el('div', 'set');
    // With tv.webp the illustration sits on the photo's screen; without it, on a drawn panel.
    const frame = el('div', 'frame drawn');
    const photo = el('img', 'photo');
    bindTranslation(photo, '', 'alt');
    photo.hidden = true;
    const screen = el('div', 'screen');
    const url = photoUrl('tv.webp');
    const showPhoto = (on: boolean) => {
      const box = this.config.screen ?? DEFAULT_SCREEN;
      if (on && photo.getAttribute('src') !== url) photo.src = url;
      if (!on) photo.removeAttribute('src');
      photo.hidden = !on;
      frame.classList.toggle('drawn', !on);
      screen.style.left = on ? `${box.left}%` : '';
      screen.style.top = on ? `${box.top}%` : '';
      screen.style.width = on ? `${box.width}%` : '';
      screen.style.height = on ? `${box.height}%` : '';
    };
    if (this.config.model) this.model = new TvModel(this.config.model.motion !== false);
    else {
      // Seen before: lay the photo out at once in its remembered shape, so it can't change the card's height.
      const ratio = knownRatio(url);
      if (ratio) { reserveBox(photo, ratio); showPhoto(true); }
      void hasPhoto(url).then((ok) => { if (ok || ratio) showPhoto(ok); });
    }
    const art = el('img', 'art');
    bindTranslation(art, '', 'alt');
    art.decoding = 'async';
    art.addEventListener('error', () => { art.hidden = true; });
    art.addEventListener('load', () => { art.hidden = false; });
    this.nodes.art = art;
    screen.append(art);
    frame.append(photo, screen);
    set.append(this.model?.element ?? frame);
    this.nodes.caption = el('a', 'caption');
    (this.nodes.caption as HTMLAnchorElement).href = this.site;
    (this.nodes.caption as HTMLAnchorElement).target = '_blank';
    (this.nodes.caption as HTMLAnchorElement).rel = 'noopener';
    set.append(this.nodes.caption);
    this.nodes.pad = el('div', 'pad');
    this.nodes.pad.setAttribute('role', 'group');
    bindTranslation(this.nodes.pad, 'TV remote', 'aria-label');
    for (const [code, label, glyph] of KEYS) {
      const b = el('button', glyph ? 'key' : 'key ok', glyph ? undefined : label);
      b.type = 'button';
      b.dataset.key = code;
      if (glyph) b.append(icon(glyph));
      bindTranslation(b, label, 'aria-label');
      b.addEventListener('click', () => this.key(code));
      this.nodes.pad.append(b);
    }
    set.append(this.nodes.pad);

    const controls = el('div', 'controls');
    this.nodes.mute = el('button', 'round');
    (this.nodes.mute as HTMLButtonElement).type = 'button';
    this.nodes.mute.addEventListener('click', () => void this.call('volume_mute', { is_volume_muted: !this.tv?.attributes.is_volume_muted }));
    const volume = el('input', 'volume');
    volume.type = 'range';
    volume.min = '0';
    volume.max = '100';
    bindTranslation(volume, 'Volume', 'aria-label');
    volume.addEventListener('input', () => {
      bindTranslation(this.nodes.volumeLabel, `${volume.value}%`);
      syncRange(volume);
      this.setVolume(Number(volume.value));
    });
    volume.addEventListener('change', () => this.setVolume(Number(volume.value), true));
    this.nodes.volume = volume;
    this.nodes.volumeLabel = el('span', 'volume-label');
    this.nodes.play = el('button', 'round');
    (this.nodes.play as HTMLButtonElement).type = 'button';
    this.nodes.play.addEventListener('click', () => void this.call('media_play_pause'));
    /* v2: a TV that reports no level gets down / up buttons instead of a slider stuck at 0. */
    const steps = el('div', 'volume-steps');
    for (const [service, label, glyph] of [['volume_down', 'Volume down', 'mdi:volume-minus'], ['volume_up', 'Volume up', 'mdi:volume-plus']]) {
      const b = el('button', 'round');
      b.type = 'button';
      b.append(icon(glyph));
      bindTranslation(b, label, 'aria-label');
      b.addEventListener('click', () => void this.press('media_player', service, { entity_id: this.config.entity }));
      steps.append(b);
    }
    this.nodes.steps = steps;
    controls.append(this.nodes.mute, steps, volume, this.nodes.volumeLabel, this.nodes.play);

    const source = el('select', 'source');
    bindTranslation(source, 'Source', 'aria-label');
    source.addEventListener('change', () => { if (source.value) void this.call('select_source', { source: source.value }); });
    this.nodes.source = source;

    this.nodes.inputs = el('div', 'apps inputs');
    this.nodes.inputs.setAttribute('role', 'group');
    bindTranslation(this.nodes.inputs, 'Inputs', 'aria-label');
    this.nodes.apps = el('div', 'apps');

    this.nodes.error = el('p', 'error');
    this.nodes.error.setAttribute('role', 'alert');
    this.nodes.error.hidden = true;

    card.append(head, set, controls, this.nodes.inputs, this.nodes.apps, source, this.nodes.error);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
    void this.loadDaily();
  }

  /** Today's picture and its caption. Rechecked when the day changes. */
  private async loadDaily() {
    const day = new Date().toISOString().slice(0, 10);
    if (day === this.dailyDay) return;
    this.dailyDay = day;
    if (!this.site) { this.dailyCaptionText = ''; this.nodes.caption.hidden = true; (this.nodes.art as HTMLImageElement).hidden = true; return; }
    (this.nodes.art as HTMLImageElement).src = `${this.site}/latest.webp?d=${day}`;
    const apply = () => {
      setText(this.nodes.caption, this.dailyCaptionText);
      this.nodes.caption.hidden = !this.dailyCaptionText;
    };
    this.dailyCaptionText = dailyCaption(this.config.caption);
    apply();
    const json = async (url: string): Promise<any> => {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        return res.ok ? await res.json() : undefined;
      } catch { return undefined; }
    };
    const [history, latest] = await Promise.all([
      json(`${this.site}/history.json?d=${day}`),
      json(`${this.site}/latest.json?d=${day}`),
    ]);
    // The picture still shows even when neither file answers; only the caption is missing.
    let file: string | undefined;
    let remoteCaption: string | undefined;
    const fromDaily = (d: any) => {
      if (!d || typeof d !== 'object') return;
      if (remoteCaption === undefined && typeof (d.caption ?? d.title) === 'string') remoteCaption = (d.caption ?? d.title).trim() || undefined;
      if (file === undefined && typeof d.file === 'string' && (!d.date || d.date === day)) file = d.file;
    };
    if (Array.isArray(history)) {
      fromDaily(history.find((d: any) => d?.date === day) ?? history[history.length - 1]);
    } else {
      fromDaily(history);
      const days = Array.isArray(history?.days) ? history.days : [];
      fromDaily(days.find((d: any) => d?.date === day) ?? days[days.length - 1]);
    }
    fromDaily(latest);
    this.dailyCaptionText = dailyCaption(this.config.caption, { caption: remoteCaption, file });
    apply();
  }

  private async call(service: string, extra: Record<string, unknown> = {}) {
    if (this.busy || !this.data) return false;
    this.busy = true;
    this.setError('');
    this.update();
    try {
      await this.data.callService('media_player', service, { entity_id: this.config.entity, ...extra });
      return true;
    } catch (err) {
      this.failed(err);
      return false;
    } finally {
      this.busy = false;
      this.update();
    }
  }

  /** One key press. Unlike `call` it doesn't lock the card: a Samsung press takes a second to return, and quick taps must all count. */
  private async press(domain: string, service: string, data: Record<string, unknown>) {
    if (!this.data) return;
    this.setError('');
    try {
      await this.data.callService(domain, service, data);
    } catch (err) { this.failed(err); }
  }

  private key(command: string) { void this.press('remote', 'send_command', { entity_id: this.config.remote, command }); }

  private failed(err: unknown) {
    const message = `The TV didn't respond: ${(err as Error)?.message || 'try again'}`;
    this.setError(message);
    emitError(this, message);
  }

  private async togglePower() {
    if (this.isOn()) return this.call('turn_off');
    if (this.busy || this.wakeTimer !== undefined) return;
    // Held until the TV reports it's on, so a second tap can't switch it straight off again.
    this.wakeTimer = window.setTimeout(() => {
      this.stopWaking();
      this.failed(new Error('it did not turn on'));
      this.update();
    }, WAKE_MS);
    if (!(await this.call('turn_on'))) this.stopWaking();
    this.update();
  }

  private stopWaking() { clearTimeout(this.wakeTimer); this.wakeTimer = undefined; }
  private isOn() { return !['off', 'unavailable', 'unknown', 'standby'].includes(this.tv?.state ?? 'unavailable'); }

  private setError(message: string) {
    if (!this.nodes.error) return;
    setText(this.nodes.error, message);
    this.nodes.error.hidden = !message;
  }

  private update() {
    if (!this.nodes.card || !this.data) return;
    void this.loadDaily();
    const n = this.nodes;
    const tv = this.tv;
    const state = tv?.state ?? 'unavailable';
    const on = this.isOn();
    if (on) this.stopWaking();
    const waking = this.wakeTimer !== undefined;
    const a = tv?.attributes ?? {};

    setText(n.name, this.config.name || 'TV');
    const what = a.media_title || a.app_name || a.source;
    setText(n.status, on ? ['On', what].filter(Boolean).join(' · ') : waking ? 'Turning on…' : state === 'unavailable' ? 'Unavailable' : 'Off');
    n.card.classList.toggle('on', on);
    this.model?.update({ on, ...tvShape(this.data, this.config.entity, this.config.model || {}) });
    n.power.classList.toggle('active', on);
    bindTranslation(n.power, on ? 'Turn the TV off' : 'Turn the TV on', 'aria-label');
    n.power.setAttribute('aria-pressed', String(on));
    (n.power as HTMLButtonElement).disabled = this.busy || waking || !connected(this.data) || state === 'unavailable' || (!on && !!a.supported_features && !(a.supported_features & 128));

    const volume = Math.round(Number(a.volume_level ?? 0) * 100);
    const input = n.volume as HTMLInputElement;
    const dragging = this.root.activeElement === input || input.matches(':active');
    if (!dragging) input.value = String(volume);
    setText(n.volumeLabel, `${dragging ? input.value : volume}%`);
    input.disabled = !on || !connected(this.data);
    const stepped = on && a.volume_level === undefined && !!((a.supported_features ?? 0) & 1024);
    n.steps.hidden = !stepped;
    input.hidden = n.volumeLabel.hidden = stepped;
    for (const b of n.steps.querySelectorAll('button')) b.disabled = !connected(this.data);
    const muted = !!a.is_volume_muted;
    setChildren(n.mute, String(muted), () => [icon(muted ? 'mdi:volume-off' : 'mdi:volume-high')]);
    bindTranslation(n.mute, muted ? 'Unmute' : 'Mute', 'aria-label');
    (n.mute as HTMLButtonElement).disabled = !on || this.busy;
    n.pad.hidden = !this.config.remote;
    n.card.classList.toggle('has-pad', !!this.config.remote);
    for (const b of n.pad.querySelectorAll('button')) b.disabled = !on || !connected(this.data);
    const playing = state === 'playing';
    setChildren(n.play, String(playing), () => [icon(playing ? 'mdi:pause' : 'mdi:play')]);
    bindTranslation(n.play, playing ? 'Pause' : 'Play', 'aria-label');
    (n.play as HTMLButtonElement).disabled = !on || this.busy;

    const sources: string[] = a.source_list ?? [];
    const select = n.source as HTMLSelectElement;
    const signature = sources.join('|');
    if (select.dataset.sig !== signature) {
      select.dataset.sig = signature;
      const more = el('option', '', 'More sources'); more.value = ''; more.disabled = true;
      select.replaceChildren(more, ...sources.map((s) => { const o = el('option', '', s); o.value = s; return o; }));
    }
    const inputs = this.config.remote ? this.config.inputs ?? [] : [];
    setChildren(n.inputs, JSON.stringify(inputs), () => inputs.map(({ name, key }) => {
      const b = el('button', 'app', name);
      b.type = 'button';
      b.dataset.key = key;
      b.addEventListener('click', () => this.key(key));
      return b;
    }));
    n.inputs.hidden = !inputs.length;
    for (const b of n.inputs.querySelectorAll('button')) b.disabled = !on || !connected(this.data);
    select.hidden = !sources.length || !!inputs.length;
    const favourites = FAVOURITES.filter(([s]) => sources.includes(s));
    const seen = new Set<string>();
    const named = (this.config.apps ?? []).map(({ name, id }) => [name, name, id]);
    const apps: string[][] = [...named, ...favourites].filter(([, label]) => (seen.has(label) ? false : (seen.add(label), true)));
    const appSig = apps.map((app) => app.join('=')).join('|');
    if (n.apps.dataset.sig !== appSig) {
      n.apps.dataset.sig = appSig;
      n.apps.replaceChildren(...apps.map(([s, label, id]) => {
        const b = el('button', 'app', label);
        b.type = 'button';
        b.dataset.source = s;
        b.addEventListener('click', () => void (id
          ? this.call('play_media', { media_content_type: 'app', media_content_id: id })
          : this.call('select_source', { source: s })));
        return b;
      }));
    }
    for (const b of n.apps.querySelectorAll<HTMLButtonElement>('.app')) {
      b.classList.toggle('selected', b.dataset.source === a.source);
      b.disabled = !on || this.busy;
    }
    n.apps.hidden = !apps.length;
    fillRanges(this.root);
    // The app chips already show a favourite that's playing; the menu is for everything else (HDMI, tuner…).
    select.value = a.source && sources.includes(a.source) && !apps.some(([s]) => s === a.source) ? a.source : '';
    select.disabled = !on || this.busy;
  }
}
