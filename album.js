{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const espera=ms=>new Promise(r=>setTimeout(r,calmo?0:ms));

/* ---------- textos fáceis de mudar ---------- */
const INICIO=new Date(2026,5,28);
const MOTIVOS=[
 'Seu cheiro do Lovely fica na minha mente.',
 'Seus olhos são as coisas que eu mais quero ver no dia.',
 'Seu cabelo encaracolado continua aparecendo nos meus sonhos.',
 'Seu jeitinho fofo é o mais doce que eu já conheci.',
 'Amo ter você como minha única e melhor amiga.',
 'Seu carinho é o meu melhor presente.',
 'Ter você na minha vida melhorou meu ano.',
 'Você é minha motivação.',
 'Você me imitando com “vida, vidinha” me faz rir toda vez.',
 'Seu biquinho nas fotos me desmonta.',
 'Seu sorriso de olhos fechados quando eu te beijo é minha cena favorita.',
 'Até fazer máscara facial vira programa bom com você.',
 'Sua voz é o som mais doce do meu dia.',
 'Uma chamada de vídeo com você vale mais do que dormir cedo.',
 'Você faz careta comigo sem vergonha nenhuma.',
 'Um chá com você já vira um encontro inesquecível.',
 'Toda novidade só fica completa depois que eu te conto.',
 'Você me conhece melhor do que ninguém.',
 'Com você eu posso ser eu mesmo.',
 'Seis meses passaram voando, e eu quero todos os próximos.'];

/* ---------- livro ---------- */
const livro=$('#livro'),pgs=$$('.pg'),N=pgs.length,L=N/2,folhas=[];
for(let i=0;i<L;i++){const f=document.createElement('div');f.className='folhaL';pgs[2*i+1].classList.add('v');f.append(pgs[2*i],pgs[2*i+1]);livro.append(f);folhas.push(f)}
[0,1,N-1].forEach(i=>pgs[i].classList.add('dura'));
{const c=document.createElement('div');c.className='contracapa';folhas[L-1].prepend(c)}
let cur=0,S=1,largo=false,virando=0;
const entrar={},visto=new Set();
const viradas=n=>Math.ceil(n/2);
function camera(){
  const w=innerWidth,h=innerHeight-72;largo=w>760&&w/h>1.15;
  S=Math.min((w-(largo?70:22))/(largo?812:406),(h-26)/656);
  const f=viradas(cur);let x=largo?(f===0?-200:f===L?200:0):(cur%2===0?-200:200);
  const ry=calmo?0:largo?0:(cur%2===0?-3:3);
  livro.style.transform=`scale(${S}) translateX(${x}px) rotateX(${calmo?0:3}deg) rotateY(${ry}deg)`;
}
function ativos(){const f=viradas(cur);return largo&&f>0&&f<L?[2*f-1,2*f]:[cur]}
function pinta(de){
  const f=viradas(cur),a=Math.min(f,de),b=Math.max(f,de);
  folhas.forEach((el,i)=>{const v=i<f;el.style.transform=`translateZ(${v?i:L-i}px) rotateY(${v?-180:0}deg)`;
    el.style.transitionDelay=Math.abs(f-de)>1&&i>=a&&i<b?`${(f>de?i-a:b-1-i)*70}ms`:'0ms';
    el.style.visibility=i===0||i===L-1||(i>=a-2&&i<=b+1)?'visible':'hidden'});
  const on=ativos();pgs.forEach((p,i)=>{p.classList.toggle('on',on.includes(i));p.inert=!on.includes(i)});
  $('#pgT').textContent=pgs[cur].dataset.t;$('#ant').disabled=cur===0;$('#prox').disabled=cur===N-1;
  const id=++virando;setTimeout(()=>{if(id!==virando)return;folhas.forEach((el,i)=>{el.style.visibility=i===0||i===L-1||(i>=f-1&&i<=f)?'visible':'hidden'});
    on.forEach(i=>{if(!visto.has(i)){visto.add(i);entrar[i]&&entrar[i]()}})},calmo?0:1000+Math.abs(f-de)*70);
}
function vai(n){
  n=Math.max(0,Math.min(N-1,n));if(n===cur)return;const de=viradas(cur);cur=n;
  if(viradas(n)!==de)som.vira();camera();pinta(de);musica();
}
function passo(d){
  if(!largo)return vai(cur+d);
  const f=viradas(cur)+d;if(f<0||f>L)return;vai(f===0?0:2*f-1);
}
$('#ant').onclick=()=>passo(-1);$('#prox').onclick=()=>cur===0?abre():passo(1);
$('#ind').onclick=()=>{liga();vai(2)};
$('#abrir').onclick=abre;$('#denovo').onclick=()=>vai(0);
function abre(){liga();vai(1)}
addEventListener('keydown',e=>{if(e.key==='ArrowRight')cur===0?abre():passo(1);if(e.key==='ArrowLeft')passo(-1)});
addEventListener('resize',()=>{const f=viradas(cur);camera();pinta(f)});
let sw=null;
$('#cena').addEventListener('pointerdown',e=>{sw=e.target.closest('[data-g],.peca,.pola')?null:[e.clientX,e.clientY]});
addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw[0],dy=e.clientY-sw[1];sw=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){arrastou=Date.now();if(dx<0)cur===0?abre():passo(1);else passo(-1)}});
let arrastou=0;addEventListener('click',e=>{if(Date.now()-arrastou<300){e.stopPropagation();e.preventDefault()}},true);
const local=(el,e)=>{const r=el.getBoundingClientRect();return[(e.clientX-r.left)/r.width*el.offsetWidth,(e.clientY-r.top)/r.height*el.offsetHeight]};
function arrasta(el,ini,move,fim){let a=null;
  el.addEventListener('pointerdown',e=>{if(ini&&ini(e)===false)return;a=[e.clientX,e.clientY];try{el.setPointerCapture(e.pointerId)}catch{}});
  el.addEventListener('pointermove',e=>{if(!a)return;move((e.clientX-a[0])/S,(e.clientY-a[1])/S,e)});
  const f=e=>{if(!a)return;const d=[(e.clientX-a[0])/S,(e.clientY-a[1])/S];a=null;fim&&fim(...d,e)};el.addEventListener('pointerup',f);el.addEventListener('pointercancel',f)}

