// Ambient fictional characters, schedule and activity timing.
export function pathfind(start,end,W,H,pass){
 const k=(x,z)=>z*W+x, startKey=k(...start), endKey=k(...end);
 if(!pass(...start)||!pass(...end))return [];
 const q=[startKey],prev=new Map([[startKey,-1]]);
 for(let i=0;i<q.length;i++){const a=q[i],x=a%W,z=Math.floor(a/W);if(a===endKey){const path=[];for(let p=a;p!==startKey;p=prev.get(p))path.unshift([p%W,Math.floor(p/W)]);return path}
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,nz=z+dz,b=k(nx,nz);if(nx<0||nx>=W||nz<0||nz>=H||prev.has(b)||!pass(nx,nz))continue;prev.set(b,a);q.push(b)}}
 return [];
}
export function activityDuration(id){return {rest:1.5,meal:1.5,study:2.5,train:2.5,work:3}[id]||0}
export function level(xp){return 1+Math.floor(Math.max(0,xp)/100)}
export function dayInfo(seconds){const day=1+Math.floor(seconds/315),phase=Math.floor(seconds/45)%7;return {day,phase,night:phase===6}}
export function ambientGoal(phase,i,home){
 const spots=[[[16,3],[14,5],[19,5]],[[25,5],[24,6],[27,5]],[[16,20],[15,19],[19,19]],[[16,3],[14,5],[19,5]],[[6,16],[8,17],[5,18]],[[26,19],[27,18],[25,19]],[home]];
 const list=spots[phase]||[home];return list[i%list.length]
}
