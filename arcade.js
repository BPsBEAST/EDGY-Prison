// Standalone arcade challenges: no external dependencies.
export const missions={
 A:{name:'Ritmo do refeitório',place:'Refeitório',title:'Memória visual',intro:'Repete a sequência de símbolos.',sequence:['▲','●','■'],choices:['●','■','▲','◆']},
 B:{name:'Desafio do pátio',place:'Pátio',title:'Reflexos',intro:'Carrega quando o marcador estiver na zona verde.'},
 C:{name:'Partida na sala de recreio',place:'Recreio',title:'Lógica',intro:'Completa a sequência: 2, 4, 8, 16, ?',choices:['18','24','32','64'],answer:'32'},
 E:{name:'Liberdade',place:'Corredor central',title:'Final'}
};
export function openChallenge(id,onWin,onClose){
 const m=missions[id], overlay=document.getElementById('challenge'), body=document.getElementById('challenge-body'), title=document.getElementById('challenge-title'),status=document.getElementById('challenge-status');let stopped=false,timer=null,progress=0;
 title.textContent=m.title;status.textContent=m.intro;body.replaceChildren();overlay.hidden=false;
 const finish=(win)=>{if(stopped)return;stopped=true;if(timer)clearInterval(timer);overlay.hidden=true;body.replaceChildren();document.getElementById('challenge-close').onclick=null;win?onWin():onClose()};
 document.getElementById('challenge-close').onclick=()=>finish(false);
 function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;body.append(b);return b}
 if(id==='A'){const sequence=document.createElement('div');sequence.className='sequence';sequence.textContent=m.sequence.join('  ');body.append(sequence);const choices=m.choices.map(c=>button(c,()=>{if(c===m.sequence[progress]){progress++;status.textContent='Corretos: '+progress+'/3';if(progress===3)finish(true)}else{progress=0;status.textContent='Experimenta outra vez. A sequência é a mesma.'}}));choices.forEach(b=>b.disabled=true);let wait=2;status.textContent='Memoriza os símbolos ('+wait+' s)';timer=setInterval(()=>{if(--wait>0){status.textContent='Memoriza os símbolos ('+wait+' s)';return}clearInterval(timer);timer=null;sequence.textContent='?  ?  ?';choices.forEach(b=>b.disabled=false);status.textContent=m.intro},1000)}
 else if(id==='B'){const rail=document.createElement('div');rail.className='reaction-rail';rail.innerHTML='<i class="reaction-zone"></i><b class="reaction-dot"></b>';body.append(rail);const dot=rail.lastElementChild;let phase=0,score=0;timer=setInterval(()=>{phase=(phase+0.014)%2;dot.style.left=(phase<=1?phase:2-phase)*100+'%'},16);button('AGORA!',()=>{const p=phase<=1?phase:2-phase;if(p>=.35&&p<=.65){score++;status.textContent='Boa! '+score+'/2';if(score===2)finish(true)}else status.textContent='Quase! Tenta novamente.'})}
 else if(id==='C'){for(const c of m.choices)button(c,()=>{if(c===m.answer)finish(true);else status.textContent='Ainda não. Repara no padrão.'})}
 else finish(false);
}
export function drawMinimap(canvas,map,W,H,player,targets,found){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,scale=Math.min(w/W,h/H),ox=(w-W*scale)/2,oy=(h-H*scale)/2;
 ctx.fillStyle='#111923';ctx.fillRect(0,0,w,h);
 for(let z=0;z<H;z++)for(let x=0;x<W;x++){ctx.fillStyle=map[z][x]==='#'?'#77818d':'#344150';ctx.fillRect(ox+x*scale,oy+z*scale,scale-.35,scale-.35)}
 for(const [id,p] of Object.entries(targets)){if(found.includes(id))continue;ctx.fillStyle=id==='E'?'#6ce0ab':['leo','max','rui'].includes(id)?'#f7ce7c':['A','B','C'].includes(id)?'#ee92be':'#78cad8';ctx.beginPath();ctx.arc(ox+(p[0]+.5)*scale,oy+(p[1]+.5)*scale,scale*.65,0,Math.PI*2);ctx.fill()}
 ctx.fillStyle='#fff0c8';ctx.beginPath();ctx.arc(ox+(player[0]+.5)*scale,oy+(player[1]+.5)*scale,scale*.72,0,Math.PI*2);ctx.fill();
}