/* ---------- músicas e sons ---------- */
const mA=$('#mAlbum'),mC=$('#mCarta');let ligada=false,querSom=true,ac=null;
function liga(){if(ligada)return;ligada=true;
  try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch{}
  mC.muted=true;mC.play().then(()=>{if(cur<13){mC.pause();mC.currentTime=0}mC.muted=false}).catch(()=>{mC.muted=false});musica()}
const fade=new Map();
function sobe(a,alvo){clearInterval(fade.get(a));if(alvo>0&&a.paused){a.volume=0;a.play().catch(()=>{})}
  fade.set(a,setInterval(()=>{const v=a.volume+Math.sign(alvo-a.volume)*.04,ok=Math.abs(alvo-a.volume)<=.05||(alvo===0&&a.volume>.99&&a._x);a._x=1;a.volume=ok?alvo:Math.max(0,Math.min(1,v));if(ok){clearInterval(fade.get(a));if(alvo===0)a.pause()}},50))}
function musica(){$('#som').setAttribute('aria-pressed',ligada&&querSom);if(!ligada)return;const fim=cur>=13;
  sobe(mA,querSom&&!fim?.7:0);if(fim&&mC.paused)mC.currentTime=0;sobe(mC,querSom&&fim?.8:0)}
$('#som').onclick=()=>{if(!ligada){liga();return}querSom=!querSom;musica()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){mA.pause();mC.pause()}else musica()});
function ruido(d,f,g){if(!ac||!querSom)return;const n=ac.sampleRate*d,b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
  const s=ac.createBufferSource(),q=ac.createBiquadFilter(),v=ac.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;v.gain.value=g;s.connect(q).connect(v).connect(ac.destination);s.start()}
function nota(fs,g=.09){if(!ac||!querSom)return;fs.forEach((f,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*.09;o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.01);v.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+1)})}
const som={vira:()=>ruido(.38,1800,.22),clique:()=>ruido(.05,2600,.5),papel:()=>ruido(.18,3200,.2),bem:()=>nota([523,659,784,1047]),plim:()=>nota([880,1175],.06)};

