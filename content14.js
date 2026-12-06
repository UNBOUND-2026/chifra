/* v5.19: original cartoon avatars, one per profile (D man with beard, I woman with curls, S man with moustache, C woman with bun and glasses).
   They pop in on every appearance, wave, blink, and wave again with a greeting on each touch. Plus the two-colour «toi / l'autre» card. */
var AV_SKIN = {D:'#e2a679', I:'#f0bf97', S:'#d9996b', C:'#f3c9a5'};
var AV_CLOTH = {D:'#c0392b', I:'#f2b300', S:'#1c9a57', C:'#1d6ad6'};
var AV_HI = {D:L('أهلا! 👊','Salut ! 👊'), I:L('عسلامة!! 🎉','Coucou !! 🎉'), S:L('مرحبا بيك 🌿','Bienvenue 🌿'), C:L('صباح الخير 👓','Bonjour 👓')};
var AV_DEFG = {D:'m', I:'f', S:'m', C:'f'};
function avG(k,g){ return g==='m'||g==='f'?g:AV_DEFG[k]||'m'; }
function avatarSvg(k,g){
  g=avG(k,g); var sk=AV_SKIN[k]||'#e8b48a', cl=AV_CLOTH[k]||'#888', dk='#2b1d14', br2='#4a2a17', o='', v=k+g;
  /* long hair behind the body (women) */
  if(v==='Df') o+='<path d="M30 50 Q28 20 60 18 Q92 20 90 50 L92 80 Q76 86 60 84 Q44 86 28 80Z" fill="#1f1410"/>';
  if(v==='Sf') o+='<path d="M30 48 Q28 20 60 19 Q92 20 90 48 L96 104 Q78 96 60 96 Q42 96 24 104Z" fill="#6a3f24"/>';
  if(v==='If') o+='<g fill="'+br2+'"><circle cx="34" cy="44" r="13"/><circle cx="86" cy="44" r="13"/><circle cx="30" cy="62" r="11"/><circle cx="90" cy="62" r="11"/><circle cx="34" cy="78" r="9"/><circle cx="86" cy="78" r="9"/></g>';
  if(v==='Cf') o+='<circle cx="60" cy="18" r="11" fill="#2a1a12"/>';
  /* body + clothes */
  o+='<path d="M14 124 Q16 90 60 86 Q104 90 106 124Z" fill="'+cl+'"/>';
  if(k==='D'||k==='C') o+='<path d="M48 88 L60 108 L72 88 Q60 92 48 88Z" fill="#fff"/><path d="M48 88 L58 112 L44 104Z M72 88 L62 112 L76 104Z" fill="rgba(0,0,0,.18)"/>';
  if(v==='Cm') o+='<path d="M58 92 L62 92 L64 108 L60 113 L56 108Z" fill="#0f2f63"/>';
  if(k==='I') o+= g==='m' ? '<path d="M50 88 L60 98 L70 88" fill="#fff3c4"/><path d="M50 88 L60 98 L70 88" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="2"/>' : '<path d="M46 88 Q60 100 74 88" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="3"/>';
  if(k==='S') o+='<path d="M50 88 L60 100 L70 88" fill="#f5efe2"/><circle cx="60" cy="106" r="2" fill="rgba(0,0,0,.25)"/><circle cx="60" cy="115" r="2" fill="rgba(0,0,0,.25)"/>';
  o+='<rect x="52" y="74" width="16" height="16" rx="6" fill="'+sk+'"/>';
  o+='<g class="avhead">';
  o+='<circle cx="34" cy="54" r="6" fill="'+sk+'"/><circle cx="86" cy="54" r="6" fill="'+sk+'"/>';
  o+='<ellipse cx="60" cy="50" rx="26" ry="29" fill="'+sk+'"/>';
  /* hair on top */
  if(v==='Dm') o+='<path d="M34 44 Q34 20 60 20 Q86 20 86 44 Q80 32 70 31 Q60 36 48 31 Q38 34 34 44Z" fill="'+dk+'"/><path d="M35 54 Q36 82 60 84 Q84 82 85 54 Q82 66 76 70 Q60 64 44 70 Q38 66 35 54Z" fill="'+dk+'"/>';
  if(v==='Df') o+='<path d="M33 52 Q30 20 60 20 Q90 20 87 52 Q84 34 64 30 Q50 40 36 40 Q34 44 33 52Z" fill="#1f1410"/><circle cx="35" cy="62" r="2.4" fill="#c0392b"/><circle cx="85" cy="62" r="2.4" fill="#c0392b"/>';
  if(v==='If') o+='<path d="M33 46 Q32 18 60 18 Q90 18 87 46 Q80 30 66 28 Q56 36 40 34 Q35 38 33 46Z" fill="'+br2+'"/><circle cx="35" cy="64" r="2.6" fill="#f2b300"/><circle cx="85" cy="64" r="2.6" fill="#f2b300"/>';
  if(v==='Im') o+='<g fill="'+br2+'"><circle cx="40" cy="30" r="8"/><circle cx="50" cy="24" r="8"/><circle cx="61" cy="22" r="8"/><circle cx="72" cy="24" r="8"/><circle cx="81" cy="31" r="8"/><circle cx="36" cy="40" r="6"/><circle cx="85" cy="40" r="6"/></g>';
  if(v==='Sm') o+='<path d="M34 46 Q35 22 60 22 Q85 22 86 46 Q84 36 76 33 Q60 30 44 33 Q36 36 34 46Z" fill="#6b6460"/><path d="M47 66 Q53 62 60 65 Q67 62 73 66 Q67 69 60 67 Q53 69 47 66Z" fill="#4b4440"/>';
  if(v==='Sf') o+='<path d="M34 48 Q32 22 60 21 Q88 22 86 48 Q78 30 60 31 Q44 30 34 48Z" fill="#6a3f24"/><circle cx="35" cy="63" r="2.2" fill="#e8d7a8"/><circle cx="85" cy="63" r="2.2" fill="#e8d7a8"/>';
  if(v==='Cf') o+='<path d="M34 46 Q33 22 60 22 Q87 22 86 46 Q82 32 60 30 Q40 31 34 46Z" fill="#2a1a12"/>';
  if(v==='Cm') o+='<path d="M34 44 Q33 21 60 21 Q87 21 86 44 Q84 33 72 30 L50 30 Q40 32 34 44Z" fill="#2a1a12"/><path d="M50 30 Q56 26 70 27" fill="none" stroke="#4a3426" stroke-width="2"/>';
  /* brows */
  var bc = k==='D'?(g==='m'?dk:'#1f1410'):k==='I'?br2:k==='S'?(g==='m'?'#4b4440':'#6a3f24'):'#2a1a12';
  o+= k==='D'?'<path d="M43 40 L56 43 M77 40 L64 43" stroke="'+bc+'" stroke-width="'+(g==='m'?3.2:2.4)+'" stroke-linecap="round"/>'
     : k==='I'?'<path d="M43 39 Q50 34 56 38 M64 38 Q70 34 77 39" fill="none" stroke="'+bc+'" stroke-width="2.6" stroke-linecap="round"/>'
     : k==='S'?'<path d="M44 41 Q50 39 56 41 M64 41 Q70 39 76 41" fill="none" stroke="'+bc+'" stroke-width="2.6" stroke-linecap="round"/>'
     : '<path d="M44 40 L56 40 M64 40 L76 40" stroke="'+bc+'" stroke-width="2.4" stroke-linecap="round"/>';
  /* eyes */
  o+='<g class="aveyes"><ellipse cx="50" cy="50" rx="5.6" ry="6.6" fill="#fff"/><ellipse cx="70" cy="50" rx="5.6" ry="6.6" fill="#fff"/><circle cx="51" cy="51" r="3.3" fill="#1b1410"/><circle cx="71" cy="51" r="3.3" fill="#1b1410"/><circle cx="52.2" cy="49.6" r="1.1" fill="#fff"/><circle cx="72.2" cy="49.6" r="1.1" fill="#fff"/></g>';
  if(g==='f') o+='<path d="M44.5 44.5 L43 42.5 M75.5 44.5 L77 42.5" stroke="#1b1410" stroke-width="1.4" stroke-linecap="round"/>';
  if(k==='C') o+='<g fill="none" stroke="#1d3a6b" stroke-width="2"><circle cx="50" cy="50" r="9"/><circle cx="70" cy="50" r="9"/><path d="M59 50 L61 50"/></g>';
  o+='<circle cx="42" cy="61" r="4.5" fill="#ff7b7b" opacity=".35"/><circle cx="78" cy="61" r="4.5" fill="#ff7b7b" opacity=".35"/>';
  /* mouth */
  o+= k==='S' ? '<path d="M52 71 Q60 77 68 71" fill="none" stroke="#7a2a22" stroke-width="2.6" stroke-linecap="round"/>'
     : '<path d="M49 68 Q60 81 71 68 Q60 72 49 68Z" fill="#8e2a22"/><path d="M51 68.6 Q60 71.5 69 68.6 L68 70.4 Q60 72.6 52 70.4Z" fill="#fff"/>';
  if(g==='f' && k!=='S') o+='<path d="M49 68 Q60 72 71 68" fill="none" stroke="#c0392b" stroke-width="1.6"/>';
  o+='</g>';
  o+='<g class="avarm"><path d="M92 104 Q106 92 106 72" fill="none" stroke="'+cl+'" stroke-width="11" stroke-linecap="round"/><circle cx="106" cy="66" r="7.5" fill="'+sk+'"/><path d="M101 60 L100 55 M105 58 L105 52 M109 59 L110 54" stroke="'+sk+'" stroke-width="3.2" stroke-linecap="round"/></g>';
  return '<span class="av av-'+k+'" data-k="'+k+'"><svg viewBox="0 0 120 124" aria-hidden="true">'+o+'</svg></span>';
}
function avatar(k,g){ g=avG(k,g); var src=(typeof AVIMG!=='undefined')&&AVIMG[k+g];
  if(!src) return avatarSvg(k,g);
  return '<span class="av av3 av-'+k+'" data-k="'+k+'"><img src="'+src+'" alt="" draggable="false"><span class="avhand">👋</span></span>'; }
