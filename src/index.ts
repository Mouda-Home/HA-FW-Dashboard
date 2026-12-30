import {installLanguageControl, onLanguageChange, t} from './i18n';
import {FlatwhiteCoffeeCard} from './coffee';
import {FlatwhiteHomeCard} from './home';
import {FlatwhiteTeslaCard} from './tesla';
import {FlatwhiteVacuumCard} from './vacuum';
import {FlatwhiteTvCard} from './tv';
import {FlatwhiteDishwasherCard} from './dishwasher';
import {FlatwhiteWeatherCard} from './weather';
import {FlatwhitePrinterCard} from './printer';
import {FlatwhiteNetworkCard} from './network';
import {FlatwhiteEnergyCard} from './energy';
import {FlatwhiteCameraCard} from './camera';
import {FlatwhiteDoorbellPopup} from './doorbell';
import {FlatwhiteHistoryPopup} from './history-popup';
if(!customElements.get('flatwhite-v2-coffee-card'))customElements.define('flatwhite-v2-coffee-card',FlatwhiteCoffeeCard);
// The home card creates the Tesla card with `new`, so the element must be defined before any home card builds.
if(!customElements.get('flatwhite-v2-tesla-card'))customElements.define('flatwhite-v2-tesla-card',FlatwhiteTeslaCard);
if(!customElements.get('flatwhite-v2-vacuum-card'))customElements.define('flatwhite-v2-vacuum-card',FlatwhiteVacuumCard);
if(!customElements.get('flatwhite-v2-tv-card'))customElements.define('flatwhite-v2-tv-card',FlatwhiteTvCard);
if(!customElements.get('flatwhite-v2-dishwasher-card'))customElements.define('flatwhite-v2-dishwasher-card',FlatwhiteDishwasherCard);
if(!customElements.get('flatwhite-v2-printer-card'))customElements.define('flatwhite-v2-printer-card',FlatwhitePrinterCard);
if(!customElements.get('flatwhite-v2-network-card'))customElements.define('flatwhite-v2-network-card',FlatwhiteNetworkCard);
if(!customElements.get('flatwhite-v2-energy-card'))customElements.define('flatwhite-v2-energy-card',FlatwhiteEnergyCard);
if(!customElements.get('flatwhite-v2-camera-card'))customElements.define('flatwhite-v2-camera-card',FlatwhiteCameraCard);
if(!customElements.get('flatwhite-v2-weather-card'))customElements.define('flatwhite-v2-weather-card',FlatwhiteWeatherCard);
if(!customElements.get('flatwhite-v2-doorbell-popup'))customElements.define('flatwhite-v2-doorbell-popup',FlatwhiteDoorbellPopup);
if(!customElements.get('flatwhite-v2-history-popup'))customElements.define('flatwhite-v2-history-popup',FlatwhiteHistoryPopup);
if(!customElements.get('flatwhite-v2-home-card'))customElements.define('flatwhite-v2-home-card',FlatwhiteHomeCard);
const registry=(window as any).customCards||((window as any).customCards=[]);
if(!registry.some((c:any)=>c.type==='flatwhite-v2-coffee-card'))registry.push({type:'flatwhite-v2-coffee-card',name:'La Marzocco',description:'Micra, original Mini and Mini R. Real finishes and machine controls.',preview:true});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-tesla-card'))registry.push({type:'flatwhite-v2-tesla-card',name:'Tesla',description:'Battery, range, charging, lock, sentry, climate and quick actions for a Tesla Fleet car.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-vacuum-card'))registry.push({type:'flatwhite-v2-vacuum-card',name:'Robot vacuum',description:'Live map, rooms, start / pause / dock and cleaning mode for Dreame and Mova vacuums.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-tv-card'))registry.push({type:'flatwhite-v2-tv-card',name:'TV',description:'Your TV showing today\'s daily illustration, with power, volume, apps and sources.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-dishwasher-card'))registry.push({type:'flatwhite-v2-dishwasher-card',name:'Dishwasher',description:'Progress, finish time, programs, options, start and stop for Home Connect dishwashers.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-printer-card'))registry.push({type:'flatwhite-v2-printer-card',name:'3D printer',description:'Progress, camera, temperatures and AMS filament for Bambu Lab printers.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-network-card'))registry.push({type:'flatwhite-v2-network-card',name:'Network',description:'Internet status, speed test and Tailscale devices.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-energy-card'))registry.push({type:'flatwhite-v2-energy-card',name:'Electricity',description:'Your meter\'s latest day, hour by hour by rate, the week and the month.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-camera-card'))registry.push({type:'flatwhite-v2-camera-card',name:'Camera',description:'A calm live view; for Tapo cameras also privacy, pan / tilt, saved positions and what to detect.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-weather-card'))registry.push({type:'flatwhite-v2-weather-card',name:'Weather',description:'Now, the next hours and the week as temperature-range bars.',preview:false});
if(!registry.some((c:any)=>c.type==='flatwhite-v2-home-card'))registry.push({type:'flatwhite-v2-home-card',name:'Flatwhite Home',description:'A personal Home Assistant dashboard with rooms, lights, listening and coffee.',preview:false});

// Optional manual language override: window.flatwhiteSetLanguage('fr'|'en'|'auto').
const descriptions = registry.filter((c: any) => c.type?.startsWith('flatwhite-')).map((c: any) => ({ card: c, name: c.name, description: c.description }));
const translateDescriptions = () => {
  for (const { card, name, description } of descriptions) {
    if (name) card.name = t(name);
    if (description) card.description = t(description);
  }
};
translateDescriptions();
onLanguageChange(translateDescriptions);
installLanguageControl();