/* ---------- pétalas e corações ---------- */
if(!calmo)$('#petalas').innerHTML=Array.from({length:12},(_,i)=>`<i style="left:${i*9-10}vw;animation-duration:${13+i*7%11}s;animation-delay:-${i*3.7}s;scale:${.6+i%4*.22}"></i>`).join('');
const fx=$('#fx'),cx=fx.getContext('2d');let ps=[],roda=false;
function festa(el,n=34){if(calmo)return;const r=el.getBoundingClientRect(),d=Math.min(2,devicePixelRatio);fx.width=innerWidth*d;fx.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0);
  for(let i=0;i<n;i++){const a=Math.random()*6.28,v=2+Math.random()*7;ps.push({x:r.left+r.width/2,y:r.top+r.height/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,s:7+Math.random()*13,r:Math.random()*6,t:0,c:['#ff7fa6','#fbdbe6','#ffd79a','#d9588e'][i%4]})}
  if(!roda){roda=true;requestAnimationFrame(quadro)}}
const pc=new Path2D('M0 10C-18-2-10-14 0-6C10-14 18-2 0 10Z');
function quadro(){cx.clearRect(0,0,innerWidth,innerHeight);ps=ps.filter(p=>p.t++<95);for(const p of ps){p.x+=p.vx;p.y+=p.vy;p.vy+=.16;p.vx*=.985;p.r+=.04;cx.save();cx.translate(p.x,p.y);cx.rotate(Math.sin(p.r));cx.scale(p.s/14,p.s/14);cx.globalAlpha=Math.min(1,(95-p.t)/30);cx.fillStyle=p.c;cx.fill(pc);cx.restore()}
  if(ps.length)requestAnimationFrame(quadro);else roda=false}

/* ---------- sumário ---------- */
$('#sum').innerHTML=pgs.map((p,i)=>i>2&&i<14?`<li><button data-i="${i}">${p.dataset.t}<i></i><b>${i}</b></button></li>`:'').join('');
$('#sum').onclick=e=>{const b=e.target.closest('button');if(b)vai(+b.dataset.i)};

/* ---------- contador ---------- */
$('#estrelas').innerHTML=Array.from({length:60},(_,i)=>`<circle cx="${i*97%400}" cy="${i*61%400}" r="${.8+i%3*.6}" fill="#fff" style="animation-delay:-${i%7*.5}s"/>`).join('');
const pl=(n,a,b)=>`${n} ${n===1?a:b}`;
function conta(){const a=new Date();let m=(a.getFullYear()-INICIO.getFullYear())*12+a.getMonth()-INICIO.getMonth();
  let base=new Date(INICIO.getFullYear(),INICIO.getMonth()+m,28);if(base>a){m--;base=new Date(INICIO.getFullYear(),INICIO.getMonth()+m,28)}
  const dias=(x,y)=>Math.round((new Date(y.getFullYear(),y.getMonth(),y.getDate())-new Date(x.getFullYear(),x.getMonth(),x.getDate()))/864e5),d=dias(base,a);
  $('#cGrande').textContent=pl(m,'mês','meses')+(d?` e ${pl(d,'dia','dias')}`:'');
  $('#cRelogio').textContent=`${pl(a.getHours(),'hora','horas')}, ${pl(a.getMinutes(),'minuto','minutos')} e ${pl(a.getSeconds(),'segundo','segundos')}`;
  $('#cTotal').textContent=`${dias(INICIO,a)} dias com você`}
conta();setInterval(conta,1000);
$('#gatos').onclick=e=>{const g=$('#gatos');g.classList.add('am');festa(g,26);som.plim();clearTimeout(g._t);g._t=setTimeout(()=>g.classList.remove('am'),1800)};

