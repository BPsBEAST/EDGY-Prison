// Sandbox progression: all items and rewards are fictional in-game abstractions.
export const items={book:'Livro',snack:'Lanche',cloth:'Tecido',dye:'Tinta',badge:'Emblema personalizado',ticket:'Ficha de recreio',journal:'Diário ilustrado',kit:'Kit de desporto'};
export const people=[
 {id:'leo',name:'Léo',x:3,z:3,role:'Recluso',task:'Traz-me um livro da biblioteca.',item:'book',reward:20},
 {id:'max',name:'Max',x:8,z:17,role:'Recluso',task:'Preciso de um emblema para a equipa.',item:'badge',reward:35},
 {id:'rui',name:'Rui',x:26,z:19,role:'Recluso',task:'Traz-me uma ficha de recreio.',item:'ticket',reward:25}
];
// Léo stands in a free cell-area tile, not a wall.
people[0].x=2;people[0].z=4;
export const stations=[
 {id:'rest',name:'Descansar',x:2,z:3,zone:'Bloco A'},
 {id:'meal',name:'Comer',x:17,z:3,zone:'Refeitório'},
 {id:'study',name:'Estudar',x:25,z:5,zone:'Biblioteca'},
 {id:'train',name:'Treinar',x:6,z:17,zone:'Pátio'},
 {id:'work',name:'Trabalhar',x:16,z:20,zone:'Lavandaria'},
 {id:'shop',name:'Loja',x:27,z:18,zone:'Recreio'}
];
export const schedule=[['07:00','Pequeno-almoço'],['09:00','Tempo livre'],['11:00','Trabalho'],['13:00','Almoço'],['15:00','Exercício'],['18:00','Recreio'],['21:00','Descanso']];
export function routine(seconds){return schedule[Math.floor(seconds/45)%schedule.length]}
export function profile(){return {cash:10,xp:0,energy:100,hunger:100,strength:1,intellect:1,reputation:0,inventory:{},quests:{},activities:0}}
export function normalize(raw){const p=profile();if(!raw||typeof raw!=='object')return p;for(const k of ['cash','xp','energy','hunger','strength','intellect','reputation','activities'])if(Number.isFinite(raw[k])&&raw[k]>=0)p[k]=Math.min(k==='energy'||k==='hunger'?100:100000,raw[k]);for(const k of Object.keys(items))if(Number.isInteger(raw.inventory?.[k])&&raw.inventory[k]>0)p.inventory[k]=Math.min(99,raw.inventory[k]);for(const n of people)if(['active','done'].includes(raw.quests?.[n.id]))p.quests[n.id]=raw.quests[n.id];return p}
const cap=(n)=>Math.max(0,Math.min(100,n));const add=(p,k,n=1)=>p.inventory[k]=Math.min(99,(p.inventory[k]||0)+n);
export function use(p,k){if(k!=='snack'||!p.inventory.snack)return 'Este objeto não é consumível.';if(p.hunger>=100)return 'Já estás saciado.';p.inventory.snack--;p.hunger=cap(p.hunger+30);return 'Lanche consumido. +30 saciedade.'}
export function activity(p,id){if(id==='rest'){p.energy=100;return 'Energia recuperada.'}if(id==='meal'){p.hunger=100;return 'Refeição concluída.'}if(!['study','train','work'].includes(id))return 'Atividade indisponível.';if(p.energy<12||p.hunger<8)return 'Precisas de descansar ou comer.';if((id==='study'&&(p.inventory.book||0)>=99)||(id==='work'&&(p.inventory.cloth||0)>=99))return 'Inventário cheio para esta atividade.';p.energy-=12;p.hunger-=8;p.activities++;p.xp+=15;if(id==='study'){p.intellect++;add(p,'book');return '+1 inteligência · +1 livro · +15 XP'}if(id==='train'){p.strength++;return '+1 força · +15 XP'}p.cash+=8;add(p,'cloth');return '+8 € · +1 tecido · +15 XP'}
export function buy(p,k){const price={snack:4,dye:6,ticket:10}[k];if(!price)return 'Objeto indisponível.';if(p.cash<price)return 'Dinheiro insuficiente.';if((p.inventory[k]||0)>=99)return 'Já tens o máximo deste objeto.';p.cash-=price;add(p,k);return 'Compraste '+items[k]+'.'}
export function craft(p){if((p.inventory.badge||0)>=99)return 'Já tens o máximo de emblemas.';if(!p.inventory.cloth||!p.inventory.dye)return 'Precisas de tecido e tinta.';p.inventory.cloth--;p.inventory.dye--;add(p,'badge');p.xp+=10;return 'Emblema criado! +10 XP'}
export function talk(p,id){const n=people.find(n=>n.id===id);if(!n)return 'Olá!';if(p.quests[id]==='done')return 'Obrigado pela ajuda!';if(!p.quests[id]){p.quests[id]='active';return n.task+' Recompensa: '+n.reward+' €.'}if(!p.inventory[n.item])return n.task;p.inventory[n.item]--;p.quests[id]='done';p.cash+=n.reward;p.reputation+=10;p.xp+=50;return 'Pedido concluído! +'+n.reward+' € · +10 reputação · +50 XP'}
export function canFinish(p){return people.every(n=>p.quests[n.id]==='done')&&p.reputation>=30}
