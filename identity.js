// Cosmetic identity and fictional daily community events.
export const skins=[0xe6bc9a,0xc89068,0x95684c,0xf0d0b1];
export const outfits=[0xe17b45,0xd4a74f,0x9a6db3,0x559d9b];
export const hairColors=[0x302a28,0x744a31,0xc7a05f,0x222936];
export function identity(raw){const index=(x,a)=>Number.isInteger(x)&&x>=0&&x<a.length?x:0;return {name:typeof raw?.name==='string'?raw.name.trim().slice(0,20)||'Recluso #001':'Recluso #001',skin:index(raw?.skin,skins),outfit:index(raw?.outfit,outfits),hair:index(raw?.hair,hairColors)}}
const events=[{name:'Clube de leitura',activity:'study',desc:'Estuda na biblioteca para receber o bónus.'},{name:'Dia de desporto',activity:'train',desc:'Treina no pátio para receber o bónus.'},{name:'Turno extra',activity:'work',desc:'Trabalha na lavandaria para receber o bónus.'}];
export function dailyEvent(day){return events[(Math.max(1,Math.floor(day))-1)%events.length]}
export function eventState(raw){return {lastRewardDay:Number.isSafeInteger(raw?.lastRewardDay)&&raw.lastRewardDay>=0?raw.lastRewardDay:0}}
export function awardEvent(state,p,day,activity,before){const e=dailyEvent(day);if(state.lastRewardDay>=day||activity!==e.activity||p.activities<=before)return false;state.lastRewardDay=day;p.cash+=12;p.xp+=25;return true}
export function activityHint(id){return {rest:'Recupera energia',meal:'Recupera saciedade',study:'Inteligência + livro',train:'Aumenta força',work:'Dinheiro + tecido',shop:'Comprar objetos'}[id]||''}
