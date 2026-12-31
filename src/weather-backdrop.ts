import { el, type Entity } from './types';
import { moonPath } from './sun-moon';

/**
 * Live weather backdrop: a soft sky for the weather outside, with rain, snow, stars, sun, cloud or
 * fog drifting behind the cards.
 *
 * It has to run all day on a wall tablet, so there is no canvas and no JavaScript per frame. Each
 * moving thing is one small repeating picture on a layer that only slides or fades, which the
 * browser hands to the GPU once. Nothing is built until this backdrop is chosen, and the layers
 * are only replaced when the weather changes.
 */
export type Sky = 'clear' | 'partly' | 'cloudy' | 'fog' | 'rain' | 'pour' | 'storm' | 'snow' | 'sleet';
const SKIES: Record<string, Sky> = {
  sunny: 'clear', 'clear-night': 'clear', partlycloudy: 'partly', cloudy: 'cloudy', windy: 'partly', 'windy-variant': 'cloudy',
  exceptional: 'cloudy', fog: 'fog', rainy: 'rain', pouring: 'pour', hail: 'sleet', lightning: 'storm', 'lightning-rainy': 'storm',
  snowy: 'snow', 'snowy-rainy': 'sleet',
};
/** `windy`: gusts blow across and the clouds hurry. */
export interface Scene { sky: Sky; night: boolean; windy: boolean; /** Phase in degrees (sun-moon.ts), a crescent when not given. */ moon?: number; /** Seen from south of the equator. */ south?: boolean; }

/** What to draw, or undefined while the weather is unknown. */
export function sceneFor(weather: Entity | undefined, sunDown: boolean): Scene | undefined {
  const sky = SKIES[weather?.state ?? ''];
  if (!sky) return undefined;
  return { sky, night: weather!.state === 'clear-night' || (weather!.state !== 'sunny' && sunDown), windy: weather!.state.startsWith('windy') };
}

/** Layers of each sky, back to front. */
export function layersFor({ sky, night, windy }: Scene): string[] {
  const sun = night ? 'moon' : 'sun';
  const stars = night ? ['stars', 'stars twinkle'] : [];
  const wind = windy ? ['gusts'] : [];
  return {
    clear: [...stars, sun],
    partly: [...stars, sun, 'clouds', ...wind],
    cloudy: ['clouds low', 'clouds', ...wind],
    fog: ['mist', 'mist low'],
    rain: ['clouds', 'rain far', 'rain near'],
    pour: ['clouds', 'rain far', 'rain near heavy'],
    storm: ['flash', 'clouds', 'bolt', 'rain far', 'rain near heavy'],
    snow: ['clouds', 'snow far', 'snow near'],
    sleet: ['clouds', 'rain far', 'snow near'],
  }[sky];
}

