/* Калькулятор уборки UlClean. Цены из прайса ulclean.ru (проверено 01.12.2026). */
(function(){
const CFG=window.ULC_CONFIG||{};
/* Адрес прокси для Telegram-бота (см. shared/telegram-worker.js). Пока пусто: показываем демо-заявку. */
const TG_ENDPOINT=CFG.endpoint||'';
const TARIFFS=[
 {id:'exp',n:'Экспресс',s:'быстро навести порядок',from:2000,per:0},
 {id:'std',n:'Стандартная',s:'все основные работы',from:4000,per:0},
 {id:'gen',n:'Генеральная',s:'300 ₽ за м²',from:0,per:300},
 {id:'rep',n:'После ремонта',s:'600 ₽ за м²',from:0,per:600}];
const WALL_K=2.5; /* ДОПУЩЕНИЕ: площадь стен ≈ 2,5 × площадь пола */
const EXTRAS=[
 {id:'fr',n:'Мойка холодильника',p:500,u:'шт',q:1},
 {id:'ov',n:'Мытьё духовки',p:500,u:'шт',q:1},
 {id:'mw',n:'Мытьё микроволновки',p:250,u:'шт',q:1},
 {id:'kg',n:'Генеральная уборка кухни',p:1500,u:'шт',q:1,from:1},
 {id:'bg',n:'Генеральная уборка санузла',p:1200,u:'шт',q:1,perBath:1},
 {id:'cu',n:'Снятие и развеска штор',p:350,u:'полотно',q:2,st:1},
 {id:'pi',n:'Мытьё отопительных труб',p:200,u:'шт',q:2,st:1},
 {id:'ra',n:'Мойка радиаторов',p:250,u:'шт',q:2,st:1},
 {id:'li',n:'Протирка светильников',p:300,u:'шт',q:3,st:1},
 {id:'wl',n:'Мытьё стен',p:60,u:'м²',area:'wall',from:1},
 {id:'wd',n:'Обеспыливание стен',p:20,u:'м²',area:'wall',from:1},
 {id:'ce',n:'Мойка потолков',p:70,u:'м²',area:'floor',from:1},
 {id:'fl',n:'Чистка пола роторной машиной',p:65,u:'м²',area:'floor',from:1}];
const ZONES=['Кухня','Санузел','Комнаты','Прихожая и коридор','Балкон / лоджия'];
const S={t:'std',a:54,rooms:2,baths:1,zones:new Set(['Кухня','Санузел','Комнаты']),ex:{}};
EXTRAS.forEach(e=>S.ex[e.id]={on:false,q:e.q||1});
const fm=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function qty(e){if(e.area==='wall')return Math.round(S.a*WALL_K);if(e.area==='floor')return S.a;if(e.perBath)return S.baths;return S.ex[e.id].q}
function calc(){const t=TARIFFS.find(x=>x.id===S.t);const base=t.per?t.per*S.a:t.from;const lines=[{n:'Тариф «'+t.n+'»'+(t.per?', '+S.a+' м²':''),v:base,pre:!t.per}];let sum=base,from=!t.per;
 EXTRAS.forEach(e=>{if(!S.ex[e.id].on)return;const q=qty(e),v=e.p*q;sum+=v;if(e.from)from=true;lines.push({n:e.n+(q>1||e.area?' × '+q+' '+e.u:''),v})});return{lines,sum,from,t}}
function text(c,name,phone,com){const z=[...S.zones].join(', ')||'—';return 'Новая заявка с сайта\n'+(name?'Имя: '+name+'\n':'')+(phone?'Телефон: '+phone+'\n':'')+'Тариф: '+c.t.n+'\nПлощадь: '+S.a+' м²\nКомнат: '+S.rooms+', санузлов: '+S.baths+'\nЗоны: '+z+'\n'+c.lines.slice(1).map(l=>'+ '+l.n+' — '+fm(l.v)+' ₽').join('\n')+(c.lines.length>1?'\n':'')+'Ориентировочно: '+(c.from?'от ':'')+fm(c.sum)+' ₽'+(com?'\nКомментарий: '+com:'')}
function render(root){
 root.innerHTML='<div class="uc"><div class="uc-l">'+
 '<section><h4>1. Вид уборки</h4><div class="uc-pills" id="uc-t">'+TARIFFS.map(t=>'<button class="uc-pill'+(t.id===S.t?' on':'')+'" data-id="'+t.id+'">'+t.n+'<small>'+t.s+'</small></button>').join('')+'</div></section>'+
 '<section><h4>2. Площадь квартиры</h4><div class="uc-sl"><input type="range" id="uc-a" min="20" max="200" value="'+S.a+'" aria-label="Площадь"><div class="uc-num"><b id="uc-av">'+S.a+'</b> <span>м²</span></div></div></section>'+
 '<section class="uc-two"><div><h4>3. Комнат</h4><div class="uc-st" data-k="rooms"><button data-d="-1">−</button><b>'+S.rooms+'</b><button data-d="1">+</button></div></div><div><h4>Санузлов</h4><div class="uc-st" data-k="baths"><button data-d="-1">−</button><b>'+S.baths+'</b><button data-d="1">+</button></div></div></section>'+
 '<section><h4>4. Что убираем</h4><div class="uc-pills" id="uc-z">'+ZONES.map(z=>'<button class="uc-chip'+(S.zones.has(z)?' on':'')+'" data-z="'+z+'">'+z+'</button>').join('')+'</div></section>'+
 '<section><h4>5. Дополнительные работы</h4><div id="uc-e"></div></section></div>'+
 '<aside class="uc-sum"><h4>Ваш расчёт</h4><div id="uc-ln"></div><div class="uc-tot"><small>ИТОГО ОРИЕНТИРОВОЧНО</small><b id="uc-tot"></b></div><p class="uc-note">Точную цену назовём после короткого звонка. Выезд и консультация бесплатно.</p>'+
 '<form id="uc-f"><input type="text" id="uc-n" placeholder="Ваше имя" aria-label="Имя"><input type="tel" id="uc-p" placeholder="Телефон" aria-label="Телефон" required><button class="uc-go" type="submit">Отправить заявку в Telegram</button></form><div class="uc-ok" id="uc-ok"></div></aside></div>';
 const E=root.querySelector('#uc-e');
 function drawE(){E.innerHTML=EXTRAS.map(e=>{const s=S.ex[e.id],q=qty(e);const pr=(e.from?'от ':'')+e.p+' ₽/'+e.u;const st=e.st&&s.on?'<span class="uc-st" data-e="'+e.id+'"><button data-d="-1">−</button><b>'+s.q+'</b><button data-d="1">+</button></span>':'';
  const sub=e.area?'<small>'+q+' м²'+(e.area==='wall'?' (≈ по площади)':'')+'</small>':'';
  return '<label class="uc-rowi'+(s.on?' on':'')+'" data-x="'+e.id+'"><input type="checkbox"'+(s.on?' checked':'')+'><span class="uc-t">'+e.n+sub+'</span><span class="uc-p">'+pr+'</span>'+st+'</label>'}).join('')}
 function upd(){const c=calc();root.querySelector('#uc-av').textContent=S.a;root.querySelector('#uc-ln').innerHTML=c.lines.map(l=>'<div class="uc-ln"><span>'+l.n+'</span><span>'+(l.pre?'от ':'')+fm(l.v)+' ₽</span></div>').join('');root.querySelector('#uc-tot').textContent=(c.from?'от ':'')+fm(c.sum)+' ₽';drawE()}
 root.addEventListener('click',e=>{const b=e.target.closest('button');
  if(b&&b.closest('#uc-t')){S.t=b.dataset.id;root.querySelectorAll('#uc-t .uc-pill').forEach(x=>x.classList.toggle('on',x===b));upd();return}
  if(b&&b.closest('#uc-z')){const z=b.dataset.z;S.zones.has(z)?S.zones.delete(z):S.zones.add(z);b.classList.toggle('on');return}
  if(b&&b.closest('.uc-st')){e.preventDefault();const st=b.closest('.uc-st');const d=+b.dataset.d;if(st.dataset.k){S[st.dataset.k]=Math.min(8,Math.max(1,S[st.dataset.k]+d));st.querySelector('b').textContent=S[st.dataset.k];upd()}else if(st.dataset.e){const s=S.ex[st.dataset.e];s.q=Math.min(30,Math.max(1,s.q+d));upd()}return}});
 root.addEventListener('change',e=>{const r=e.target.closest('label[data-x]');if(r&&e.target.type==='checkbox'){S.ex[r.dataset.x].on=e.target.checked;upd()}});
 root.querySelector('#uc-a').oninput=function(){S.a=+this.value;upd()};
 root.querySelector('#uc-f').onsubmit=async function(ev){ev.preventDefault();const btn=this.querySelector('.uc-go');const msg=text(calc(),root.querySelector('#uc-n').value,root.querySelector('#uc-p').value);btn.disabled=true;
  const ok=root.querySelector('#uc-ok');
  try{if(TG_ENDPOINT){const r=await fetch(TG_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:msg})});if(!r.ok)throw 0;ok.innerHTML='<b>Заявка отправлена.</b> Перезвоним в течение дня.'}
  else ok.innerHTML='<div class="uc-tgh">ПРОТОТИП · ТАК ЗАЯВКА ПРИДЁТ В TELEGRAM</div><div class="uc-tg"></div>';
  if(!TG_ENDPOINT)ok.querySelector('.uc-tg').textContent=msg}catch(x){ok.innerHTML='<b>Не получилось отправить.</b> Позвоните: +7 (8422) 92-96-86'}
  ok.classList.add('show');btn.disabled=false};
 window.ULC={text:()=>text(calc(),'','',''),send:async function(name,phone){const msg=text(calc(),name,phone);if(!TG_ENDPOINT)return{demo:true,msg};const r=await fetch(TG_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:msg})});return{ok:r.ok,msg}}};
 upd()}
function go(){const r=document.getElementById('ulc-calc');if(r)render(r)}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
