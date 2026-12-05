/* v5.25 «Installer l'app»: device-aware install guide. Opened by chInstall(lang): gate button, Plus row, or the #install link. */
(function(){
var CSS='#chi{position:fixed;inset:0;z-index:999;overflow:auto;-webkit-overflow-scrolling:touch;font-family:"Poppins","Segoe UI",sans-serif;font-size:15.5px;line-height:1.6;color:#1b2a4a;text-align:start;direction:ltr;--soft:#5b6582;--paper:rgba(255,250,246,.97);--line:#efd6c6;--chip:#f7e7dc;--terra:#d9643f;--shadow:0 1px 2px rgba(31,58,104,.08),0 12px 30px rgba(31,58,104,.14);background:radial-gradient(70% 50% at 0% 0%,#e8794f 0%,rgba(232,121,79,0) 70%),radial-gradient(80% 55% at 100% 105%,#1f3a68 0%,rgba(31,58,104,0) 70%),linear-gradient(170deg,#f8e2d4 0%,#f3e9e2 50%,#dfe4ef 100%);animation:chiin .25s ease-out}'+
'@keyframes chiin{from{opacity:0;transform:translateY(20px)}}'+
'#chi button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0}'+
'#chi .chibar{position:sticky;top:0;display:flex;justify-content:flex-end;padding:12px 16px;padding-top:max(12px,env(safe-area-inset-top))}'+
'#chi .chix{width:42px;height:42px;border-radius:14px;background:var(--paper);box-shadow:var(--shadow);font-size:18px;font-weight:700}'+
'#chi .chimain{max-width:520px;margin:0 auto;padding:0 16px 50px;display:flex;flex-direction:column;gap:14px}'+
'#chi h1{font-size:24px;line-height:1.25;margin:0;color:#1b2a4a}#chi h2{font-size:15.5px;margin:6px 0 0;color:#1b2a4a}#chi p{margin:0}#chi .chimuted{color:var(--soft)}#chi .chismall{font-size:13.5px}'+
'#chi .chicard{background:var(--paper);border-radius:22px;padding:18px;box-shadow:var(--shadow);display:flex;flex-direction:column;gap:12px}'+
'#chi .chihero{text-align:center;align-items:center}#chi .chihero img{width:80px;height:80px;border-radius:20px;box-shadow:var(--shadow)}'+
'#chi .chidev{display:inline-block;background:var(--chip);border-radius:20px;padding:4px 12px;font-size:13px;font-weight:600}'+
'#chi .cbtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:50px;padding:13px 18px;border-radius:16px;font-weight:700;font-size:16px;color:#fff;background:linear-gradient(135deg,#f08a5d,#d9643f 55%,#b84a2a);box-shadow:0 8px 22px -6px rgba(217,100,63,.55);text-align:center}'+
'#chi .cbtn.ghost{background:transparent;color:#1b2a4a;box-shadow:inset 0 0 0 2px var(--line)}'+
'#chi .chisteps{display:flex;flex-direction:column;gap:12px;margin:0;padding:0;list-style:none}'+
'#chi .chisteps li{display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:start}'+
'#chi .chisteps .chino{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#f08a5d,#d9643f);color:#fff;font-weight:700;display:grid;place-items:center}'+
'#chi .chiic{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:26px;padding:0 6px;border-radius:7px;background:#fff;box-shadow:inset 0 0 0 1.5px #c9d1e0;vertical-align:middle;font-weight:700;color:#1d6ad6;margin:0 2px}'+
'#chi .chiic svg{width:17px;height:17px;stroke:#1d6ad6;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
'#chi .chiwarn{background:#fff1e6;border-radius:14px;padding:12px 14px;border-inline-start:4px solid var(--terra)}'+
'#chi .chidone{background:#dcf4e7;border-radius:14px;padding:12px 14px;border-inline-start:4px solid #1C9A57}'+
'#chi details{background:var(--paper);border-radius:18px;box-shadow:var(--shadow);padding:4px 16px}#chi details summary{cursor:pointer;font-weight:700;padding:12px 0}'+
'#chi .chitoast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#1f3a68;color:#fff;padding:10px 18px;border-radius:14px;font-size:14px;z-index:1000}';
var T={
 brand:['Code Humain','Human Code'],
 h1:['Installer l’app sur ton téléphone','Install the app on your phone'],
 sub:['Une icône sur ton écran d’accueil, comme une vraie app. Gratuit, 20 secondes, rien à télécharger du Store.','An icon on your home screen, like a real app. Free, 20 seconds, nothing to download from a store.'],
 detected:['Détecté : %d','Detected: %d'],
 now:['📲 Installer maintenant','📲 Install now'],
 installed:['C’est installé ✓ Ouvre « Code Humain » depuis ton écran d’accueil et tape ton code.','Installed ✓ Open “Human Code” from your home screen and enter your code.'],
 already:['L’app est déjà installée sur cet appareil ✓','The app is already installed on this device ✓'],
 after:['Ensuite : ouvre l’icône Code Humain et tape le code reçu sur WhatsApp.','Then: open the Human Code icon and enter the code you received on WhatsApp.'],
 open:['Ouvrir l’app dans le navigateur','Open the app in the browser'],
 copy:['🔗 Copier le lien','🔗 Copy the link'], copied:['Lien copié ✓','Link copied ✓'],
 other:['Autre téléphone ou navigateur ?','Another phone or browser?'],
 /* device names */
 d_ios_safari:['iPhone · Safari','iPhone · Safari'], d_ios_chrome:['iPhone · Chrome','iPhone · Chrome'], d_ios_other:['iPhone · autre navigateur','iPhone · other browser'],
 d_inapp:['Navigateur intégré (Facebook, Instagram, TikTok…)','In-app browser (Facebook, Instagram, TikTok…)'],
 d_and_chrome:['Android · Chrome','Android · Chrome'], d_and_samsung:['Android · Samsung Internet','Android · Samsung Internet'], d_and_firefox:['Android · Firefox','Android · Firefox'], d_and_other:['Android','Android'],
 d_desk:['Ordinateur','Computer'], d_mac_safari:['Mac · Safari','Mac · Safari'],
 /* warnings */
 w_inapp:['Tu es dans le navigateur de Facebook, Instagram ou TikTok : on ne peut pas installer d’ici. Ouvre d’abord la page dans %b.','You are inside the Facebook, Instagram or TikTok browser: installing is not possible here. First open the page in %b.'],
 w_inapp_s:['Touche ⋯ ou ⋮ en haut à droite → « Ouvrir dans le navigateur ». Ou copie le lien et colle-le dans %b.','Tap ⋯ or ⋮ at the top right → “Open in browser”. Or copy the link and paste it into %b.'],
 w_ios_other:['Sur iPhone, l’installation marche dans Safari (ou Chrome). Copie le lien et ouvre-le dans Safari.','On iPhone, installing works in Safari (or Chrome). Copy the link and open it in Safari.'],
 w_ff_desk:['Firefox sur ordinateur ne sait pas installer les apps web. Utilise Chrome ou Edge, ou installe-la sur ton téléphone.','Firefox on computers can’t install web apps. Use Chrome or Edge, or install it on your phone.'],
 /* steps */
 ios1:['Touche le bouton Partager %s en bas de l’écran (en haut sur iPad).','Tap the Share button %s at the bottom of the screen (top on iPad).'],
 ios2:['Fais défiler et touche « Sur l’écran d’accueil » %p.','Scroll down and tap “Add to Home Screen” %p.'],
 ios3:['Touche « Ajouter » en haut à droite.','Tap “Add” at the top right.'],
 iosc1:['Touche le bouton Partager %s à droite de la barre d’adresse.','Tap the Share button %s on the right of the address bar.'],
 and1:['Touche le menu %m en haut à droite.','Tap the menu %m at the top right.'],
 and2:['Touche « Installer l’application » (ou « Ajouter à l’écran d’accueil »).','Tap “Install app” (or “Add to Home screen”).'],
 and3:['Confirme avec « Installer ».','Confirm with “Install”.'],
 sam1:['Touche le menu %h en bas à droite.','Tap the menu %h at the bottom right.'],
 sam2:['Touche « Ajouter la page à » → « Écran d’accueil ».','Tap “Add page to” → “Home screen”.'],
 sam3:['Confirme avec « Ajouter ».','Confirm with “Add”.'],
 ff1:['Touche le menu %m.','Tap the menu %m.'],
 ff2:['Touche « Installer » (ou « Ajouter à l’écran d’accueil »).','Tap “Install” (or “Add to Home screen”).'],
 desk1:['Clique sur l’icône d’installation %i à droite de la barre d’adresse.','Click the install icon %i on the right of the address bar.'],
 desk2:['Ou : menu %m → « Installer Code Humain » (Edge : « Applications » → « Installer »).','Or: menu %m → “Install Human Code” (Edge: “Apps” → “Install”).'],
 mac1:['Menu « Fichier » → « Ajouter au Dock ».','“File” menu → “Add to Dock”.'],
 g_ios:['iPhone / iPad (Safari)','iPhone / iPad (Safari)'], g_and:['Android (Chrome)','Android (Chrome)'], g_sam:['Samsung Internet','Samsung Internet'], g_desk:['Ordinateur (Chrome / Edge)','Computer (Chrome / Edge)']
};
var ICON={
 share:'<span class="chiic"><svg viewBox="0 0 24 24"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11H5v10h14V11h-1"/></svg></span>',
 plus:'<span class="chiic"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg></span>',
 menu:'<span class="chiic">⋮</span>', ham:'<span class="chiic">≡</span>',
 inst:'<span class="chiic"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 8v6M9 11l3 3 3-3M8 21h8"/></svg></span>'
};
var lang='fr', ua=navigator.userAgent||'';
var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var android=/Android/.test(ua);
var inapp=/FBAN|FBAV|FB_IAB|Instagram|Musical_ly|TikTok|Bytedance|Snapchat|Line\/|MicroMessenger|LinkedInApp/.test(ua);
var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
var dev;
if(inapp) dev='inapp';
else if(ios) dev=/CriOS/.test(ua)?'ios_chrome':(/FxiOS|EdgiOS|OPiOS|GSA\//.test(ua)?'ios_other':'ios_safari');
else if(android) dev=/SamsungBrowser/.test(ua)?'and_samsung':(/Firefox/.test(ua)?'and_firefox':(/Chrome/.test(ua)?'and_chrome':'and_other'));
else dev=(/Macintosh/.test(ua)&&/Safari/.test(ua)&&!/Chrome|Edg|Firefox/.test(ua))?'mac_safari':(/Firefox/.test(ua)?'desk_ff':'desk');
var deferred=null, done=false, open=false, box=null;
var APP=location.href.split('#')[0].split('?')[0].replace(/[^\/]*$/,'');
function t(k){ var s=T[k][lang==='en'?1:0]; if(lang!=='en') s=s.replace(/ ([?:!;»])/g,' $1').replace(/« /g,'« ');
  return s.replace('%s',ICON.share).replace('%p',ICON.plus).replace('%m',ICON.menu).replace('%h',ICON.ham).replace('%i',ICON.inst); }
var STEPS={ios_safari:['ios1','ios2','ios3'],ios_chrome:['iosc1','ios2','ios3'],and_chrome:['and1','and2','and3'],and_other:['and1','and2','and3'],and_samsung:['sam1','sam2','sam3'],and_firefox:['ff1','ff2'],desk:['desk1','desk2'],mac_safari:['mac1']};
function steps(a){ return '<ol class="chisteps">'+a.map(function(k,i){ return '<li><span class="chino">'+(i+1)+'</span><div>'+t(k)+'</div></li>'; }).join('')+'</ol>'; }
function body(){
  if(standalone) return '<div class="chidone">'+t('already')+'</div>';
  if(done) return '<div class="chidone">'+t('installed')+'</div>';
  var h='';
  if(deferred) h+='<button class="cbtn" data-ci="prompt">'+t('now')+'</button>';
  if(dev==='inapp'){ var b=ios?'Safari':'Chrome'; h+='<div class="chiwarn"><b>'+t('w_inapp').replace('%b',b)+'</b><br><span class="chismall">'+t('w_inapp_s').replace('%b',b)+'</span></div><button class="cbtn" data-ci="copy">'+t('copy')+'</button>'; }
  else if(dev==='ios_other') h+='<div class="chiwarn">'+t('w_ios_other')+'</div><button class="cbtn" data-ci="copy">'+t('copy')+'</button>'+steps(STEPS.ios_safari);
  else if(dev==='desk_ff') h+='<div class="chiwarn">'+t('w_ff_desk')+'</div>';
  else if(!deferred) h+=steps(STEPS[dev]);
  return h+'<p class="chismall chimuted">'+t('after')+'</p>';
}
function render(){ if(!box) return;
  var dn=T['d_'+dev]?t('d_'+dev):(dev==='desk_ff'?'Firefox':t('d_desk'));
  box.querySelector('.chimain').innerHTML=
   '<div class="chicard chihero"><img src="icon-512.png" alt=""><h1>'+t('h1')+'</h1><p class="chimuted">'+t('sub')+'</p><span class="chidev">'+t('detected').replace('%d',dn)+'</span></div>'+
   '<div class="chicard">'+body()+'</div>'+
   '<details><summary>'+t('other')+'</summary><div class="chicard" style="box-shadow:none;background:none;padding:4px 0 14px">'+
   '<h2>'+t('g_ios')+'</h2>'+steps(STEPS.ios_safari)+'<h2>'+t('g_and')+'</h2>'+steps(STEPS.and_chrome)+'<h2>'+t('g_sam')+'</h2>'+steps(STEPS.and_samsung)+'<h2>'+t('g_desk')+'</h2>'+steps(STEPS.desk)+
   '</div></details><button class="cbtn ghost" data-ci="copy">'+t('copy')+'</button>'; }
function toast(s){ var d=document.createElement('div'); d.className='chitoast'; d.textContent=s; box.appendChild(d); setTimeout(function(){ d.remove(); },1600); }
function close(){ open=false; if(box){ box.remove(); box=null; } document.documentElement.style.overflow=''; if(location.hash==='#install') try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){} }
function onClick(e){
  if(e.target.closest('.chix')){ close(); return; }
  var b=e.target.closest('[data-ci]'); if(!b) return;
  if(b.dataset.ci==='prompt'&&deferred){ deferred.prompt(); deferred.userChoice.then(function(c){ if(c.outcome==='accepted') done=true; deferred=null; render(); }); }
  if(b.dataset.ci==='copy'){ var u=APP+'#install'; (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){ toast(t('copied')); },function(){ window.prompt('',u); }); }
}
addEventListener('beforeinstallprompt',function(e){ e.preventDefault(); deferred=e; if(open) render(); });
addEventListener('appinstalled',function(){ done=true; deferred=null; if(open) render(); });
window.chIsStandalone=function(){ return standalone; };
window.chInstall=function(l){ lang=(l==='en')?'en':'fr';
  if(!document.getElementById('chicss')){ var st=document.createElement('style'); st.id='chicss'; st.textContent=CSS; document.head.appendChild(st); }
  if(!box){ box=document.createElement('div'); box.id='chi'; box.setAttribute('role','dialog'); box.innerHTML='<div class="chibar"><button class="chix" aria-label="Close">✕</button></div><div class="chimain"></div>'; box.addEventListener('click',onClick); document.body.appendChild(box); }
  open=true; document.documentElement.style.overflow='hidden'; render(); };
function auto(){ if(location.hash==='#install'){ var l='fr'; try{ l=JSON.parse(localStorage.getItem('sn5_lang'))||JSON.parse(localStorage.getItem('ch_t_lang'))||'fr'; }catch(e){} window.chInstall(l); } }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){ setTimeout(auto,300); }); else setTimeout(auto,300);
})();