/** Repeatable pseudo-random numbers, so a picture is the same on every screen. */
function dice(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
const picture = (w: number, h: number, body: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`)}")`;
const n = (v: number) => v.toFixed(1);

function rain(count: number, long: number, width: number, seed: number, color: string) {
  const r = dice(seed), H = 640;
  let body = `<linearGradient id="g" x2="0" y2="1"><stop stop-color="${color}" stop-opacity="0"/><stop offset="1" stop-color="${color}"/></linearGradient>`;
  for (let i = 0; i < count; i++) {
    const x = r() * 416 + 2, y = r() * H, l = long * (.6 + r() * .6), o = .35 + r() * .65;
    // Drawn again one picture higher when it crosses the bottom edge, so the repeat has no seam.
    for (const top of y + l > H ? [y, y - H] : [y]) body += `<rect x="${n(x)}" y="${n(top)}" width="${width}" height="${n(l)}" rx="${width / 2}" fill="url(#g)" opacity="${n(o)}"/>`;
  }
  return picture(420, H, body);
}
function dots(count: number, min: number, max: number, seed: number, color: string, soft: boolean) {
  const r = dice(seed), W = 520, H = 640;
  let body = soft ? `<radialGradient id="g"><stop offset=".25" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>` : '';
  for (let i = 0; i < count; i++) {
    const size = min + r() ** 2 * (max - min), x = size + r() * (W - 2 * size), y = size + r() * (H - 2 * size);
    body += `<circle cx="${n(x)}" cy="${n(y)}" r="${size.toFixed(2)}" fill="${soft ? 'url(#g)' : color}" opacity="${n(.35 + r() * .65)}"/>`;
  }
  return picture(W, H, body);
}

/** One puffy cloud, lit from above. A heavy one hangs upside down from the top edge, so its round side shows. */
function cloud(dark: boolean, heavy: boolean) {
  const [top, base] = dark ? (heavy ? ['#4a5868', '#2a333f'] : ['#5d6d80', '#36424f']) : heavy ? ['#e9eef2', '#8d9dac'] : ['#ffffff', '#cbdae6'];
  return picture(560, 230, `<linearGradient id="g" x2="0" y2="1"><stop offset=".1" stop-color="${heavy ? base : top}"/><stop offset="1" stop-color="${heavy ? top : base}"/></linearGradient><path${heavy ? ' transform="matrix(1 0 0 -1 0 230)"' : ''} fill="url(#g)" d="M92 214a62 62 0 0 1-6-124 84 84 0 0 1 142-46 104 104 0 0 1 184 34 70 70 0 0 1 72 26 56 56 0 0 1-8 110z"/>`);
}
/** Long soft streaks that cross with the wind. */
function gusts(dark: boolean) {
  const r = dice(97), ink = dark ? '#c9dcec' : '#ffffff';
  let body = `<linearGradient id="g"><stop stop-color="${ink}" stop-opacity="0"/><stop offset=".6" stop-color="${ink}"/><stop offset="1" stop-color="${ink}" stop-opacity="0"/></linearGradient>`;
  for (let i = 0; i < 11; i++) { const l = 160 + r() * 240; body += `<rect x="${n(r() * (900 - l))}" y="${n(20 + i * 56 + r() * 30)}" width="${n(l)}" height="${n(2 + r() * 2)}" rx="2" fill="url(#g)" opacity="${n(.5 + r() * .5)}"/>`; }
  return picture(900, 640, body);
}
const bolt = () => picture(150, 260, '<path fill="#fff3b8" stroke="#ffd84a" stroke-width="3" stroke-linejoin="round" d="M92 4 30 128h42L44 256l86-152H84z"/>');
/** Tonight's phase, with the unlit part just visible. */
const moon = (angle: number, south: boolean) => picture(120, 120, `<circle cx="60" cy="60" r="50" fill="#f4eed8" opacity=".12"/><path fill="#f4eed8" d="${moonPath(angle, 60, 50, south)}"/>`);

/** Picture for a layer; those without one are plain gradients in home.css. */
function pictureFor(layer: string, dark: boolean, heavy: boolean, { moon: phase = 300, south = false }: Scene) {
  const drop = dark ? '#d3e8fb' : '#2f628f', flake = '#ffffff', star = '#fff6e6';
  switch (layer) {
    case 'rain far': return rain(44, 60, 1.6, 11, drop);
    case 'rain near': return rain(26, 110, 2.6, 23, drop);
    case 'rain near heavy': return rain(48, 140, 3, 37, drop);
    case 'snow far': return dots(60, 2, 4, 41, flake, true);
    case 'snow near': return dots(30, 5, 11, 53, flake, true);
    case 'stars': return dots(80, .7, 1.8, 67, star, false);
    case 'stars twinkle': return dots(26, 2, 5, 79, star, true);
    case 'clouds': case 'clouds low': return cloud(dark, heavy);
    case 'gusts': return gusts(dark);
    case 'bolt': return bolt();
    case 'moon': return moon(phase, south);
    default: return '';
  }
}

export class WeatherBackdrop {
  /** The colors of the sky. */
  readonly element = el('div', 'bd-weather-layer');
  /** What moves in it, on its own element so the album glow can shine between the two. */
  readonly front = el('div', 'bd-weather-front');
  private shown = '';
  constructor() { this.element.setAttribute('aria-hidden', 'true'); this.front.setAttribute('aria-hidden', 'true'); }

  /** Shows a scene; without one (another backdrop is chosen) the layers go, so nothing keeps moving unseen. */
  update(scene: Scene | undefined, dark: boolean) {
    const key = scene ? `${scene.sky}|${scene.night}|${scene.windy}|${dark}|${scene.night ? Math.round((scene.moon ?? 300) / 3) : ''}` : '';
    if (key === this.shown) return;
    this.shown = key;
    if (!scene) { this.front.replaceChildren(); return; }
    for (const node of [this.element, this.front]) {
      node.dataset.sky = scene.sky;
      node.dataset.time = scene.night ? 'night' : 'day';
      node.toggleAttribute('data-windy', scene.windy);
    }
    const heavy = !['partly', 'cloudy'].includes(scene.sky);
    this.front.replaceChildren(...layersFor(scene).map(layer => {
      const node = el('div', `wx ${layer.split(' ').map(part => `wx-${part}`).join(' ')}`);
      const image = pictureFor(layer, dark, heavy, scene);
      if (image) node.style.setProperty('--picture', image);
      return node;
    }));
  }
}
