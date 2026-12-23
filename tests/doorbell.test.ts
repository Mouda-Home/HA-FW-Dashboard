import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => document.body.replaceChildren());

const { FlatwhiteDoorbellPopup, checkDoorbell, freshRing } = await import('../src/doorbell');
customElements.define('fw-doorbell-test', FlatwhiteDoorbellPopup);
customElements.define('ha-camera-stream', class extends HTMLElement {});

let n = 0;
const ago = (ms: number) => new Date(Date.now() - ms).toISOString();
const ring = (state: string, event_type: string | null = 'ring') => ({ entity_id: 'event.bell', state, attributes: { event_type } });
/** Each test has its own doorbell: handled rings are remembered for the page's lifetime. */
function setup(duration?: number) {
  const event = `event.bell_${++n}`, config = { event, camera: 'camera.door', duration };
  const hass = (state: string, cam = 'idle', type = 'ring') => ({ states: { [event]: ring(state, type), 'camera.door': { entity_id: 'camera.door', state: cam, attributes: {} } }, connection: { connected: true } }) as any;
  const mount = () => { const p = new FlatwhiteDoorbellPopup(); document.body.append(p); return p; };
  const dialog = (p: HTMLElement) => p.shadowRoot!.querySelector('dialog')!;
  return { config, hass, mount, dialog };
}

describe('Doorbell popup', () => {
  test('only a recent ring counts', () => {
    expect(freshRing(ring(ago(2000)))).toBeTruthy();
    expect(freshRing(ring(ago(3600000)))).toBeUndefined();
    expect(freshRing(ring(ago(2000), 'motion'))).toBeUndefined();
    for (const s of ['unknown', 'unavailable']) expect(freshRing(ring(s))).toBeUndefined();
    expect(freshRing(undefined)).toBeUndefined();
  });
  test('opens with the live stream on a ring, and drops the stream on close', () => {
    const { config, hass, mount, dialog } = setup(); const p = mount();
    p.update(config, hass('unknown'), true); expect(dialog(p).open).toBe(false);
    p.update(config, hass(ago(0)), true); expect(dialog(p).open).toBe(true);
    const stream = p.shadowRoot!.querySelector('ha-camera-stream') as any;
    expect(stream.stateObj.entity_id).toBe('camera.door'); expect(stream.muted).toBe(true);
    (p.shadowRoot!.querySelector('.close') as HTMLButtonElement).click();
    expect(dialog(p).open).toBe(false); expect(p.shadowRoot!.querySelector('ha-camera-stream')).toBeNull();
  });
  test('a closed ring stays closed, also in a rebuilt card and after a reconnect; the next ring opens', () => {
    const { config, hass, mount, dialog } = setup(); const p = mount(); const first = ago(5000);
    p.update(config, hass(first), true); dialog(p).close();
    p.update(config, hass('unavailable'), true); p.update(config, hass(first), true); expect(dialog(p).open).toBe(false);
    const again = mount(); again.update(config, hass(first), true); expect(dialog(again).open).toBe(false);
    p.update(config, hass(ago(0)), true); expect(dialog(p).open).toBe(true);
  });
  test('closes by itself, and a second ring starts the countdown again', async () => {
    const { config, hass, mount, dialog } = setup(0.2); const p = mount();
    p.update(config, hass(ago(1000)), true); await Bun.sleep(120);
    p.update(config, hass(ago(0)), true); await Bun.sleep(120); expect(dialog(p).open).toBe(true);
    await Bun.sleep(150); expect(dialog(p).open).toBe(false);
  });
  test('an offline camera says so instead of a black picture', () => {
    const { config, hass, mount } = setup(); const p = mount();
    p.update(config, hass(ago(0), 'unavailable'), true);
    expect(p.shadowRoot!.querySelector('.status')!.textContent).toBe('The camera is offline');
    expect(p.shadowRoot!.querySelector('ha-camera-stream')).toBeNull();
  });
  test('wrong entities are refused', () => {
    expect(() => checkDoorbell({ event: 'binary_sensor.x', camera: 'camera.x' })).toThrow('doorbell.event');
    expect(() => checkDoorbell({ event: 'event.x', camera: 'x' })).toThrow('doorbell.camera');
    expect(() => checkDoorbell(undefined)).not.toThrow();
  });
});