function myAv(){ return S.me?avatar(S.me.t,S.sex):''; }
function pAv(p){ return avatar(p.t,p.g); }
/* coach: your own avatar speaks to you */
var CO = {
  hi:L('أهلا %n! 👋','Salut %n ! 👋'), hi0:L('أهلا! 👋','Salut ! 👋'),
  str:L('قوّتك اليوم: «%x». استعملها بوعي.','Ta force du jour : « %x ». Utilise-la consciemment.'),
  bl:L('ردّ بالك اليوم: «%x». لاحظها مرّة وحدة على الأقل.','Vigilance du jour : « %x ». Repère-le au moins une fois.'),
  with:L('مع %n: %x','Avec %n : %x'),
  lrn0:L('يلّا نبداو الدفتر؟ 10 دقايق برك للمحور الأول.','On commence le carnet ? 10 minutes pour le premier module.'),
  lrn:L('برافو، كمّلت %c من 6. المحور الجاي يستنّاك!','Bravo, %c modules sur 6. Le suivant t’attend !'),
  lrnd:L('كمّلت الدفتر الكل 🏅 نفتخر بيك!','Carnet terminé 🏅 Je suis fier de toi !'),
  me:L('هاذي شفرتك. أنا معاك في كل بلاصة في التطبيقة.','Voilà ton code. Je t’accompagne partout dans l’app.'),
  pick:L('اختار الكوتش متاعك','Choisis ton coach'), pick_d:L('هو اللي باش يرافقك في التطبيقة.','C’est lui qui t’accompagne dans l’app.'), man:L('راجل','Homme'), woman:L('مرا','Femme'),
  sex:L('أنا','Je suis'), sexp:L('راجل ولا مرا؟','Homme ou femme ?')
};
function coach(html){ if(!S.me) return ''; return '<div class="coach t-'+S.me.t+'"><span class="coach-av avbox">'+myAv()+'</span><div class="cbub">'+html+'</div></div>'; }
function coachHome(){ if(!S.me) return '';
  if(!S.sex) return '<div class="card coachpick t-'+S.me.t+'"><b>'+t(CO.pick)+'</b><small class="muted">'+t(CO.pick_d)+'</small><div class="cprow"><button data-act="setsex" data-v="m"><span class="avbox">'+avatar(S.me.t,'m')+'</span>'+t(CO.man)+'</button><button data-act="setsex" data-v="f"><span class="avbox">'+avatar(S.me.t,'f')+'</span>'+t(CO.woman)+'</button></div></div>';
  var T=TYPES[S.me.t], d=Math.floor(Date.now()/864e5), nm=store.get('myname',''), arr=d%2?T.blind:T.strengths, x=arr[d%arr.length];
  return coach('<b>'+(nm?t(CO.hi).replace('%n',esc(nm)):t(CO.hi0))+'</b><br>'+t(d%2?CO.bl:CO.str).replace('%x',esc(t(x))));
}
function coachGuide(p){ if(!S.me||!p.t||!FLEX[S.me.t]||!FLEX[S.me.t][p.t]) return ''; return coach(t(CO.with).replace('%n','<b>'+esc(p.n)+'</b>').replace('%x',esc(t(FLEX[S.me.t][p.t].adapt)))); }
function coachLearn(){ var n=learnCount(); return coach(n===0?t(CO.lrn0):n>=LEARN.length?t(CO.lrnd):t(CO.lrn).replace('%c',n)); }
function sexSeg(act,val){ return '<div class="seg">'+[['m','👨 '+t(CO.man)],['f','👩 '+t(CO.woman)]].map(function(o){ return '<button class="'+(val===o[0]?'on':'')+'" data-act="'+act+'" data-v="'+o[0]+'">'+o[1]+'</button>'; }).join('')+'</div>'; }
/* the two-colour «toi / l'autre» card */
function duoCard(me,p){
  function side(k,lab,cls,g,av){ var T=TYPES[k]; return '<div class="duo-s t-'+k+' '+cls+'"><div class="duo-av">'+(av||avatar(k,g))+'</div><span class="duo-lab">'+lab+'</span><b class="duo-tn">'+(cls==='a'?tnMe(k):tn(k))+'</b><ul>'+T.strengths.slice(0,3).map(function(x){ return '<li>'+esc(t(x))+'</li>'; }).join('')+'</ul></div>'; }
  return '<div class="duo">'+side(me,u('you'),'a',S.sex)+side(p.t,esc(p.n),'b',p.g,pAv(p))+'</div>';
}
/* touch: wave + greeting bubble; never blocks the tap underneath */
document.addEventListener('pointerdown',function(e){ var a=e.target.closest&&e.target.closest('.av'); if(!a) return;
  a.classList.remove('tap'); void a.offsetWidth; a.classList.add('tap');
  var old=a.querySelector('.avbub'); if(old) old.remove();
  var b=document.createElement('span'); b.className='avbub'; b.textContent=t(AV_HI[a.dataset.k]||AV_HI.D); a.appendChild(b);
  setTimeout(function(){ if(b.parentNode) b.remove(); },1600);
},{passive:true});
/* v5.20: 3D tilt that follows the finger on cards and doors */
(function(){ var SEL='.door,.person,.mecard,.lhome,.lmod,.duo,.exc', cur=null;
  function reset(){ if(cur){ cur.style.transform=''; cur=null; } }
  document.addEventListener('pointerdown',function(e){ var el=e.target.closest&&e.target.closest(SEL); if(!el) return; cur=el; el.classList.add('tilt'); move(e); },{passive:true});
  function move(e){ if(!cur) return; var r=cur.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    if(x<-.6||x>.6||y<-.6||y>.6){ reset(); return; }
    cur.style.transform='perspective(700px) rotateX('+(-y*8).toFixed(2)+'deg) rotateY('+(x*10).toFixed(2)+'deg) scale(.985)'; }
  document.addEventListener('pointermove',move,{passive:true});
  ['pointerup','pointercancel','scroll'].forEach(function(ev){ document.addEventListener(ev,reset,{passive:true,capture:true}); });
})();
