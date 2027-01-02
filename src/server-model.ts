import {LiveModel} from './live-model';

export type ServerLevel='ok'|'backup'|'down'|'unsure';
export interface ServerLook {/** Some monitor has a reading. */on:boolean;level:ServerLevel;/** Each app's state, in the card's order. */apps:string[];/** What the Ethernet monitor says. */link:string;/** The backup Wi-Fi carries the server. */wifi:boolean;/** The processor's, 0 to 1: the busier, the faster the heartbeat. */load:number;}
interface Server3D {draw(canvas:HTMLCanvasElement,state:Omit<ServerLook,'load'>&{light:boolean},width:number,time:number):void;}

const FLAT=`<svg class="server-flat" viewBox="0 0 364 260" aria-hidden="true"><path d="M74 24 244 6l14 124L92 164z" fill="#17191c"/><path d="m80 31 158-17 12 108L97 153z" fill="#0d151d"/><path d="m92 164 166-34 78 52-206 56z" fill="#4a5055"/><path d="m104 168 150-30 42 27-166 36z" fill="#1a1d20"/></svg>`;

export class ServerModel extends LiveModel<ServerLook,Server3D> {
  private beat=0;private before=0;
  constructor(motion=true){super('Server3D',{box:'server-model',canvas:'server-3d'},FLAT,motion);}
  protected draw(scene:Server3D,canvas:HTMLCanvasElement,look:ServerLook&{light:boolean},seconds?:number){
    /* Added up, so a change of speed doesn't make the line jump. */
    if(seconds!==undefined){this.beat+=Math.max(0,seconds-this.before)*(.7+.9*look.load);this.before=seconds;}
    const {load:_,...still}=look;scene.draw(canvas,still,784,seconds===undefined?-1:this.beat);
  }
}
