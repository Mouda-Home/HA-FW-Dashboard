import {expect,test} from 'bun:test';
import {trackPosition} from '../src/track-time';
const now=Date.parse('2026-12-31T15:00:00Z');
const song=(state:string,a:any={})=>({entity_id:'media_player.a',state,attributes:{media_duration:200,media_position:50,media_position_updated_at:'2026-12-31T14:59:30Z',...a}});
test('a playing song moves on from the last known position, and never past its end',()=>{
  expect(trackPosition(song('playing'),now)).toEqual({at:80,length:200});
  expect(trackPosition(song('playing',{media_position:190}),now)?.at).toBe(200);
});
test('a paused song stands still',()=>expect(trackPosition(song('paused'),now)?.at).toBe(50));
test('no length or position, no bar',()=>{for(const a of [{media_duration:undefined},{media_position:undefined},{media_position:null}])expect(trackPosition(song('playing',a),now)).toBeUndefined();});
