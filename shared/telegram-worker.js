// Cloudflare Worker: принимает заявку с сайта и отправляет её в Telegram-бота.
// Токен бота хранится ТОЛЬКО в секретах Worker (BOT_TOKEN, CHAT_ID), в сайт его вставлять нельзя.
// 1) @BotFather -> /newbot -> получить токен. 2) Написать боту, узнать chat_id (@userinfobot или getUpdates).
// 3) Worker: wrangler secret put BOT_TOKEN ; wrangler secret put CHAT_ID ; wrangler deploy
// 4) Адрес Worker вписать в ULC_CONFIG.endpoint на страницах сайта.
const ALLOW='https://filatagapov2-cpu.github.io';
export default{async fetch(req,env){
 const cors={'Access-Control-Allow-Origin':ALLOW,'Access-Control-Allow-Methods':'POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'};
 if(req.method==='OPTIONS')return new Response(null,{headers:cors});
 if(req.method!=='POST')return new Response('no',{status:405,headers:cors});
 let b;try{b=await req.json()}catch{return new Response('bad',{status:400,headers:cors})}
 const text=String(b.text||'').slice(0,1500);if(!text)return new Response('empty',{status:400,headers:cors});
 const r=await fetch('https://api.telegram.org/bot'+env.BOT_TOKEN+'/sendMessage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:env.CHAT_ID,text})});
 return new Response(r.ok?'ok':'fail',{status:r.ok?200:502,headers:cors})}}
