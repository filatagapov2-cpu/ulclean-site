(function(){
'use strict';
var D=document,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var STATIC=D.documentElement.classList.contains('static');
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var fm=function(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ')};

/* ---------- заголовок по словам ---------- */
(function(){var h=$('#h1');if(!h||RM)return;var i=0;
 function walk(n){[].slice.call(n.childNodes).forEach(function(c){
  if(c.nodeType===3){var f=D.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(D.createTextNode(' '));return}var s=D.createElement('span');s.className='hw';s.style.setProperty('--i',i++);s.textContent=w;f.appendChild(s)});c.parentNode.replaceChild(f,c)}
  else if(c.nodeType===1&&!c.classList.contains('hw'))walk(c)})}
 h.setAttribute('aria-label',h.textContent);walk(h)})();

/* ---------- шапка, прогресс, появление блоков, счётчики ---------- */
var hd=$('#hd'),pg=$('#pg');
function onScroll(){var y=scrollY,h=D.documentElement.scrollHeight-innerHeight;hd.classList.toggle('sc',y>20);pg.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')'}
addEventListener('scroll',onScroll,{passive:true});onScroll();
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.dataset&&e.target.dataset.n)count(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'}):null;
$$('[data-r],#stx').forEach(function(e){io?io.observe(e):e.classList.add('in')});
function count(el){var t=parseFloat(el.dataset.n);if(RM||STATIC)return;var dec=el.dataset.n.indexOf('.')>-1,t0=performance.now(),d=1400;
 (function f(n){var k=Math.min(1,(n-t0)/d),e=1-Math.pow(1-k,3);el.textContent=(dec?(t*e).toFixed(1).replace('.',','):Math.round(t*e));if(k<1)requestAnimationFrame(f)})(t0)}
$$('.facts b[data-n]').forEach(function(b){if(io)io.observe(b);b.dataset.n&&0});

/* ---------- бегущая строка ---------- */
(function(){var a=['Возмещаем ущерб из собственного резерва','Проверенный персонал','Приезжаем в день заказа','Выезд и консультация бесплатно','Работаем по строгому регламенту'];var h=a.map(function(t){return'<span>'+t+'</span>'}).join('');$('#mt').innerHTML=h+h})();

/* ---------- план квартиры ---------- */
var R={kitchen:{n:'Кухня',d:'Плита, холодильник, духовка, микроволновка и всё, что на кухне',z:'Кухня',i:[['Мойка холодильника','500 ₽'],['Мытьё духовки','500 ₽'],['Мытьё микроволновой печи','250 ₽'],['Генеральная уборка кухни (кроме техники)','от 1 500 ₽']]},
bath:{n:'Санузел',d:'Сантехника, плитка и швы без налёта',z:'Санузел',i:[['Генеральная уборка санузла','1 200 ₽'],['Мытьё отопительных труб','200 ₽'],['Мойка радиатора','250 ₽']]},
room:{n:'Комнаты',d:'Шторы, светильники, радиаторы',z:'Комнаты',i:[['Снятие и развеска штор, тюля','350 ₽/полотно'],['Протирка осветительных приборов','300 ₽'],['Мойка радиатора','250 ₽'],['Мытьё отопительных труб','200 ₽']]},
hall:{n:'Прихожая и коридор',d:'Входная зона, которую пачкают первой',z:'Прихожая и коридор',i:[['Чистка пола роторной машиной','от 65 ₽/м²'],['Обеспыливание стен','от 20 ₽/м²']]},
after:{n:'Стены, потолки, полы',d:'Работы по всей квартире, считаются по площади',z:null,i:[['Мытьё стен','от 60 ₽/м²'],['Обеспыливание стен','от 20 ₽/м²'],['Мойка потолка','от 70 ₽/м²'],['Чистка пола роторной машиной','от 65 ₽/м²']]}};
var cur='kitchen';
var tabs=$('#tabs');Object.keys(R).forEach(function(k){var b=D.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.r2=k;b.textContent=R[k].n;tabs.appendChild(b)});
function sel(k){cur=k;$$('.rm').forEach(function(x){x.classList.toggle('on',x.dataset.r2===k)});$$('.rl').forEach(function(x){});
 $$('#rms text').forEach(function(t,i){t.classList.toggle('on',Object.keys(R)[i]===k)});
 $$('#tabs button').forEach(function(x){var on=x.dataset.r2===k;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
 var r=R[k];$('#pn').innerHTML='<h4>'+r.n+'</h4><p class="d">'+r.d+'</p>'+r.i.map(function(x){return'<div class="it"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join('')+'<div class="acts"><button type="button" class="btn bg sm" data-pick="'+k+'">Учесть в расчёте</button></div>'}
$('.pass').addEventListener('click',function(e){var t=e.target.closest('[data-r2]');if(t){sel(t.dataset.r2);return}var p=e.target.closest('[data-pick]');if(p)UW.pick(p.dataset.pick)});
$('.pass').addEventListener('keydown',function(e){var t=e.target.closest('.rm');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();sel(t.dataset.r2)}});
sel('kitchen');
(function(){var p=$('.plan');if(STATIC||RM){$$('.rm').forEach(function(r){r.classList.add('fin')});return}
 p.classList.add('draw');setTimeout(function(){$$('.rm').forEach(function(r){r.classList.add('fin')});p.classList.remove('draw')},2600);
 var s=$('#swp');if(s&&s.animate)setTimeout(function(){s.animate([{transform:'translateX(0)',opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{transform:'translateX(640px)',opacity:0}],{duration:1800,easing:'ease-in-out'})},2200)})();

/* ---------- до / после ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function scene(dirty){var r=rng(7),o='<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="sk'+dirty+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcdcf0"/><stop offset="1" stop-color="#eef6fb"/></linearGradient><linearGradient id="fl'+dirty+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4b085"/><stop offset="1" stop-color="#bf9a6c"/></linearGradient></defs>';
 o+='<rect width="960" height="540" fill="#efe6d6"/><rect y="356" width="960" height="12" fill="#e2d6c2"/><rect y="368" width="960" height="172" fill="url(#fl'+dirty+')"/>';
 for(var i=-4;i<14;i++)o+='<path d="M'+(i*80)+' 368L'+(i*80+(i*80-480)*.4)+' 540" stroke="#a98458" stroke-opacity=".35" stroke-width="2"/>';
 o+='<rect x="110" y="60" width="260" height="220" rx="4" fill="#fff"/><rect x="124" y="74" width="232" height="192" fill="url(#sk'+dirty+')"/><path d="M240 74V266M124 170H356" stroke="#fff" stroke-width="8"/>';
 if(!dirty)o+='<path d="M124 74L356 74L356 140L124 266Z" fill="#fff" opacity=".25"/><path d="M150 290L330 290L520 520L190 520Z" fill="#fff" opacity=".18"/>';
 o+='<rect x="540" y="90" width="130" height="96" fill="#fff" stroke="#c9b99b" stroke-width="6"/><path d="M552 174l30-40 24 26 20-22 28 36z" fill="#9fb8c9"/><circle cx="640" cy="116" r="10" fill="#d8b06b"/>';
 o+='<ellipse cx="560" cy="470" rx="250" ry="42" fill="#13263a" opacity=".12"/><rect x="430" y="270" width="330" height="116" rx="18" fill="#1d3752"/><rect x="410" y="296" width="52" height="90" rx="18" fill="#13263a"/><rect x="728" y="296" width="52" height="90" rx="18" fill="#13263a"/><rect x="470" y="312" width="130" height="64" rx="12" fill="#2b4a6b"/><rect x="610" y="312" width="130" height="64" rx="12" fill="#2b4a6b"/><rect x="440" y="384" width="12" height="20" fill="#13263a"/><rect x="738" y="384" width="12" height="20" fill="#13263a"/>';
 o+='<rect x="830" y="220" width="6" height="190" fill="#8f6524"/><path d="M800 220h66l-12-46h-42z" fill="#d8b06b"/><rect x="40" y="400" width="14" height="0" fill="none"/><path d="M880 440h50l-8 70h-34z" fill="#8f6524"/><ellipse cx="905" cy="420" rx="40" ry="18" fill="#3e7a5e" transform="rotate(-20 905 420)"/><ellipse cx="925" cy="400" rx="36" ry="14" fill="#2f6b50" transform="rotate(25 925 400)"/><ellipse cx="890" cy="396" rx="30" ry="12" fill="#4a8f6f" transform="rotate(-50 890 396)"/>';
 if(dirty){
  o+='<rect width="960" height="540" fill="#7a6a55" opacity=".2"/>';
  [[260,450,120,22],[620,490,160,26],[430,420,70,12],[120,500,90,16],[760,455,60,10],[330,520,150,14]].forEach(function(s){o+='<ellipse cx="'+s[0]+'" cy="'+s[1]+'" rx="'+s[2]+'" ry="'+s[3]+'" fill="#3d2f20" opacity=".34"/>'});
  for(var k=0;k<7;k++){var x=130+r()*210;o+='<path d="M'+x+' 80Q'+(x+14)+' 160 '+(x-8+r()*30)+' 255" stroke="#fff" stroke-opacity=".5" stroke-width="'+(6+r()*10)+'" fill="none"/>'}
  o+='<rect x="124" y="74" width="232" height="192" fill="#8a7f6e" opacity=".3"/>';
  o+='<path d="M960 0L760 0M960 0L930 120M960 0L860 90M960 0L900 160M960 0L820 30" stroke="#fff" stroke-opacity=".75" stroke-width="1.5"/><path d="M930 40Q900 60 880 40M900 90Q870 100 850 70" stroke="#fff" stroke-opacity=".7" fill="none"/>';
  for(var j=0;j<90;j++)o+='<circle cx="'+(r()*960).toFixed(0)+'" cy="'+(r()*540).toFixed(0)+'" r="'+(1+r()*2.6).toFixed(1)+'" fill="#4a3a28" opacity="'+(.1+r()*.35).toFixed(2)+'"/>';
  o+='<rect x="430" y="270" width="330" height="116" rx="18" fill="#c9b99b" opacity=".35"/>'}
 return o+'</svg>'}
(function(){var b=$('#bas'),i=$('#bar');if(!b)return;b.insertAdjacentHTML('afterbegin',scene(0)+scene(1).replace('<svg ','<svg class="bf" '));
 function u(){b.style.setProperty('--p',i.value+'%')}i.addEventListener('input',u);u();
 if(!STATIC&&!RM&&io){var f=0;new IntersectionObserver(function(es,o){if(es[0].isIntersecting&&!f){f=1;o.disconnect();var t0=performance.now();(function a(n){var k=Math.min(1,(n-t0)/1600),v=50+36*Math.sin(k*Math.PI*2)*(1-k);i.value=v;u();if(k<1)requestAnimationFrame(a)})(t0)}},{threshold:.6}).observe(b)}})();

/* ---------- заказ (меню + корзина) ---------- */
var TAR=[{id:'exp',n:'Экспресс',s:'Быстро навести порядок перед гостями или после поездки',from:2000,per:0,pr:'от 2 000 ₽'},{id:'std',n:'Стандартная',s:'Все основные работы по наведению чистоты и порядка',from:4000,per:0,pr:'от 4 000 ₽'},{id:'gen',n:'Генеральная',s:'Глубокая чистка всей квартиры, включая труднодоступные места',from:0,per:300,pr:'300 ₽ за м²'},{id:'rep',n:'После ремонта',s:'Строительная пыль, следы краски и клея',from:0,per:600,pr:'600 ₽ за м²'}];
var WALL_K=2.5; /* допущение: площадь стен ≈ 2,5 × площадь пола */
var CATS=[{id:'base',n:'Вид уборки'},{id:'kitchen',n:'Кухня'},{id:'bath',n:'Санузел'},{id:'room',n:'Комнаты'},{id:'walls',n:'Стены и полы'}];
var IC={base:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',kitchen:'<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><path d="M3 10h18M9 6h6"/>',bath:'<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',room:'<path d="M4 12V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><rect x="3" y="12" width="18" height="6" rx="2"/><path d="M6 18v2M18 18v2"/>',walls:'<rect x="4" y="4" width="14" height="6" rx="1"/><path d="M18 7h2v5h-9v3"/><rect x="9" y="15" width="4" height="6" rx="1"/>'};
var ico=function(c){return'<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[c]+'</svg></span>'};
var EX=[{id:'fr',c:'kitchen',n:'Мойка холодильника',p:500,u:'шт',q:1},{id:'ov',c:'kitchen',n:'Мытьё духовки',p:500,u:'шт',q:1},{id:'mw',c:'kitchen',n:'Мытьё микроволновки',p:250,u:'шт',q:1},{id:'kg',c:'kitchen',n:'Генеральная уборка кухни',h:'кроме техники',p:1500,u:'шт',q:1,from:1},
{id:'bg',c:'bath',n:'Генеральная уборка санузла',h:'по числу санузлов',p:1200,u:'шт',bath:1},
{id:'cu',c:'room',n:'Снятие и развеска штор',p:350,u:'полотно',q:2,st:1},{id:'li',c:'room',n:'Протирка светильников',p:300,u:'шт',q:3,st:1},{id:'ra',c:'room',n:'Мойка радиаторов',p:250,u:'шт',q:2,st:1},{id:'pi',c:'room',n:'Мытьё отопительных труб',p:200,u:'шт',q:2,st:1},
{id:'wl',c:'walls',n:'Мытьё стен',h:'≈ по площади квартиры',p:60,u:'м²',area:'wall',from:1},{id:'wd',c:'walls',n:'Обеспыливание стен',h:'≈ по площади квартиры',p:20,u:'м²',area:'wall',from:1},{id:'ce',c:'walls',n:'Мойка потолков',h:'по площади квартиры',p:70,u:'м²',area:'floor',from:1},{id:'fl',c:'walls',n:'Чистка пола роторной машиной',h:'по площади квартиры',p:65,u:'м²',area:'floor',from:1}];
var S={t:'std',a:54,rooms:2,baths:1,cat:'base',co:false,time:'Как можно скорее',ex:{}};
EX.forEach(function(e){S.ex[e.id]={on:false,q:e.q||1}});
var byId=function(id){return EX.filter(function(e){return e.id===id})[0]};
function qty(e){return e.area==='wall'?Math.round(S.a*WALL_K):e.area==='floor'?S.a:e.bath?S.baths:S.ex[e.id].q}
function calc(){var t=TAR.filter(function(x){return x.id===S.t})[0],base=t.per?t.per*S.a:t.from,ls=[{n:'Тариф «'+t.n+'»',d:t.per?S.a+' м² × '+t.per+' ₽':'',v:base,pre:!t.per,base:1}],sum=base,from=!t.per;
 EX.forEach(function(e){if(!S.ex[e.id].on)return;var q=qty(e),v=e.p*q;sum+=v;if(e.from)from=true;ls.push({id:e.id,n:e.n,d:(q>1||e.area)?q+' '+e.u+' × '+e.p+' ₽':'',v:v,st:e.st})});return{ls:ls,sum:sum,from:from,t:t}}
function msg(c,name,phone,time){return'Новая заявка с сайта\n'+(name?'Имя: '+name+'\n':'')+(phone?'Телефон: '+phone+'\n':'')+(time?'Когда: '+time+'\n':'')+'Тариф: '+c.t.n+'\nПлощадь: '+S.a+' м²\nКомнат: '+S.rooms+', санузлов: '+S.baths+'\n'+c.ls.slice(1).map(function(l){return'+ '+l.n+(l.d?' ('+l.d+')':'')+' — '+fm(l.v)+' ₽'}).join('\n')+(c.ls.length>1?'\n':'')+'Ориентировочно: '+(c.from?'от ':'')+fm(c.sum)+' ₽'}
var shown=0,tw,win=$('#win');
function setTot(txt){['#tt','#mbt'].forEach(function(s){$(s).textContent=txt})}
function tween(to,pre){var from=shown;shown=to;cancelAnimationFrame(tw);if(RM||STATIC){setTot((pre?'от ':'')+fm(to)+' ₽');return}var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/450),e=1-Math.pow(1-k,3);setTot((pre?'от ':'')+fm(from+(to-from)*e)+' ₽');if(k<1)tw=requestAnimationFrame(f)})(t0)}
var aTm;
function cart(){var c=calc(),n=c.ls.length;
 if(S.co){$('#cht').textContent='Оформление';$('#nx').textContent='Отправить заказ';$('#mbg').textContent='Отправить заказ'}else{$('#cht').textContent='Ваш заказ';$('#nx').textContent='Оформить заказ →';$('#mbg').textContent='Оформить заказ →'}
 $('#mbn').textContent='Корзина · '+n;
 if(!S.co){$('#cb').innerHTML=c.ls.map(function(l){var rm=l.id?'<button type="button" class="rx" data-rm="'+l.id+'" aria-label="Убрать: '+l.n+'">×</button>':'';return'<div class="cl"><div class="cn"><b>'+l.n+'</b>'+(l.d?'<small>'+l.d+'</small>':'')+'</div><span class="cv">'+(l.pre?'от ':'')+fm(l.v)+' ₽</span>'+rm+'</div>'}).join('')+(n===1?'<p class="em">Добавьте работы из меню слева: цена изменится сразу.</p>':'')+'<p class="nt">Точную цену назовём после короткого звонка, до приезда. Выезд и консультация бесплатно.</p>'}
 tween(c.sum,c.from);clearTimeout(aTm);aTm=setTimeout(function(){$('#ta').textContent='Итого '+(c.from?'от ':'')+fm(c.sum)+' рублей'},700)}
function checkout(){$('#cb').innerHTML='<button type="button" class="bk" id="bk">← К заказу</button><form id="wf"><label class="fl">Ваше имя<input type="text" id="wn" autocomplete="name" placeholder="Как к вам обращаться"></label><label class="fl">Телефон<input type="tel" id="wp" autocomplete="tel" placeholder="+7" required></label><div class="fl">Когда удобно<div class="chips" id="wt">'+['Как можно скорее','Сегодня','Завтра'].map(function(t){return'<button type="button" class="'+(S.time===t?'on':'')+'" data-time="'+t+'">'+t+'</button>'}).join('')+'</div></div><button class="sr" type="submit" tabindex="-1">Отправить</button></form><div class="res" id="wr" role="status"></div>'}
function menu(){var cats=$('#ct2');cats.innerHTML=CATS.map(function(c){var n=c.id==='base'?0:EX.filter(function(e){return e.c===c.id&&S.ex[e.id].on}).length;return'<button type="button" role="tab" data-cat="'+c.id+'" aria-selected="'+(S.cat===c.id)+'" class="'+(S.cat===c.id?'on':'')+'">'+c.n+(n?'<i>'+n+'</i>':'')+'</button>'}).join('');
 var h='';
 if(S.cat==='base'){h='<h3 class="mh">Какая уборка нужна?</h3><div class="mg">'+TAR.map(function(t){var on=t.id===S.t;return'<button type="button" class="mc big'+(on?' on':'')+'" data-t="'+t.id+'">'+ico('base')+'<span class="mt2"><b>'+t.n+'</b><small>'+t.s+'</small></span><span class="mp">'+t.pr+'</span><span class="ma">'+(on?'✓ Выбрано':'Выбрать')+'</span></button>'}).join('')+'</div>'}
 else{h='<h3 class="mh">'+CATS.filter(function(c){return c.id===S.cat})[0].n+'</h3><div class="mg">'+EX.filter(function(e){return e.c===S.cat}).map(function(e){var s=S.ex[e.id],q=qty(e),pr=(e.from?'от ':'')+e.p+' ₽/'+e.u;var hint=e.h||'';if(e.area)hint=(e.area==='wall'?'≈ ':'')+q+' м²';if(e.bath)hint=q+' шт по числу санузлов';
  var act=!s.on?'<button type="button" class="ad" data-add="'+e.id+'">+ Добавить</button>':(e.st?'<span class="stp" data-e="'+e.id+'"><button type="button" data-d="-1" aria-label="Меньше">−</button><b>'+s.q+'</b><button type="button" data-d="1" aria-label="Больше">+</button></span>':'<button type="button" class="ad on" data-rm="'+e.id+'">✓ Добавлено</button>');
  return'<div class="mc'+(s.on?' on':'')+'">'+ico(e.c)+'<span class="mt2"><b>'+e.n+'</b>'+(hint?'<small>'+hint+'</small>':'')+'</span><span class="mp">'+pr+'</span><span class="ma">'+act+'</span></div>'}).join('')+'</div>'}
 $('#mn').innerHTML=h}
function render(){menu();cart();if(S.co)checkout()}
function setCo(v){S.co=v;if(v)win.classList.add('open');render();var c=$('#cb');if(c)c.scrollTop=0}
win.addEventListener('click',function(e){var t=e.target,b;
 if(b=t.closest('[data-cat]')){S.cat=b.dataset.cat;menu();$('#wc').scrollTop=0;return}
 if(b=t.closest('[data-t]')){S.t=b.dataset.t;render();return}
 if(b=t.closest('[data-add]')){S.ex[b.dataset.add].on=true;render();return}
 if(b=t.closest('[data-rm]')){S.ex[b.dataset.rm].on=false;render();return}
 if(b=t.closest('[data-time]')){S.time=b.dataset.time;$$('#wt button').forEach(function(x){x.classList.toggle('on',x===b)});return}
 if(t.closest('#bk')){setCo(false);return}
 if(t.closest('#cx')||t.closest('#wbk')){win.classList.remove('open');return}
 if(t.closest('#mbc')){win.classList.toggle('open');return}
 if(t.closest('#nx')||t.closest('#mbg')){if(S.co){var f=$('#wf');if(f)f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}else setCo(true);return}
 var st=t.closest('.stp');if(st&&t.closest('button')){e.preventDefault();var d=+t.closest('button').dataset.d;
  if(st.dataset.k){S[st.dataset.k]=Math.min(8,Math.max(1,S[st.dataset.k]+d));st.querySelector('b').textContent=S[st.dataset.k];render()}
  else{var s=S.ex[st.dataset.e];s.q+=d;if(s.q<1){s.q=byId(st.dataset.e).q||1;s.on=false}s.q=Math.min(30,s.q);render()}}});
win.addEventListener('input',function(e){if(e.target.id==='ar'){S.a=+e.target.value;$('#av').textContent=S.a;render()}});
function send(text,box){var ep=(window.ULC_CONFIG||{}).endpoint;
 if(!ep){box.innerHTML='<div class="tgh">ПРОТОТИП · ТАК ЗАЯВКА ПРИДЁТ В TELEGRAM</div><div class="tgb"></div>';box.querySelector('.tgb').textContent=text;box.classList.add('show');return Promise.resolve()}
 return fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:text})}).then(function(r){if(!r.ok)throw 0;box.innerHTML='<b>Заявка отправлена.</b> Перезвоним в течение дня.';box.classList.add('show')}).catch(function(){box.innerHTML='<b>Не получилось отправить.</b> Позвоните: +7 (8422) 92-96-86';box.classList.add('show')})}
win.addEventListener('submit',function(e){if(e.target.id!=='wf')return;e.preventDefault();$('#nx').disabled=true;send(msg(calc(),$('#wn').value,$('#wp').value,S.time),$('#wr')).then(function(){$('#nx').disabled=false;$('#cb').scrollTop=9999})});
$('#cf').addEventListener('submit',function(e){e.preventDefault();var i=e.target.querySelectorAll('input'),m=$('#cm');m.style.display='block';m.textContent=(window.ULC_CONFIG||{}).endpoint?'Отправляем…':'Прототип: так заявка (с вашим расчётом) придёт в Telegram.';
 if((window.ULC_CONFIG||{}).endpoint){var tmp=D.createElement('div');send(msg(calc(),i[0].value,i[1].value,''),tmp).then(function(){m.textContent=tmp.textContent})}});
window.UW={pick:function(k){var m={kitchen:'kitchen',bath:'bath',room:'room',hall:'walls',after:'walls'};S.cat=m[k]||'base';if(k==='after')['wl','ce','fl'].forEach(function(id){S.ex[id].on=true});if(k==='hall')['fl','wd'].forEach(function(id){S.ex[id].on=true});setCo(false);var t=win.getBoundingClientRect().top;scrollTo({top:scrollY+t-76,behavior:RM?'auto':'smooth'})}};
render();shown=calc().sum;
if('IntersectionObserver' in window)new IntersectionObserver(function(es){D.body.classList.toggle('incalc',es[0].isIntersecting)},{threshold:.15}).observe(win);
})();
