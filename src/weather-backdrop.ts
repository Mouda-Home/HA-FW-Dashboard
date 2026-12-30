import { el, type Entity } from './types';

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
export interface Scene { sky: Sky; night: boolean; windy: boolean; }

/** What to draw, or undefined while the weather is unknown. */
export function sceneFor(weather: Entity | undefined, sunDown: boolean): Scene | undefined {
  const sky = SKIES[weather?.state ?? ''];
  if (!sky) return undefined;
  return { sky, night: weather!.state === 'clear-night' || (weather!.state !== 'sunny' && sunDown), windy: weather!.state.startsWith('windy') };
}

/** Layers of each sky, back to front. */
export function layersFor({ sky, night }: Scene): string[] {
  const sun = night ? 'moon' : 'sun';
  const stars = night ? ['stars', 'stars twinkle'] : [];
  return {
    clear: [...stars, sun],
    partly: [...stars, sun, 'clouds'],
    cloudy: ['clouds', 'clouds low'],
    fog: ['clouds', 'mist'],
    rain: ['clouds', 'rain far', 'rain near'],
    pour: ['clouds', 'rain far', 'rain near heavy'],
    storm: ['clouds', 'flash', 'rain far', 'rain near heavy'],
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

/** Picture for a layer; those without one are plain gradients in home.css. */
function pictureFor(layer: string, dark: boolean) {
  const drop = dark ? '#c3dcf5' : '#50789f', flake = '#ffffff';
  switch (layer) {
    case 'rain far': return rain(34, 46, 1.2, 11, drop);
    case 'rain near': return rain(16, 84, 1.8, 23, drop);
    case 'rain near heavy': return rain(34, 104, 2, 37, drop);
    case 'snow far': return dots(46, 1.2, 2.6, 41, flake, true);
    case 'snow near': return dots(20, 3, 6.5, 53, flake, true);
    case 'stars': return dots(54, .5, 1.3, 67, '#fff6e6', false);
    case 'stars twinkle': return dots(16, .9, 1.8, 79, '#fff6e6', false);
    default: return '';
  }
}

export class WeatherBackdrop {
  readonly element = el('div', 'bd-weather-layer');
  private shown = '';
  constructor() { this.element.setAttribute('aria-hidden', 'true'); }

  /** Shows a scene; without one (another backdrop is chosen) the layers go, so nothing keeps moving unseen. */
  update(scene: Scene | undefined, dark: boolean) {
    const key = scene ? `${scene.sky}|${scene.night}|${scene.windy}|${dark}` : '';
    if (key === this.shown) return;
    this.shown = key;
    if (!scene) { this.element.replaceChildren(); return; }
    this.element.dataset.sky = scene.sky;
    this.element.dataset.time = scene.night ? 'night' : 'day';
    this.element.toggleAttribute('data-windy', scene.windy);
    this.element.replaceChildren(...layersFor(scene).map(layer => {
      const node = el('div', `wx ${layer.split(' ').map(part => `wx-${part}`).join(' ')}`);
      const image = pictureFor(layer, dark);
      if (image) node.style.backgroundImage = image;
      return node;
    }));
  }
}
