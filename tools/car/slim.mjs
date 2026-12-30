// Simplifies the source model: node tools/car/slim.mjs .5 dist/accord.glb original.glb
// Needs @gltf-transform/core, /extensions, /functions and meshoptimizer.
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {weld,simplifyPrimitive,prune,dedup,meshopt} from '@gltf-transform/functions';import {MeshoptSimplifier,MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
await MeshoptSimplifier.ready;await MeshoptEncoder.ready;await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
const d=await io.read(process.argv[4]);const R=+process.argv[2]||.5,OUT=process.argv[3];
const drop=/Stitches|Buttons|Bittons|Pedals|Belt|Interior_Mirror|Interior Mirror|Interior Light|Grid|Grill|SW Metal|SW Plastic|SW Buttons|Pads|Caliper|Rim Logo|Interior Metal|Interior Dark|Interior Texture|Door Lock|Seats Leather 2|Wheel .. Metal|Interior Plastic 2/;
let before=0;const count=()=>{let n=0;for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives())n+=p.getIndices().getCount()/3;return n;};before=count();
const vis=/Body|Door .. Body|Headlight|Tail|Window|Plastic_20|Front|Rear/;
for(const n of d.getRoot().listNodes()){const nm=n.getName();if(/^Car /.test(nm)&&!/_0_\d+$/.test(nm)&&drop.test(nm))n.traverse(c=>c.getMesh()&&c.setMesh(null));}
await d.transform(prune(),weld());
for(const n of d.getRoot().listNodes()){const m=n.getMesh();if(!m)continue;let q=n,nm='';while(q){if(/^Car /.test(q.getName())&&!/_0_\d+$/.test(q.getName())){nm=q.getName();break;}q=q.getParentNode();}
 const inner=/Seat|Interior|SW|Rubbers|Bottom|Belt/.test(nm),paint=/Body/.test(nm),rim=/Rim Black|Tire|Rim/.test(nm);
 const err=(inner?.02:rim?.012:paint?.006:.004)*R*2,ratio=inner?.06:rim?.08:paint?.42:.12;
 for(const p of m.listPrimitives()){const P=p.getAttribute('POSITION').getArray(),N=p.getAttribute('NORMAL').getArray(),I=new Uint32Array(p.getIndices().getArray());
  const [o]=MeshoptSimplifier.simplifyWithAttributes(I,P,3,N,3,paint?[1,1,1]:[.3,.3,.3],null,Math.floor(I.length*ratio/3)*3,err,['Prune'].slice(0,paint?0:0));p.setIndices(d.createAccessor().setType('SCALAR').setArray(o).setBuffer(d.getRoot().listBuffers()[0]));}}
await d.transform(prune(),dedup());const after=count();await d.transform(meshopt({encoder:MeshoptEncoder,level:'high'}));await io.write(OUT,d);console.log(before,'->',after);
