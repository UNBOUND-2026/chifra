/* v5.12: three tools moved from the old «boîte à outils» (classic.html) into the new app:
   1) work test compared with the natural profile, 2) team map, 3) spotting a profile in 30 seconds. */
var T6 = {
  work_t:  {ar:'وفي الخدمة؟', fr:'Et au travail ?'},
  work_d:  {ar:'12 سؤال على الخدمة برك، دقيقتين. نشوفو إذا تتبدّل كي تخدم.', fr:'12 questions sur le travail seulement, deux minutes. Pour voir si vous changez au travail.'},
  work_go: {ar:'إبدا تست الخدمة', fr:'Faire le test travail'},
  work_redo:{ar:'↻ عاود تست الخدمة', fr:'↻ Refaire le test travail'},
  work_q:  {ar:'في الخدمة', fr:'Au travail'},
  work_res:{ar:'في الخدمة انت %w. بطبيعتك انت %n.', fr:'Au travail vous êtes %w. Naturellement vous êtes %n.'},
  gap:     {ar:'الفرق', fr:'Écart'},
  gap_lo:  {ar:'تقريب نفس الشخص في الخدمة وفي الدار. هذا يريّح.', fr:'Presque la même personne au travail et ailleurs. C’est reposant.'},
  gap_mid: {ar:'تتأقلم شوية في الخدمة. عادي، أما ردّ بالك من التعب في آخر النهار.', fr:'Vous vous adaptez un peu au travail. Normal, mais surveillez la fatigue en fin de journée.'},
  gap_hi:  {ar:'تبدّل برشا في الخدمة. تعيش ضد طبيعتك ساعات كل نهار، وهذا يتعب. لوّج على مهام تشبهلك أكثر.', fr:'Vous changez beaucoup au travail. Des heures par jour contre votre nature, ça épuise. Cherchez des missions qui vous ressemblent davantage.'},
  map_t:   {ar:'خريطة الفريق', fr:'Carte de l’équipe'},
  map_d:   {ar:'الفوق: سريعين. اللوطة: هاديين. اليمين والشمال: الخدمة ولا الناس.', fr:'En haut : rapides. En bas : posés. D’un côté la tâche, de l’autre les personnes.'},
  map_me:  {ar:'أنا', fr:'Moi'},
  map_miss:{ar:'ما فماش %t في الفريق: ينقصكم «%s».', fr:'Personne de profil %t dans l’équipe : il vous manque « %s ».'},
  map_many:{ar:'أغلب الفريق %t: ردّ بالك من «%b».', fr:'L’équipe est surtout %t : attention à « %b ».'},
  map_need:{ar:'زيد زميلين ولا أكثر باش تتبان الخريطة.', fr:'Ajoutez au moins deux collègues pour voir la carte.'},
  read_row:{ar:'كيفاش تعرف شخصية في 30 ثانية', fr:'Repérer un profil en 30 secondes'},
  read_sub:{ar:'جوج أسئلة وعلامات بسيطة', fr:'Deux questions et des signes simples'},
  read_q1: {ar:'1. يمشي بسرعة ولا بالشوية؟', fr:'1. Il va vite ou il prend son temps ?'},
  read_fast:{ar:'سريع: يحكي بسرعة، يقرّر بسرعة، يقصّلك الكلام.', fr:'Rapide : parle vite, décide vite, vous coupe la parole.'},
  read_slow:{ar:'هادي: يخمّم قبل ما يحكي، صوتو هادي، ياخذ وقتو.', fr:'Posé : réfléchit avant de parler, voix calme, prend son temps.'},
  read_q2: {ar:'2. يركّز على الخدمة ولا على الناس؟', fr:'2. Il pense d’abord à la tâche ou aux personnes ?'},
  read_task:{ar:'الخدمة: يحكي على وقائع، أرقام، أهداف.', fr:'Tâche : parle de faits, de chiffres, d’objectifs.'},
  read_ppl:{ar:'الناس: يحكي على الناس، يضحك، يحكي حكايات.', fr:'Personnes : parle des gens, sourit, raconte des histoires.'},
  read_mix:{ar:'سريع + خدمة = المهيمن · سريع + ناس = المؤثّر · هادي + ناس = الثابت · هادي + خدمة = الملتزم', fr:'Rapide + tâche = Dominant · Rapide + personnes = Influent · Posé + personnes = Stable · Posé + tâche = Conforme'},
  read_sig:{ar:'علامات تأكّد', fr:'Signes qui confirment'},
  read_go: {ar:'باش تحفظو: زيد شخص واختار «نجاوب على أسئلة عليه».', fr:'Pour l’enregistrer : ajoutez une personne et choisissez « répondre à des questions sur elle ».'}
};
var CUES = {
  D: [ {ar:'الصوت: قوي ومباشر، جمل قصيرة.', fr:'La voix : forte et directe, phrases courtes.'},
       {ar:'الكلمات: «النتيجة»، «توّا»، «باهي، نعملو».', fr:'Les mots : « résultat », « maintenant », « ok, on y va ».'},
       {ar:'الحركة: يمشي بسرعة، يشوف في عينيك، ما يصبرش.', fr:'Le corps : marche vite, regarde dans les yeux, impatient.'} ],
  I: [ {ar:'الصوت: متحمّس، يضحك برشا، يحكي بيديه.', fr:'La voix : enthousiaste, rit beaucoup, parle avec les mains.'},
       {ar:'الكلمات: «تخيّل»، «رائع»، أسماء ناس وحكايات.', fr:'Les mots : « imagine », « génial », des prénoms et des anecdotes.'},
       {ar:'الحركة: قريب، يلمس، يبدّل الموضوع بسرعة.', fr:'Le corps : proche, tactile, change vite de sujet.'} ],
  S: [ {ar:'الصوت: هادي وطيّب، ما يقصّش الكلام.', fr:'La voix : calme et douce, ne coupe pas la parole.'},
       {ar:'الكلمات: «ما فماش مشكل»، «كيف تحب»، «نخمّم».', fr:'Les mots : « pas de souci », « comme tu veux », « je vais réfléchir ».'},
       {ar:'الحركة: مرتاح، يسمع، يتهنّى في نفس البلاصة.', fr:'Le corps : posé, à l’écoute, aime ses habitudes.'} ],
  C: [ {ar:'الصوت: هادي ودقيق، يختار كلماتو.', fr:'La voix : calme et précise, choisit ses mots.'},
       {ar:'الكلمات: «بالضبط»، «شنوّة المصدر؟»، «كيفاش؟».', fr:'Les mots : « exactement », « quelle source ? », « comment ? ».'},
       {ar:'الحركة: متحفّظ، مرتّب، يسأل أسئلة برشا.', fr:'Le corps : réservé, ordonné, pose beaucoup de questions.'} ]
};
function t6(k){ return t(T6[k]); }
function buildWork(){ return shuffle(DISC_CTX.pro).map(function(q){ return {type:'pick', q:q.q, o:shuffle(q.o), hint:'me_hint'}; }); }
function workGap(a,b){ var s=0; ['D','I','S','C'].forEach(function(k){ s+=Math.abs((a[k]||0)-(b[k]||0)); }); return Math.round(s/2); }
function workCard(me){
  var w=S.work;
  if(!w) return '<div class="card">'+secH('💼',t6('work_t'))+'<p class="small muted">'+t6('work_d')+'</p><button class="btn block gold" data-act="startwork">'+t6('work_go')+'</button></div>';
  var g=workGap(me.pct||{},w.pct||{}), msg=g<15?'gap_lo':g<30?'gap_mid':'gap_hi';
  return '<div class="card t-'+w.t+'">'+secH('💼',t6('work_t'))+'<p>'+t6('work_res').replace('%w','<b>'+tn(w.t)+'</b>').replace('%n','<b>'+tn(me.t)+'</b>')+'</p>'+bars(w.pct||{})+
   '<div class="gapbox g-'+msg+'"><b>'+t6('gap')+' '+g+'%</b><span>'+t6(msg)+'</span></div><button class="btn ghost sm" data-act="startwork">'+t6('work_redo')+'</button></div>';
}
function teamMap(){
  var ps=S.people.filter(function(p){ return (p.rel==='team'||p.rel==='boss') && p.t; });
  if(ps.length<2) return '<div class="card">'+secH('🗺️',t6('map_t'))+'<p class="small muted">'+t6('map_need')+'</p></div>';
  var cell={D:[],I:[],S:[],C:[]}; ps.forEach(function(p){ cell[p.t].push('<span class="mchip">'+esc(p.n)+'</span>'); });
  if(S.me) cell[S.me.t].unshift('<span class="mchip me">'+t6('map_me')+'</span>');
  var cnt={D:0,I:0,S:0,C:0}; ps.forEach(function(p){ cnt[p.t]++; }); if(S.me) cnt[S.me.t]++;
  var tot=ps.length+(S.me?1:0), miss=['D','I','S','C'].filter(function(k){ return !cnt[k]; }), top=['D','I','S','C'].sort(function(a,b){ return cnt[b]-cnt[a]; })[0];
  var ins=miss.map(function(k){ return '<li>'+t6('map_miss').replace('%t',tn(k)).replace('%s',esc(t(TYPES[k].short)))+'</li>'; }).join('');
  if(cnt[top]/tot>=0.5) ins+='<li>'+t6('map_many').replace('%t',tn(top)).replace('%b',esc(t(TYPES[top].blind[0])))+'</li>';
  var q=function(k){ return '<div class="mq t-'+k+'"><div class="mh">'+ico(k)+'<b>'+tn(k)+'</b></div><div class="mcs">'+cell[k].join('')+'</div></div>'; };
  return '<div class="card">'+secH('🗺️',t6('map_t'))+'<p class="small muted">'+t6('map_d')+'</p><div class="tmap">'+q('D')+q('I')+q('C')+q('S')+'</div>'+(ins?'<ul class="list">'+ins+'</ul>':'')+'</div>';
}
function scrRead(){
  return '<div class="stack fade-up"><div class="card">'+secH('⚡',t6('read_q1'))+'<p>'+t6('read_fast')+'</p><p>'+t6('read_slow')+'</p></div>'+
   '<div class="card">'+secH('🎯',t6('read_q2'))+'<p>'+t6('read_task')+'</p><p>'+t6('read_ppl')+'</p></div>'+
   '<div class="note">'+t6('read_mix')+'</div>'+
   ['D','I','S','C'].map(function(k){ return '<div class="card t-'+k+'"><div class="sec-h"><span class="em avbox" style="width:52px;height:52px;border-radius:16px">'+avatar(k)+'</span>'+tn(k)+'</div><p class="small muted">'+t6('read_sig')+'</p>'+list(CUES[k])+'</div>'; }).join('')+
   '<p class="small muted">'+t6('read_go')+'</p></div>';
}
