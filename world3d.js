// Fictional game environment; architecture and scenery separate from gameplay.
export const W=31,H=23,T=2.2;
export const zones=[['BLOCO A','cell',1,1,9,8],['REFEITÓRIO','dining',11,1,9,8],['BIBLIOTECA','library',21,1,9,8],['PÁTIO','yard',1,12,10,10],['ENFERMARIA','medical',12,12,8,5],['LAVANDARIA','laundry',12,18,8,4],['RECREIO','rec',21,12,9,10]].map(([name,type,x,z,w,h])=>({name,type,x,z,w,h}));
const rows=Array.from({length:H},(_,z)=>Array.from({length:W},(_,x)=>x===0||z===0||x===W-1||z===H-1?'#':'.'));
for(const [x,a,b] of [[10,1,7],[20,1,7],[11,13,20],[20,13,20]])for(let z=a;z<=b;z++)rows[z][x]='#';
for(let x=1;x<30;x++)if(![2,3,7,8,14,15,24,25,28,29].includes(x))rows[9][x]='#';
for(let x=1;x<30;x++)if(![4,5,8,9,15,16,24,25,28,29].includes(x))rows[11][x]='#';
for(let x=12;x<20;x++)if(x!==15&&x!==16)rows[17][x]='#';
for(const x of [3,6])for(let z=1;z<=3;z++)rows[z][x]='#';
for(const [x,z,c] of [[2,3,'S'],[18,7,'A'],[9,20,'B'],[28,20,'C'],[19,10,'E']])rows[z][x]=c;
export const map=rows.map(r=>r.join(''));
export const props=[
[1,1,'bed'],[4,1,'bed'],[7,1,'bed'],[1,5,'bed'],[4,5,'bed'],[7,5,'bed'],[2,1,'sink'],[5,1,'sink'],[8,1,'sink'],
[12,1,'counter'],[13,1,'counter'],[14,1,'counter'],[17,1,'fridge'],[18,1,'fridge'],[12,4,'table'],[15,4,'table'],[18,4,'table'],[12,7,'table'],[15,7,'table'],
[22,1,'shelf'],[24,1,'shelf'],[26,1,'shelf'],[28,1,'shelf'],[23,4,'desk'],[26,4,'desk'],[28,7,'desk'],
[2,13,'bench'],[2,16,'bench'],[2,19,'bench'],[10,14,'bench'],[10,17,'bench'],[5,13,'plant'],[8,13,'plant'],
[12,13,'medicalbed'],[12,15,'medicalbed'],[18,12,'cabinet'],[18,14,'sink'],[18,16,'desk'],
[12,18,'washer'],[13,18,'washer'],[17,18,'washer'],[18,18,'washer'],[13,21,'counter'],[18,21,'counter'],
[22,13,'sofa'],[26,13,'sofa'],[29,13,'cabinet'],[24,16,'pool'],[28,16,'desk'],[23,20,'table']
];
export function zoneAt(x,z){return zones.find(q=>x>=q.x&&x<q.x+q.w&&z>=q.z&&z<q.z+q.h)}
export function buildWorld(THREE,scene,center){
const palette={cell:0x536574,dining:0x9a8b72,library:0x756b5a,yard:0x657961,medical:0x7d9a98,laundry:0x65778a,rec:0x70647e,corridor:0x505c67};
const cube=new THREE.BoxGeometry(1,1,1),sphere=new THREE.SphereGeometry(1,10,8),cyl=new THREE.CylinderGeometry(1,1,1,16),batches=new Map(),tmp=new THREE.Object3D();
function part(geo,col,x,y,z,a,b,c,shadow=true,rot=0){const key=geo.uuid+':'+col+':'+shadow;let batch=batches.get(key);if(!batch){batch={geo,col,shadow,matrices:[]};batches.set(key,batch)}tmp.position.set(x,y,z);tmp.rotation.set(rot,0,0);tmp.scale.set(a,b,c);tmp.updateMatrix();batch.matrices.push(tmp.matrix.clone())}
const box=(col,x,y,z,a,b,c,shadow=true)=>part(cube,col,x,y,z,a,b,c,shadow);
box(0x26323b,0,-.38,0,W*T+1,.55,H*T+1,false);box(0x141d25,0,-.75,0,W*T+12,.12,H*T+12,false);
for(let z=0;z<H;z++)for(let x=0;x<W;x++){const p=center(x,z),type=zoneAt(x,z)?.type||'corridor',col=palette[type],shade=new THREE.Color(col).multiplyScalar(.94+((x*13+z*17)%7)*.018).getHex();box(shade,p.x,-.075,p.z,T-.025,.15,T-.025,false);if(map[z][x]==='#'){box(0x74828c,p.x,.83,p.z,T,1.66,T);box(0xb7c0c2,p.x,1.69,p.z,T,.10,T);box(0x394751,p.x,.13,p.z,T+.015,.25,T+.015);if((x+z)%3===0)box(0x64727a,p.x,.82,p.z,T+.01,.10,T+.01)}}
for(const [x,z,k] of props){const p=center(x,z),X=p.x,Z=p.z,b=(c,a,y,d,w,h,l)=>box(c,X+a,y,Z+d,w,h,l),r=(c,a,y,d,w,h,l,rot=0)=>part(cyl,c,X+a,y,Z+d,w,h,l,true,rot),s=(c,a,y,d,w,h,l)=>part(sphere,c,X+a,y,Z+d,w,h,l);
if(k==='bed'||k==='medicalbed'){for(const a of [-.47,.47])for(const d of [-.74,.74])b(0x35434d,a,.19,d,.11,.38,.11);b(0x40525c,0,.4,0,1.24,.15,1.8);b(0xe0ded4,0,.54,0,1.18,.18,1.75);b(k==='medicalbed'?0x70b6ae:0x7794ad,0,.66,.28,1.12,.10,1.10);b(0xf1f0e5,0,.67,-.56,.86,.15,.42);b(0x3c4b57,0,.64,-.88,1.25,.62,.09)}
else if(k==='sink'){b(0xa6b8bf,0,.41,.25,.60,.82,.62);b(0xe4e7df,0,.86,.17,.93,.16,.82);b(0x71848f,0,.951,.17,.54,.035,.40);r(0xa9bbc4,0,1.02,-.10,.04,.22,.04)}
else if(['table','desk','pool'].includes(k)){for(const a of [-.55,.55])for(const d of [-.40,.40])b(0x34424b,a,.36,d,.11,.72,.11);b(k==='pool'?0x386f59:k==='desk'?0x9a7652:0xb5a98b,0,.77,0,1.52,.13,1.05);if(k==='pool'){for(const a of [-.76,.76])b(0x69482f,a,.85,0,.10,.10,1.15);for(const d of [-.52,.52])b(0x69482f,0,.85,d,1.52,.10,.09);for(let n=0;n<5;n++)s([0xd6c45f,0xb85749,0xeee9da][n%3],-.25+n*.10,.87,.03,.045,.045,.045)}else if(k==='desk'){b(0x45535d,0,.42,.76,.62,.12,.58);b(0x45535d,0,.69,1.02,.62,.55,.09);b(0xe0d6b7,.25,.86,0,.38,.04,.29)}else{for(const d of [-.78,.78]){b(0x465b68,0,.40,d,1.38,.13,.27);for(const a of [-.50,.50])b(0x35434d,a,.18,d,.10,.36,.10)}for(const a of [-.42,.42]){b(0x84949c,a,.86,.10,.34,.03,.24);r(0xe0e2d7,a,.90,.10,.11,.04,.11)}}}
else if(['shelf','cabinet','fridge'].includes(k)){b(k==='shelf'?0x83684d:0x82949c,0,.79,0,1.50,1.58,.65);if(k==='shelf'){for(let l=0;l<3;l++){b(0xb3936b,0,.29+l*.46,.18,1.40,.07,.45);for(let n=0;n<6;n++)b([0x6d8990,0x9d6754,0xb7aa75,0x66765d][(n+l)%4],-.54+n*.20,.45+l*.46,.31,.14,.27,.15)}}else for(const a of [-.37,.37]){b(0xa5b3b8,a,.83,.34,.67,1.40,.055);b(0x465760,a+.18,.83,.40,.05,.22,.08)}}
else if(k==='washer'){b(0xaab8be,0,.54,0,1.17,1.08,1.05);b(0x586d78,0,.91,.54,1.04,.12,.04);r(0x344957,0,.53,.57,.34,.09,.34,Math.PI/2)}
else if(k==='sofa'){b(0x546a79,0,.28,0,1.75,.48,.76);b(0x758795,0,.55,0,1.60,.14,.67);b(0x607583,0,.75,-.38,1.75,.58,.18);for(const a of [-.84,.84])b(0x607583,a,.59,0,.14,.45,.82)}
else if(k==='plant'){b(0x706459,0,.22,0,1.08,.44,1.08);b(0x463d32,0,.46,0,.92,.05,.92);for(let n=0;n<5;n++)s(0x5b8258,Math.sin(n*2.4)*.25,.78,Math.cos(n*2.4)*.25,.25,.37,.25)}
else if(k==='bench'){for(const a of [-.56,.56])b(0x3f5158,a,.23,0,.13,.46,.49);b(0x9c7951,0,.5,0,1.65,.14,.49);b(0x9c7951,0,.82,-.24,1.65,.25,.09)}
else{b(0x566774,0,.44,0,1.7,.88,.79);b(0xb6c1c1,0,.92,0,1.78,.12,.87);for(const a of [-.45,.45])b(0x374852,a,.51,.41,.66,.60,.045)}}
const y=center(6,17);box(0x405e4e,y.x,.008,y.z,9.3,.018,10.8,false);for(const a of [-4.5,4.5])box(0xc9d4c3,y.x+a,.025,y.z,.065,.025,10.5,false);for(const d of [-5.2,0,5.2])box(0xc9d4c3,y.x,.025,y.z+d,9,.025,.065,false);
const circle=new THREE.Mesh(new THREE.TorusGeometry(1.3,.035,6,36),new THREE.MeshStandardMaterial({color:0xc9d4c3}));circle.rotation.x=-Math.PI/2;circle.position.set(y.x,.035,y.z);scene.add(circle);
for(const q of zones){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=96;const ctx=canvas.getContext('2d');ctx.fillStyle='#18212bdc';ctx.fillRect(0,0,512,96);ctx.strokeStyle='#b9c9d1';ctx.lineWidth=3;ctx.strokeRect(4,4,504,88);ctx.fillStyle='#e2e8e9';ctx.font='bold 34px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(q.name,256,49);const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(4.5,.84),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;const p=center(q.x+(q.w-1)/2,q.z+(q.type==='cell'?3:1.9));m.position.set(p.x,.047,p.z);scene.add(m)}
for(const b of batches.values()){const mesh=new THREE.InstancedMesh(b.geo,new THREE.MeshStandardMaterial({color:b.col,roughness:.85}),b.matrices.length);b.matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=b.shadow;mesh.receiveShadow=true;mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();scene.add(mesh)}
}