/* ---------- cabine ---------- */
[1,2].forEach(k=>{$('#t'+k).innerHTML=[1,2,3,4].map(i=>`<img src="img/cabine${(k-1)*4+i}.jpg" alt="Foto da cabine" style="--i:${4-i}">`).join('')+`<p>${k===1?'Y & L':'seis meses'}</p>`});
let cabOc=false;
async function cabine(){if(cabOc)return;cabOc=true;const c=$('.cabine'),t=$$('.tira');t.forEach(x=>x.classList.remove('sai'));c.classList.add('fl');for(let i=0;i<3;i++){som.clique();await espera(340)}c.classList.remove('fl');t[0].offsetWidth;t.forEach(x=>x.classList.add('sai'));som.papel();await espera(3600);cabOc=false}
$('#tirar').onclick=cabine;entrar[4]=cabine;

/* ---------- cartas ---------- */
$('#cartas').innerHTML=[['J','cha','Nosso chá'],['Q','chamada','Nossa chamada de vídeo'],['K','criancas','Duas crianças abraçadas'],['A','lulu3','Lulu']].map(([l,f,a])=>`<button class="cartaB" aria-label="Virar a carta ${l}"><span class="fr"><img src="img/${f}.jpg" alt="${a}"><b>${l}<br>♥</b></span><span class="ve"><svg><use href="#orq"/></svg></span></button>`).join('');
$('#cartas').onclick=e=>{const c=e.target.closest('.cartaB');if(!c)return;c.classList.toggle('vi');som.papel();if($$('.cartaB.vi').length===4){$('#cartaMsg').textContent='Tirei a mão mais sortuda do mundo: você.';setTimeout(()=>{festa($('#cartas'));som.bem()},500)}};

/* ---------- pote ---------- */
const cores=['#f7b3a4','#f6cf8e','#c9b8ee','#a9dcc6','#f5a8c6','#a8d0ee'];let lidos=0,tot=0;
$('#papeis').innerHTML=MOTIVOS.map((_,i)=>{const x=34+i*47%118,y=258-Math.floor(i/4)*27-i%2*9;return`<rect x="${x}" y="${y}" width="40" height="17" rx="2" fill="${cores[i%6]}" stroke="#0001" transform="rotate(${i*53%90-45} ${x+20} ${y+8})"/>`}).join('');
function motivo(){const p=$('#pote');p.classList.remove('sac');p.offsetWidth;p.classList.add('sac');som.papel();const i=lidos%MOTIVOS.length;if(i===0)$$('#papeis rect').forEach(r=>r.style.opacity=1);
  lidos++;tot=Math.min(MOTIVOS.length,tot+1);const r=$$('#papeis rect');r[r.length-1-i].style.opacity=0;const b=$('#bilhete');b.hidden=true;b.style.setProperty('--cor',cores[i%6]);$('#bN').textContent=`Motivo ${i+1}`;$('#bT').textContent=MOTIVOS[i];$('#poteN').textContent=`${tot} de ${MOTIVOS.length} lidos`;$('#poteD').textContent='toque no pote para tirar outro';
  setTimeout(()=>{b.hidden=false},calmo?0:300);if(lidos===MOTIVOS.length)setTimeout(()=>{festa(p,60);som.bem()},700)}
{let ant=0,soma=0,feito=false;arrasta($('#pote'),()=>{ant=0;soma=0;feito=false},(dx)=>{$('#pote').style.transform=`translateX(${Math.max(-46,Math.min(46,dx))}px) rotate(${Math.max(-12,Math.min(12,dx/5))}deg)`;soma+=Math.abs(dx-ant);ant=dx;if(soma>200&&!feito){feito=true;motivo()}},()=>{$('#pote').style.transform='';if(soma<12)motivo()})}
$('#bilhete').onclick=()=>{$('#bilhete').hidden=true};

