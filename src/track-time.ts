import {el,setStyleProp,setText,type Entity} from './types';

const clock=(s:number)=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
/** Seconds into the song now: Home Assistant only says where it was at the last update. */
export function trackPosition(e:Entity,now=Date.now()){
  const a=e.attributes,length=Number(a.media_duration),at=Number(a.media_position);if(a.media_position===undefined||a.media_position===null||!(length>0)||!(at>=0))return undefined;
  const since=e.state==='playing'?(now-new Date(a.media_position_updated_at).getTime())/1000:0;
  return {at:Math.min(length,at+(since>0?since:0)),length};
}

/** How far the song is. It counts on by itself while the song plays and the page is open; hidden when the player doesn't say. */
export class TrackTime {
  readonly element=el('div','track-time');
  private from=el('span');private to=el('span');private fill=el('i');private entity?:Entity;private timer=0;
  constructor(){const bar=el('div','track-bar');bar.append(this.fill);this.element.append(this.from,bar,this.to);this.element.setAttribute('aria-hidden','true');this.element.hidden=true;}
  update(entity?:Entity){this.entity=entity;this.draw();if(!this.timer&&this.running())this.timer=window.setInterval(()=>{if(!this.running()){clearInterval(this.timer);this.timer=0;return;}if(!document.hidden)this.draw();},1000);}
  private running(){return this.element.isConnected&&this.entity?.state==='playing'&&!this.element.hidden;}
  private draw(){const p=this.entity&&trackPosition(this.entity);this.element.hidden=!p;if(!p)return;setText(this.from,clock(p.at));setText(this.to,clock(p.length));setStyleProp(this.fill,'width',`${(p.at/p.length*100).toFixed(1)}%`);}
}
