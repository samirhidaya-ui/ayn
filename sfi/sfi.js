/* SPECIAL FORCES — 4 intros, each technician picks his own. Plays on every open (and after 10+ min away). */
(function(){
if(window.__sfi)return;window.__sfi=1;
var B=(document.currentScript&&document.currentScript.src||'').replace(/sfi\.js.*$/,'')||'sfi/';
var LS={g:function(k){try{return localStorage.getItem('sfi_'+k)}catch(e){return null}},s:function(k,v){try{localStorage.setItem('sfi_'+k,v)}catch(e){}}};
function lang(){var l='ar';try{l=localStorage.getItem('rd_lang')||'ar'}catch(e){}return /^(ar|en|ur)$/.test(l)?l:'ar'}
function nm(){var n='';try{var m=window.__rqEnv&&window.__rqEnv.me;m=typeof m==='function'?m():m;n=(m&&(m.name||m.user))||''}catch(e){}if(n)LS.s('name',n);return n||LS.g('name')||''}
setInterval(nm,3000);
function up(n){n=String(n||'').trim();if(!n)return 'OPERATOR';return /[a-z]/i.test(n)?n.toUpperCase():n}
var TX={
 pick:{ar:'اختار دخلتك',en:'Choose your intro',ur:'اپنا انٹرو چنیں'},
 tap:{ar:'دوس DEPLOY · الصوت شغّال 🔊',en:'TAP DEPLOY · SOUND ON 🔊',ur:'DEPLOY دبائیں · آواز آن 🔊'},
 skip:{ar:'دوس للتخطي',en:'TAP TO SKIP',ur:'چھوڑنے کے لیے دبائیں'},
 sf:{ar:'القوات الخاصة',en:'ELITE WORKSHOP UNIT',ur:'اسپیشل فورسز'},
 ready:{ar:'جاهز للمهمة',en:'READY FOR DUTY',ur:'ڈیوٹی کے لیے تیار'},
 l1:{ar:'وحدة النخبة — ورشة الدمام',en:'ELITE WORKSHOP UNIT',ur:'ایلیٹ ورکشاپ یونٹ'},
 l2:{ar:'كل شغلانة بتتحسب',en:'EVERY JOB COUNTS',ur:'ہر کام گنا جاتا ہے'},
 fix:{ar:'صلّحها صح · وصلّحها بسرعة',en:'FIX IT RIGHT · FIX IT FAST',ur:'ٹھیک کرو · تیز کرو'},
 brief:{ar:'مهمة الليلة: ولا عربية واقفة',en:'OBJECTIVE: ZERO DOWNTIME',ur:'مشن: کوئی گاڑی نہ رکے'},
 conv:{ar:'الرتل ماشي — والورشة هي السند',en:'THE CONVOY ROLLS ON YOU',ur:'قافلہ آپ کے دم سے چلتا ہے'},
 go:{ar:'يلا يا بطل',en:'GO GET IT',ur:'چلو ہیرو'}
};
function t(k){var o=TX[k];return o?(o[lang()]||o.en):k}
var INTROS=[
 {id:'forge',n:{ar:'ورشة النار',en:'FORGE',ur:'آگ کی ورکشاپ'},ic:'🔥',snd:'forge.mp3',img:['ws_grind','ws_welder','ws_weld','ws_truck'],T:8.6},
 {id:'night',n:{ar:'عمليات ليلية',en:'NIGHT OPS',ur:'رات کا آپریشن'},ic:'🎯',snd:'night.mp3',img:['nv_trailn','nv_grille','nv_ws_truck'],T:8.6},
 {id:'convoy',n:{ar:'الرتل',en:'CONVOY',ur:'قافلہ'},ic:'🚛',snd:'convoy.mp3',img:['trailn','ws_truck','grille','mangold'],T:8.6},
 {id:'count',n:{ar:'العد التنازلي',en:'COUNTDOWN',ur:'الٹی گنتی'},ic:'💥',snd:'count.mp3',img:['ws_grind','ws_weld','mangold','ws_welder'],T:8.2}
];
function cur(){var i=+LS.g('pick');return INTROS[i>=0&&i<INTROS.length?i:0]}
var css=document.createElement('style');css.textContent=
'#sfi{position:fixed;inset:0;z-index:2147483000;background:#000;color:#fff;font-family:Montserrat,Cairo,sans-serif;overflow:hidden;-webkit-user-select:none;user-select:none}'+
'#sfi canvas{position:absolute;inset:0;width:100%;height:100%}'+
'#sfi .dp{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px 16px calc(env(safe-area-inset-bottom,0px) + 20px);background:radial-gradient(ellipse at 50% 35%,rgba(60,45,10,.55),rgba(0,0,0,.92) 70%)}'+
'#sfi .dp .em{width:min(40vw,160px);filter:drop-shadow(0 0 26px rgba(230,165,31,.55));animation:sfp 2.4s ease-in-out infinite}'+
'@keyframes sfp{50%{transform:scale(1.05);filter:drop-shadow(0 0 40px rgba(255,190,60,.8))}}'+
'#sfi .dp h1{margin:0;font:900 30px Montserrat,sans-serif;letter-spacing:5px;text-align:center;background:linear-gradient(#fff,#cfd8de 45%,#5c6670 50%,#eef3f6 80%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:.6px #e6a51f}'+
'#sfi .dp h2{margin:-6px 0 0;font:800 17px Cairo,sans-serif;color:#e6a51f;text-align:center}'+
'#sfi .dp .who{font:800 14px Montserrat,Cairo,sans-serif;letter-spacing:2px;color:#ffffffb0}'+
'#sfi .go{font:900 28px Montserrat,sans-serif;letter-spacing:7px;color:#111;background:linear-gradient(#ffe9a6,#e0ad45 60%,#a8740f);border:0;min-height:60px;padding:0 46px;clip-path:polygon(8% 0,100% 0,92% 100%,0 100%);box-shadow:0 0 34px rgba(231,198,109,.55);animation:sfg 1.6s ease-in-out infinite;cursor:pointer}'+
'@keyframes sfg{50%{box-shadow:0 0 60px rgba(255,210,110,.9)}}'+
'#sfi .hint{font:700 11px monospace;letter-spacing:2px;color:#9a9a9a}'+
'#sfi .pk{width:100%;max-width:460px;margin-top:6px}#sfi .pk p{margin:0 0 8px;text-align:center;font:800 13px Cairo,Montserrat,sans-serif;color:#e6a51f}'+
'#sfi .pg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}'+
'#sfi .pg button{position:relative;min-height:86px;border-radius:14px;border:1.5px solid #ffffff26;background:#111 center/cover;color:#fff;font:800 11.5px Cairo,Montserrat,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:6px 4px;gap:2px;overflow:hidden;cursor:pointer}'+
'#sfi .pg button:before{content:"";position:absolute;inset:0;background:linear-gradient(transparent 20%,rgba(0,0,0,.85))}'+
'#sfi .pg button *{position:relative}#sfi .pg button i{font-style:normal;font-size:20px}'+
'#sfi .pg button.on{border-color:#ffd166;box-shadow:0 0 0 2px #ffd16666,0 0 22px rgba(255,200,80,.45)}'+
'#sfi .pg button.on:after{content:"✓";position:absolute;top:5px;inset-inline-end:7px;width:20px;height:20px;border-radius:50%;background:#ffd166;color:#111;font:900 13px/20px sans-serif}'+
'#sfi .sk{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);left:0;right:0;text-align:center;font:700 11px monospace;letter-spacing:3px;color:#ffffff80;z-index:3}';
document.head.appendChild(css);

/* blob-cache assets so they also work offline after first play */
var IMC={},SNC={};
function img(k){if(IMC[k])return IMC[k];var i=new Image();i.decoding='async';i.src=B+k+'.jpg';return IMC[k]=i}
function snd(f){if(SNC[f])return SNC[f];return SNC[f]=fetch(B+f).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return URL.createObjectURL(b)}).catch(function(){return B+f})}
var EMB=new Image();EMB.src=B+'emb.png';