/* ---------- raspadinha ---------- */
{const c=$('#raspa'),g=c.getContext('2d'),W=640,H=440;const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#c9c2cc');gr.addColorStop(.5,'#efeaf0');gr.addColorStop(1,'#b3a9b8');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='#a82f6355';for(let y=0;y<8;y++)for(let x=0;x<11;x++){g.save();g.translate(x*62+(y%2)*31,y*60+20);g.scale(1.100,1.100);g.fill(pc);g.restore()}
 g.textAlign='center';const frase=()=>{if(cel.size)return;g.fillStyle='#5f1639';g.font='48px Gloock,serif';g.fillText('Raspe aqui',W/2,H/2+16);g.globalCompositeOperation='destination-out'};g.lineWidth=84;g.lineCap='round';
 const cel=new Set();document.fonts.load('48px Gloock').then(frase,frase);let ult=null,ok=false;const risca=e=>{if(ok)return;const[x,y]=local(c,e).map((v,i)=>v*(i?H/c.offsetHeight:W/c.offsetWidth));g.beginPath();g.moveTo(...(ult||[x,y]));g.lineTo(x+.1,y);g.stroke();ult=[x,y];for(const a of[-24,0,24])for(const b of[-24,0,24]){const i=Math.floor((x+a)/40),j=Math.floor((y+b)/40);if(i>=0&&i<16&&j>=0&&j<11)cel.add(i+'-'+j)}
  if(Math.random()<.25)ruido(.06,4200,.12);if(cel.size>88){ok=true;c.style.opacity=0;$('#raspT').textContent='Você ganhou: um namorado que topa até skincare';festa(c,60);som.bem()}};
 arrasta($('.premio'),e=>{ult=null;risca(e)},(a,b,e)=>risca(e))}

/* ---------- quebra-cabeça ---------- */
{const T=80,C=4,R=3,area=$('.galeria'),q=[26+14,116+14];let postas=0;
 // cada lado é desenhado em x e girado: pontos de controle em coordenadas locais
 const pts=s=>[[28,0,33,-2*s,30,-6*s],[24,-18*s,56,-18*s,50,-6*s],[47,-2*s,52,0,80,0]];
 function caminho(t,r,b,l){const g=[[0,0,1,0,0,1],[T,0,0,1,-1,0],[T,T,-1,0,0,-1],[0,T,0,-1,1,0]];let d='M0 0';[t,r,b,l].forEach((s,k)=>{const[ox,oy,ax,ay,bx,by]=g[k],m=(x,y)=>`${ox+x*ax+y*bx} ${oy+x*ay+y*by}`;if(!s)d+=`L${m(80,0)}`;else for(const c of pts(s))d+=`C${m(c[0],c[1])} ${m(c[2],c[3])} ${m(c[4],c[5])}`});return d+'Z'}
 const H=(x,y)=>(x+y)%2?1:-1,V=(x,y)=>(x*2+y)%3?1:-1,ordem=[7,2,10,5,0,8,3,11,6,1,9,4],pecas=[];
 for(let y=0;y<R;y++)for(let x=0;x<C;x++){const i=y*C+x,t=y?-H(x,y-1):0,b=y<R-1?H(x,y):0,l=x?-V(x-1,y):0,r=x<C-1?V(x,y):0,d=caminho(t,r,b,l);
  const el=document.createElement('div');el.className='peca anda';el.innerHTML=`<svg viewBox="-20 -20 120 120"><clipPath id="pz${i}"><path d="${d}"/></clipPath><image href="img/beijo.jpg" x="${-x*T}" y="${-y*T}" width="320" height="240" preserveAspectRatio="none" clip-path="url(#pz${i})"/><path d="${d}" fill="#0000" stroke="#fff8" stroke-width="1"/></svg>`;area.append(el);
  const k=ordem.indexOf(i),casa=[2+k%6*56,426+Math.floor(k/6)*72],alvo=[q[0]+x*T-20,q[1]+y*T-20];const p={el,alvo,ok:false,p:[...casa],s:.68,rot:k*37%24-12};
  const poe=()=>{el.style.transform=`translate(${p.p[0]}px,${p.p[1]}px) scale(${p.s}) rotate(${p.rot}deg)`};p.poe=poe;poe();pecas.push(p);
  let base;arrasta(el,()=>{if(p.ok)return false;el.classList.remove('anda');el.style.zIndex=6;p.s=1;p.rot=0;p.p[1]-=14;base=[...p.p];poe()},(dx,dy)=>{p.p=[base[0]+dx,base[1]+dy];poe()},()=>{el.classList.add('anda');el.style.zIndex='';if(Math.hypot(p.p[0]-alvo[0],p.p[1]-alvo[1])<30)encaixa(p);else if(p.p[1]>380){p.s=.68;poe()}})}
 function encaixa(p){if(p.ok)return;p.ok=true;p.p=[...p.alvo];p.s=1;p.rot=0;p.el.classList.add('ok');p.poe();som.clique();postas++;$('#quebraN').textContent=postas<12?`${postas} de 12 peças`:'O nosso retrato, 2026';if(postas===12){area.classList.add('fimm');$('#quebraS').textContent='Obra concluída, em exposição permanente';setTimeout(()=>{festa($('#quadro'),60);som.bem()},400)}}
 $('#montar').onclick=async()=>{for(const p of pecas)if(!p.ok){encaixa(p);await espera(170)}}}

/* ---------- lanterna ---------- */
{const it=[['f','lulu1',34,128,112,120,-6],['f','lulu2',252,140,118,112,7],['f','pertinho',242,366,124,118,-5],
 ['n','A princesa que eu quero salvar',22,268,130,0,4,'#ffe08a'],['n','A fada que eu quero ter ao meu lado',246,278,136,0,-3,'#f9bfd3'],['n','Prometi cuidar de você e vou continuar prometendo',24,384,150,0,-4,'#fffaf6'],
 ['n','Vale um encontro: você escolhe o lugar',122,528,160,0,3,'#f29a7a'],['n','Y + L',164,232,76,0,-8,'#d6c3f0']];
 const achou=new Set(),box=$('#segredos'),qt=$('#quarto');
 box.innerHTML=it.map(([t,c,x,y,w,h,r,k])=>t==='f'?`<div class="pol" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;rotate:${r}deg"><img src="img/${c}.jpg" alt=""></div>`:`<div class="nota" style="left:${x}px;top:${y}px;width:${w}px;rotate:${r}deg;background:${k};text-align:center">${c}</div>`).join('');
 const ilum=e=>{const[x,y]=local(qt,e);qt.style.setProperty('--x',x+'px');qt.style.setProperty('--y',(y-(e.pointerType==='touch'?34:0))+'px');const yy=y-(e.pointerType==='touch'?34:0);
  [...box.children].forEach((el,i)=>{if(achou.has(i))return;if(Math.hypot(el.offsetLeft+el.offsetWidth/2-x,el.offsetTop+el.offsetHeight/2-yy)<52){achou.add(i);som.plim();$('#segN').textContent=achou.size<8?`${achou.size} de 8 segredos`:'Todos os caminhos levam a você';if(achou.size===8)setTimeout(()=>{$('.escuro').classList.add('luzz');som.bem();festa(qt,50)},600)}})};
 arrasta(qt,ilum,(a,b,e)=>ilum(e));qt.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')ilum(e)})}

/* ---------- câmera ---------- */
$('#lampadas').innerHTML=[[18,100],[60,115],[105,121],[150,113],[192,97],[238,79],[284,70],[330,70],[376,78]].map(([x,y],i)=>`<g><circle cx="${x}" cy="${y}" r="15" fill="#ffd79a" opacity=".18" style="animation-delay:-${i*.4}s"/><circle cx="${x}" cy="${y}" r="5" fill="#ffe9b5"/></g>`).join('');
{const fotos=[['biquinho','biquinho duplo',-128,304,-7],['lingua','sem filtro',0,326,2],['lulu4','minha modelo',128,304,8]];let n=0,atual=null;const D=$('#camD');
 $('#camera').onclick=async()=>{if(atual){D.textContent='sacode a foto pra revelar';return}if(n>=3)return;const[f,t,x,y,r]=fotos[n++],est=$('.estudio');som.clique();est.classList.remove('flx');est.offsetWidth;est.classList.add('flx');
  const el=document.createElement('div');el.className='pola';el.innerHTML=`<div><img src="img/${f}.jpg" alt="${t}"></div><p>${t}</p>`;$('#polas').append(el);el.offsetWidth;let rev=0,ok=false,pos=[0,152],soma=0,a=[0,0];atual=el;
  const pronto=()=>{if(ok)return;ok=true;el.style.setProperty('--r',1);el.classList.remove('arr');som.bem();setTimeout(()=>{el.style.transform=`translate(${x}px,${y-86}px) rotate(${r}deg)`;atual=null;D.textContent=n<3?'toque na câmera de novo':'essas três são suas';if(n===3)festa(el,50)},500)};
  arrasta(el,()=>{if(ok)return false;el.classList.add('arr');a=[0,0]},(dx,dy)=>{if(ok)return;soma+=Math.hypot(dx-a[0],dy-a[1]);a=[dx,dy];el.style.transform=`translate(${pos[0]+dx}px,${pos[1]+dy}px) rotate(${dx/8}deg)`;rev=Math.min(1,soma/520);el.style.setProperty('--r',rev);if(rev>=1)pronto()},()=>{if(ok)return;el.classList.remove('arr');soma+=90;rev=Math.min(1,soma/520);el.style.setProperty('--r',rev);el.style.transform=`translate(0,152px)`;if(rev>=1)pronto()});
  await espera(250);som.papel();el.style.transform='translate(0,152px)';D.textContent='sacode a foto pra revelar'}}

/* ---------- contrato ---------- */
{const c=$('#assina'),g=c.getContext('2d');g.lineWidth=4.500;g.lineCap=g.lineJoin='round';g.strokeStyle='#2a2f7e';let u=null,tam=0,sel=false;
 const p=e=>local(c,e).map((v,i)=>v*(i?150/c.offsetHeight:320/c.offsetWidth));
 arrasta(c,e=>{if(sel)return false;u=p(e)},(a,b,e)=>{const n=p(e);g.beginPath();g.moveTo(...u);g.lineTo(...n);g.stroke();tam+=Math.hypot(n[0]-u[0],n[1]-u[1]);u=n},()=>{if(tam>120){$('#selo').classList.add('pode');$('#conD').textContent='agora toque no lacre para selar'}});
 $('#selo').onclick=()=>{sel=true;$('#selo').className='ok';$('.contrato').classList.add('selado');c.style.background='none';$('#local').textContent='São Paulo, '+new Date().toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'});$('#conD').textContent='contrato selado, sem direito a devolução';ruido(.15,300,.9);setTimeout(()=>{festa($('#selo'),50);som.bem()},350)}}

/* ---------- cadeado ---------- */
{let g='';for(let x=-240;x<400;x+=26)g+=`M${x} 414L${x+226} 640M${x+240} 414L${x+14} 640`;$('#grade').innerHTML=`<path d="${g}" stroke-width="2" opacity=".55"/><path d="M50 408V640M200 408V640M350 408V640" stroke-width="9"/>`;
 const pt=$('.ponte'),ch=$('#chave');let foi=false;
 $('#cadeado').onclick=()=>{if(pt.classList.contains('fechado'))return;pt.classList.add('fechado');som.clique();$('#cadS').textContent='Agora jogue a chave na água'};
 const joga=()=>{if(foi)return;foi=true;ch.style.animation='none';const an=ch.animate([{transform:ch.style.transform||'none'},{transform:'translate(-60px,-420px) rotate(400deg) scale(.7)',offset:.5,easing:'ease-in'},{transform:'translate(-80px,-240px) rotate(800deg) scale(.15)'}],{duration:calmo?1:1300,easing:'ease-out',fill:'forwards'});
  an.onfinish=()=>{ch.style.visibility='hidden';pt.classList.add('jogada');ruido(.5,700,.5);$('#cadT').textContent='Trancados pra sempre';$('#cadS').textContent='desde 28 de junho de 2026. A chave já era.';festa($('#cadeado'),60);som.bem()}};
 arrasta(ch,()=>pt.classList.contains('fechado')&&!foi?undefined:false,(dx,dy)=>{if(!foi)ch.style.transform=`translate(${dx}px,${dy}px)`},(dx,dy)=>{if(dy<-30||Math.hypot(dx,dy)<10)joga();else ch.style.transform=''})}

entrar[13]=()=>festa($('.foto'),30);entrar[15]=()=>{festa($('.fim'),80);som.bem()};
camera();livro.style.transition='none';pinta(0);livro.offsetWidth;livro.style.transition='';
window.album={vai,get cur(){return cur}};
}