function show(){
 if(document.getElementById('sfi'))return;
 var I=document.createElement('div');I.id='sfi';
 function dpHTML(){var c=cur(),L=lang(),n=nm();return '<div class="dp" dir="'+(L==='en'?'ltr':'rtl')+'"><img class="em" src="'+B+'emb.png" alt=""><h1>SPECIAL FORCES</h1><h2>'+t('sf')+'</h2>'+(n?'<div class="who">'+esc(up(n))+' · '+t('ready')+'</div>':'')+'<button type="button" class="go">DEPLOY</button><div class="hint">'+t('tap')+'</div><div class="pk"><p>🎬 '+t('pick')+'</p><div class="pg">'+INTROS.map(function(o,i){return '<button type="button" data-i="'+i+'" class="'+(o===c?'on':'')+'" style="background-image:url('+B+o.img[0]+'.jpg)"><i>'+o.ic+'</i><span>'+(o.n[L]||o.n.en)+'</span></button>'}).join('')+'</div></div></div>'}
 I.innerHTML='<canvas></canvas>'+dpHTML();document.body.appendChild(I);
 INTROS.forEach(function(o){o.img.forEach(img)});snd(cur().snd);
 I.addEventListener('click',function(e){var b=e.target.closest('.pg button');if(b){LS.s('pick',b.dataset.i);I.querySelectorAll('.pg button').forEach(function(x){x.classList.toggle('on',x===b)});snd(cur().snd);try{navigator.vibrate&&navigator.vibrate(25)}catch(_){}return}
  if(e.target.closest('.go'))play(I)});
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

function play(I){
 var C=cur(),au=null,ended=false,raf,T0=performance.now(),P=[],SH=0,FL=0,pt=-1,L=lang(),NAME=up(nm());
 var dp=I.querySelector('.dp');dp&&dp.remove();
 var sk=document.createElement('div');sk.className='sk';sk.textContent=t('skip');I.appendChild(sk);
 snd(C.snd).then(function(u){if(ended)return;try{au=new Audio(u);au.play().catch(function(){})}catch(e){}});
 try{if(window.AudioContext||window.webkitAudioContext){}}catch(e){}
 var cv=I.querySelector('canvas'),x=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),W,H,CA={};
 function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;CA={}}size();window.addEventListener('resize',size);
 function R(a,b){return a+Math.random()*(b-a)}function cl(v){return v<0?0:v>1?1:v}function pr(tt,a,d){return cl((tt-a)/d)}function ez(q){q=cl(q);return 1-Math.pow(1-q,3)}function ei(q){q=cl(q);return q*q*q}function lp(a,b,q){return a+(b-a)*q}
 function ok(i){return i&&i.complete&&i.naturalWidth>0}
 function cover(k,z,fx,fy,al){var im=img(k);if(!ok(im)){return}var s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*(z||1),w=im.naturalWidth*s,h=im.naturalHeight*s;x.save();x.globalAlpha=al==null?1:al;x.drawImage(im,(W-w)*(fx==null?.5:fx),(H-h)*(fy==null?.5:fy),w,h);x.restore()}
 function dim(a){x.fillStyle='rgba(0,0,0,'+a+')';x.fillRect(0,0,W,H)}
 function metal(txt,sz,gold){var key=txt+'|'+(sz|0)+'|'+(gold?1:0);if(CA[key])return CA[key];var font='900 '+sz+'px Montserrat,Arial',m=document.createElement('canvas').getContext('2d');m.font=font;var tw=m.measureText(txt).width,pad=Math.ceil(sz*.35),w=Math.ceil(tw+pad*2),h=Math.ceil(sz*1.3+pad*2),base=h/2+sz*.36,c=document.createElement('canvas');c.width=w*dpr;c.height=h*dpr;var g=c.getContext('2d');g.scale(dpr,dpr);g.font=font;
  g.save();g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=sz*.2;g.shadowOffsetY=sz*.09;g.fillStyle='#000';g.fillText(txt,pad,base);g.restore();
  var gr=g.createLinearGradient(0,base-sz*.85,0,base+sz*.05),st=gold?[[0,'#fff6cf'],[.3,'#ffd77a'],[.48,'#8a5a0a'],[.5,'#3a2503'],[.56,'#c99227'],[.8,'#ffe9a6'],[1,'#a8740f']]:[[0,'#ffffff'],[.3,'#cfd8de'],[.48,'#5c6670'],[.5,'#1a2026'],[.56,'#9aa6b0'],[.8,'#eef3f6'],[1,'#7d8a96']];st.forEach(function(a){gr.addColorStop(a[0],a[1])});g.fillStyle=gr;g.fillText(txt,pad,base);g.lineWidth=Math.max(1,sz*.03);g.strokeStyle=gold?'#fff2c0':'#e6a51f';g.strokeText(txt,pad,base);return CA[key]={c:c,w:w,h:h}}
 function draw(A,cx,cy,sc,al,rot){if(!A||al<=0)return;x.save();x.globalAlpha=cl(al);x.translate(cx,cy);x.rotate(rot||0);x.scale(sc,sc);x.drawImage(A.c,-A.w/2,-A.h/2,A.w,A.h);x.restore()}
 function fitS(txt,maxW,maxS){x.font='900 '+maxS+'px Montserrat,Arial';var w=x.measureText(txt).width;return Math.min(maxS,maxS*maxW/w)}
 function spark(px,py,sp,col){var a=R(0,6.283),v=R(120,560)*sp;P.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-160*sp,l:0,m:R(.3,1),s:R(1,2.6),c:col||0})}
 function hit(n,s,px,py,f){SH=n;FL=f||0;for(var i=0;i<(s||20);i++)spark(px==null?W/2+R(-W*.4,W*.4):px,py==null?H/2:py,1.1);try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}}
 function at(tt,s){return pt<s&&tt>=s}
 function txt(s,px,py,sz,col,al,font){if(al<=0)return;x.save();x.globalAlpha=cl(al);x.textAlign='center';x.font=(font||'900 ')+sz+'px '+(/[\u0600-\u06ff]/.test(s)?'Cairo':'Montserrat')+',Arial';var mw=x.measureText(s).width;if(mw>W*.9){sz*=W*.9/mw;x.font=(font||'900 ')+sz+'px '+(/[\u0600-\u06ff]/.test(s)?'Cairo':'Montserrat')+',Arial'}x.shadowColor='#000';x.shadowBlur=12;x.fillStyle=col||'#fff';x.fillText(s,px,py);x.restore()}
 function emblem(tt,s0,cy,sz){if(tt<s0-.25||!ok(EMB))return;var q=ei(pr(tt,s0-.25,.25)),s=sz||Math.min(W*.36,160),sc=lp(2.6,1,q);x.save();x.globalAlpha=cl(q*3);x.translate(W/2,cy);x.scale(sc,sc);x.shadowColor='rgba(255,190,60,.7)';x.shadowBlur=34;x.drawImage(EMB,-s/2,-s/2,s,s);x.restore();if(at(tt,s0))hit(14,40,W/2,cy,.45)}
 function title(tt,s0,y,gold){var fz=Math.min(fitS('SPECIAL',W*.78,58),W*.78/5.4)*.78;[['SPECIAL',s0-.35,y,-1],['FORCES',s0,y+fz*1.08,1]].forEach(function(o){if(tt<o[1]-.25)return;var q=ei(pr(tt,o[1]-.25,.25));draw(metal(o[0],fz*1.3,gold),W/2+(1-q)*o[3]*W*.6,o[2],lp(2.6,1,q),q*3,-.05+(1-q)*.45*o[3]);if(at(tt,o[1]))hit(16,26,null,o[2],.35)});return y+fz*1.08}
 function nameplate(tt,s0,y){var a=cl((tt-s0)/.35);if(a<=0)return;var w=Math.min(W*.82,340),h=54,q=ez(pr(tt,s0,.35));x.save();x.globalAlpha=a;x.translate(W/2,y);x.scale(lp(.6,1,q),1);x.fillStyle='rgba(0,0,0,.65)';x.strokeStyle='#e6a51f';x.lineWidth=2;x.beginPath();x.moveTo(-w/2+14,-h/2);x.lineTo(w/2,-h/2);x.lineTo(w/2-14,h/2);x.lineTo(-w/2,h/2);x.closePath();x.fill();x.stroke();x.restore();txt(NAME,W/2,y-2,22,'#ffd166',a);txt(t('ready'),W/2,y+19,11.5,'#ffffffc0',a,'800 ');if(at(tt,s0))hit(6,14,W/2,y)}
 function vign(){var v=x.createRadialGradient(W/2,H*.45,Math.min(W,H)*.2,W/2,H*.5,Math.max(W,H)*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.7)');x.fillStyle=v;x.fillRect(0,0,W,H)}
 function sparks(dt){P=P.filter(function(s){s.l+=dt;s.vy+=620*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;return s.l<s.m});x.save();x.globalCompositeOperation='lighter';P.forEach(function(s){var a=1-s.l/s.m;x.strokeStyle=s.c?'rgba(120,255,140,'+a+')':'rgba(255,'+(170+Math.random()*70|0)+',60,'+a+')';x.lineWidth=s.s;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-s.vx*.035,s.y-s.vy*.035);x.stroke()});x.restore()}

 var SCN={
  forge:function(tt){var k=tt<1.7?'ws_grind':tt<3.3?'ws_welder':tt<4.8?'ws_weld':['ws_truck','ws_grind','ws_weld','ws_welder'][Math.floor((tt-4.8)/1.1)%4];cover(k,1.08+.06*((tt*.6)%1),.45,.5);dim(.2+.3*cl((tt-1.5)/.4));
   if(tt<4.8&&Math.random()<.9)for(var i=0;i<4;i++)spark(W*R(.1,.7),H*R(.4,.62),.9);
   var a1=cl((4.7-tt)/.3);txt(t('l1'),W/2+(1-ez(pr(tt,1.8,.4)))*-W*.3,H*.34,24,'#fff',tt>1.8?a1:0);txt(t('l2'),W/2+(1-ez(pr(tt,3.2,.4)))*W*.3,H*.46,24,'#e6a51f',tt>3.2?a1:0);if(at(tt,1.8)||at(tt,3.2))hit(6,20,null,H*.4);
   emblem(tt,4.8,H*.24);var y=title(tt,5.3,H*.47);nameplate(tt,6.2,H*.47+Math.min(W*.2,95)+30);txt(t('fix'),W/2,H*.9,15,'#e6a51f',cl((tt-6.6)/.4))},
  night:function(tt){var k=tt<2.6?'nv_trailn':tt<4.6?'nv_grille':'nv_ws_truck';cover(k,1.05+.04*tt/8,.5,.5);
   x.save();x.globalAlpha=.18;for(var i=0;i<140;i++){x.fillStyle=Math.random()<.5?'#bfffc0':'#002200';x.fillRect(R(0,W),R(0,H),2,2)}x.restore();
   x.fillStyle='rgba(0,40,0,.18)';for(var yy=0;yy<H;yy+=3)x.fillRect(0,yy,W,1);
   var cx=W/2,cy=H*.42,r=Math.min(W,H)*.34,ang=tt*2.4;x.save();x.strokeStyle='rgba(120,255,140,.55)';x.lineWidth=1.5;x.beginPath();x.arc(cx,cy,r,0,6.283);x.stroke();x.beginPath();x.arc(cx,cy,r*.6,0,6.283);x.stroke();x.beginPath();x.moveTo(cx-r,cy);x.lineTo(cx+r,cy);x.moveTo(cx,cy-r);x.lineTo(cx,cy+r);x.stroke();
   var g=x.createLinearGradient(cx,cy,cx+Math.cos(ang)*r,cy+Math.sin(ang)*r);x.fillStyle='rgba(120,255,140,.22)';x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,r,ang-.5,ang);x.closePath();x.fill();x.restore();
   var b=22,m=18;x.save();x.strokeStyle='rgba(150,255,160,.85)';x.lineWidth=3;[[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]].forEach(function(c){x.beginPath();x.moveTo(c[0],c[1]+b*c[3]);x.lineTo(c[0],c[1]);x.lineTo(c[0]+b*c[2],c[1]);x.stroke()});x.restore();
   x.save();x.font='700 11px monospace';x.fillStyle='rgba(150,255,160,.9)';x.fillText('REC ●  '+new Date().toLocaleTimeString('en-GB'),m+8,m+30);x.textAlign='right';x.fillText('NV-4  ZOOM '+(1+tt*.2).toFixed(1)+'x',W-m-8,m+30);x.restore();
   var lines=['> MISSION BRIEFING','> OPERATOR: '+NAME,'> UNIT: SPECIAL FORCES','> '+t('brief')];lines.forEach(function(s,i){var s0=.6+i*.9;if(tt<s0)return;var n=Math.floor((tt-s0)*28),sub=s.slice(0,n);x.save();x.globalAlpha=cl((5.3-tt)/.3);x.font=(/[\u0600-\u06ff]/.test(s)?'800 15px Cairo':'700 14px monospace');x.fillStyle='#b6ffbd';x.shadowColor='#0f0';x.shadowBlur=8;x.textAlign='left';x.fillText(sub+(n<s.length&&Math.floor(tt*6)%2?'▌':''),26,H*.68+i*24);x.restore()});
   if(tt>5.1){x.fillStyle='rgba(0,0,0,'+cl((tt-5.1)/.3)*.55+')';x.fillRect(0,0,W,H)}
   emblem(tt,5.4,H*.25);title(tt,5.9,H*.48,true);nameplate(tt,6.8,H*.48+Math.min(W*.2,95)+30);
   if(at(tt,2.6)||at(tt,4.6)){FL=.5;SH=6}},
  convoy:function(tt){var k=tt<2.2?'trailn':tt<4.2?'ws_truck':tt<5.6?'grille':'mangold';var sp=(tt%2.2);cover(k,1.18-.08*cl(sp/2),.5,.5);dim(.25);
   x.save();x.globalCompositeOperation='lighter';for(var i=0;i<18;i++){var yy=(i*97+tt*600)%H,len=R(60,200);x.strokeStyle='rgba(255,200,120,'+R(.05,.25)+')';x.lineWidth=R(1,3);x.beginPath();var xx=(i*211+tt*1400)%(W+300)-150;x.moveTo(xx,yy);x.lineTo(xx-len,yy);x.stroke()}
   [[.38,.55],[.62,.55]].forEach(function(h){var fl=.5+.5*Math.sin(tt*9+h[0]*10);var g=x.createRadialGradient(W*h[0],H*h[1],0,W*h[0],H*h[1],W*.35);g.addColorStop(0,'rgba(255,240,200,'+(.55*fl)+')');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.fillRect(0,0,W,H)});x.restore();
   if(at(tt,2.2)||at(tt,4.2)||at(tt,5.6)){FL=.6;SH=10;try{navigator.vibrate&&navigator.vibrate(90)}catch(e){}}
   txt(t('conv'),W/2,H*.2,20,'#fff',cl((tt-1)/.4)*cl((5.5-tt)/.3));
   [['12','TRUCKS ON ROAD',.9],['06','BAYS ONLINE',2.4],['100%','READY',3.9]].forEach(function(c,i){var a=cl((tt-c[2])/.3)*cl((5.5-tt)/.3);if(a<=0)return;var y=H*.34+i*70;txt(c[0],W/2,y,40,'#ffd166',a);txt(c[1],W/2,y+22,11,'#ffffffb0',a,'800 ');if(at(tt,c[2]))hit(5,10,W/2,y)});
   emblem(tt,5.7,H*.24);title(tt,6.1,H*.47);nameplate(tt,6.9,H*.47+Math.min(W*.2,95)+30)},
  count:function(tt){var k=['ws_grind','ws_weld','mangold','ws_welder'][Math.floor(tt/.9)%4];cover(k,1.1+.1*((tt/.9)%1),.5,.5);dim(.55);
   ['3','2','1'].forEach(function(n,i){var s0=.5+i*1.1,q=pr(tt,s0,1.1);if(tt<s0||tt>s0+1.1)return;var A=metal(n,Math.min(W*.6,260),true);draw(A,W/2,H*.44,lp(2.2,.9,ez(q*2)),1-ei(q),0);if(at(tt,s0))hit(18,30,W/2,H*.44,.35);
    x.save();x.strokeStyle='rgba(255,209,102,'+(1-q)+')';x.lineWidth=6*(1-q);x.beginPath();x.arc(W/2,H*.44,Math.min(W,H)*.2+q*W*.5,0,6.283);x.stroke();x.restore()});
   if(tt>=3.8&&tt<5){var q=pr(tt,3.8,1.2),A=metal(t('go')==='GO GET IT'?'GO!':'GO!',Math.min(W*.5,220),false);draw(A,W/2,H*.44,lp(3,1,ez(q*3)),1-ei(pr(tt,4.6,.4)));if(at(tt,3.8))hit(22,60,W/2,H*.44,.6);txt(t('go')+' '+NAME,W/2,H*.62,22,'#ffd166',cl((tt-3.9)/.3)*cl((4.9-tt)/.2))}
   emblem(tt,5.1,H*.24);title(tt,5.5,H*.47,true);nameplate(tt,6.3,H*.47+Math.min(W*.2,95)+30);txt(t('fix'),W/2,H*.9,15,'#e6a51f',cl((tt-6.7)/.4))}
 };
 var scene=SCN[C.id];
 function frame(now){if(ended)return;var tt=(now-T0)/1000;if(au&&!au.paused&&au.currentTime>0&&Math.abs(au.currentTime-tt)<1.5)tt=au.currentTime;var dt=Math.min(.05,(now-(frame.l||now))/1000);frame.l=now;
  x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#000';x.fillRect(0,0,W,H);x.save();if(SH)x.translate(R(-SH,SH),R(-SH,SH));
  try{scene(tt)}catch(e){}sparks(dt);x.restore();
  if(FL>0){x.fillStyle=C.id==='night'?'rgba(180,255,190,'+FL+')':'rgba(255,230,170,'+FL+')';x.fillRect(0,0,W,H);FL=Math.max(0,FL-dt*3)}SH=Math.max(0,SH-dt*45);vign();
  var fo=cl((tt-(C.T-.7))/.7);if(fo>0){x.fillStyle='rgba(0,0,0,'+fo+')';x.fillRect(0,0,W,H)}pt=tt;if(tt>C.T){end();return}raf=requestAnimationFrame(frame)}
 function end(){if(ended)return;ended=true;cancelAnimationFrame(raf);try{au&&au.pause()}catch(e){}LS.s('last',Date.now());I.style.transition='opacity .45s';I.style.opacity='0';setTimeout(function(){I.remove()},480)}
 raf=requestAnimationFrame(frame);setTimeout(function(){I.addEventListener('click',end)},700);
 window.__sfiEnd=end;
}
window.__sfiShow=show;window.__sfiList=INTROS;window.__sfiPick=function(i){LS.s('pick',i)};
function boot(){show()}
if(document.readyState!=='loading')boot();else document.addEventListener('DOMContentLoaded',boot);
/* back after 10+ minutes away = same as tapping the icon again */
var hid=0;document.addEventListener('visibilitychange',function(){if(document.hidden){hid=Date.now()}else if(hid&&Date.now()-hid>6e5){hid=0;show()}});
})();
