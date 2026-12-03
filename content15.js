/* v5.22 fiches: clearer section titles per category, «Comment le reconnaître» for the 4 codes,
   «Un peu d'histoire» for DISC and the méta-programmes. Overrides scrFiche from content12.js. */
var FT = {
 codes:{def:_m('بالمختصر','En bref'), why:_m('شنوّة لازم تفهم','Ce qu’il faut comprendre'), how:_m('كيفاش تحكي معاه','Comment lui parler'), ex:_m('جملة نموذج','Phrase type'), err:_m('شنوّة يقلّقو','Ce qui le braque')},
 other:{def:_m('بالمختصر','En bref'), why:_m('شنوّة يبدّللك','Ce que ça change pour vous'), how:_m('في التطبيق','En pratique'), ex:_m('مثال','Exemple'), err:_m('فخاخ','Pièges à éviter')},
 reco:_m('كيفاش تعرفو','Comment le reconnaître'), recoN:_m('هاذي إشارات موش براهين: لازم 3 يتلاقاو باش تحكم.','Ce sont des indices, pas des preuves : attendez-en 3 qui concordent avant de conclure.'),
 hist:_m('شوية تاريخ','Un peu d’histoire'), lim:_m('بكل صراحة','En toute franchise')
};
var RECO_L = { walk:['🚶',_m('المشية والحركات','Allure et gestes')], wear:['👔',_m('اللبسة','Style vestimentaire')], talk:['🗣️',_m('الكلام','Langage')], msg:['📱',_m('الميساجات','Messages et téléphone')], space:['🏠',_m('البلاصة متاعو','Son espace')], stress:['😤',_m('كي يتقلّق','Sous stress')] };
var RECO = {
 D:{ walk:_m('يمشي بالزربة، يسلّم بقوّة، يخزرلك في عينيك، ما يتبسّمش بالسيف، يشير بصبعو.','Démarche rapide, poignée de main ferme, regard direct, peu de sourires de politesse, gestes tranchants (doigt pointé).'),
     wear:_m('عملي ويبيّن المكانة: لبسة نظيفة وساهلة، ألوان غامقة، مونترو ولا كرهبة تتشاف.','Pratique et statutaire : tenue sobre et soignée, couleurs foncées, montre ou voiture qui se remarquent. Pas de chichis.'),
     talk:_m('جمل قصيرة وبالأمر، يحكي بالزربة وبالصوت. «النتيجة»، «فيسع»، «بالواضح»، «يزّي». يقصّلك الكلام.','Phrases courtes, à l’impératif, parle vite et fort. « Résultat », « vite », « concrètement », « on y va », « c’est quoi le problème ? ». Coupe la parole.'),
     msg:_m('3 كلمات بلا صباح الخير. يكلّم خير ما يكتب.','Trois mots, sans bonjour. Répond vite ou pas du tout, préfère appeler qu’écrire.'),
     space:_m('مكتب عملي، كؤوس وأهداف معلّقة، أجندة مليانة.','Bureau fonctionnel, trophées, objectifs affichés, agenda serré.'),
     stress:_m('يولّي يأمر، ما يصبرش، ويقرّر وحدو.','Devient autoritaire, impatient, tranche seul.') },
 I:{ walk:_m('ضحكة كبيرة، حركات واسعة، يمسّلك ذراعك، يحكي بيديه ويقرّب.','Grand sourire, gestes amples, vous touche le bras, parle avec les mains, s’approche.'),
     wear:_m('ألوان فاقعة، موضة، أكسسوارات تتشاف. يحب الكلمة الباهية على لبستو.','Couleurs vives, tendance, accessoires qui se voient. Adore qu’on remarque sa tenue.'),
     talk:_m('متحمّس، يحكي حكايات ويكبّر: «خرافي»، «الناس الكل». ينقّز من موضوع لموضوع ويحكي على الناس.','Ton enthousiaste, raconte des histoires et exagère : « génial », « incroyable », « tout le monde ». Passe du coq à l’âne, parle surtout des gens.'),
     msg:_m('فوكالات طوال، إيموجي، برشا «!!!»، يجاوب خارج الموضوع.','Vocaux longs, emojis, points d’exclamation en série, répond parfois hors sujet.'),
     space:_m('تصاور، ذكريات، فوضى فرحانة، بوست-إت في كل بلاصة.','Photos, souvenirs, désordre joyeux, post-its partout.'),
     stress:_m('يزيد يحكي، يبرّر، ينجم يهاجم بالكلام ومن بعد ينسى.','Parle encore plus, se justifie, peut attaquer verbalement puis oublier.') },
 S:{ walk:_m('هادي، صوتو رطب، ضحكة خفيفة، يسمع ويهزّ راسو، حركات قليلة.','Calme, voix douce, sourire discret, écoute en hochant la tête, gestes mesurés.'),
     wear:_m('مريح وكلاسيك، ألوان هادية، يلبس نفس الحوايج مدّة طويلة.','Confortable et classique, couleurs douces, garde les mêmes habits longtemps. Rien de provocant.'),
     talk:_m('بالشوية وبالذوق: «مع بعضنا»، «ما فمّاش مشكل»، «كيف العادة». يسأل على الناس وما يقولش «لا» ديراكت.','Lent et poli : « ensemble », « pas de souci », « comme d’habitude ». Demande des nouvelles des gens, évite le « non » direct.'),
     msg:_m('مؤدّب، بالسلام والدعاء، يجاوب الكل، نادرا ما يبدا هو.','Polis, avec bonjour et formules, répond à tout le monde, écrit rarement en premier.'),
     space:_m('تصاور العايلة، حاجات شخصية، نباتات، جو دافي وما يتبدّلش.','Photos de famille, objets personnels, plantes, ambiance chaleureuse qui ne change pas.'),
     stress:_m('يسكت، يقول «إيه» وهو موش مقتنع، ويقاوم في السكات.','Se tait, dit oui sans le penser, résiste en silence.') },
 C:{ walk:_m('متحفّظ، حركات قليلة، يبعّد شوية، يخزر كأنّو يحلّل، وجه محايد.','Réservé, peu de gestes, garde ses distances, regard qui analyse, visage neutre.'),
     wear:_m('نظيف ومرتّب، ساكت، حسب القاعدة. حتى حاجة ما تفلت.','Impeccable et discret, conforme aux règles. Rien qui dépasse.'),
     talk:_m('دقيق، أرقام، يسأل «علاش؟ كيفاش؟ منين جبتها؟»: «بالضبط»، «عادة»، «الإجراءات».','Précis, chiffré, pose des questions : « pourquoi ? comment ? quelle source ? ». « Exactement », « normalement », « la procédure ».'),
     msg:_m('طوال ومنظّمين، بلا غلطة، بالمرفقات. يعاود يقرا قبل ما يبعث.','Longs, structurés, sans faute, avec pièces jointes. Relit avant d’envoyer.'),
     space:_m('مرتّب، مصنّف، إتيكات، حاجات شخصية قليلة.','Rangé, classé, étiqueté, peu d’objets personnels.'),
     stress:_m('يتقوقع، ينقد، يطلب أكثر معطيات، ويلوّج على الكمال.','Se replie, critique, réclame encore plus de données, devient perfectionniste.') }
};
var HIST = {
 f_disc:{ rows:[
   ['1928',_m('ويليام مولتون مارستون، عالم نفس أمريكي (دكتوراه من هارفارد)، ينشر كتاب «Emotions of Normal People». يوصف 4 ردود فعل: Dominance, Inducement, Submission, Compliance. ما عملش تست.','William Moulton Marston, psychologue américain (docteur de Harvard), publie « Emotions of Normal People ». Il décrit 4 réactions : Dominance, Inducement (incitation), Submission (soumission), Compliance (conformité). Il ne crée aucun test. Anecdote : il est aussi le créateur de Wonder Woman.')],
   ['1956',_m('والتر كلارك، عالم نفس في الخدمة، يعمل أوّل استبيان على الأربعة أبعاد (Activity Vector Analysis) باش يختار الموظفين.','Walter V. Clarke, psychologue du travail, construit le premier questionnaire sur ces 4 dimensions (Activity Vector Analysis) pour aider au recrutement.')],
   ['1970s',_m('جون غاير (جامعة مينيسوتا) يعمل «Personal Profile System»، جدّ تستات DISC اللي نعرفوها اليوم.','John G. Geier (Université du Minnesota) crée le « Personal Profile System », l’ancêtre des tests DISC actuels : Dominance, Influence, Stabilité, Conformité.')],
   [_m('اليوم','Aujourd’hui'),_m('DISC مستعمل برشا في الشركات: التوظيف، التسيير والبيع. «DISC» موش ماركة، أما «Everything DiSC» ماركة متاع Wiley.','DISC est très utilisé en entreprise : management, vente, cohésion d’équipe. « DISC » n’est pas une marque déposée, « Everything DiSC » l’est (éditeur Wiley).')]],
   lim:_m('DISC يوصف السلوك اللي يتشاف، موش الشخصية العميقة ولا الذكاء. الباحثين يفضّلو «Big Five» في البحث. ما يلزمش نوظّفو بيه وحدو.','DISC décrit des comportements observables, pas la personnalité profonde ni l’intelligence. Les chercheurs lui préfèrent le modèle Big Five pour la recherche. Il ne doit jamais servir seul à recruter ou à juger quelqu’un.') },
 f_mp:{ rows:[
   ['1970s',_m('ريتشارد باندلر وجون غريندر يأسسو البرمجة اللغوية العصبية (PNL) في كاليفورنيا.','Richard Bandler et John Grinder fondent la PNL (programmation neuro-linguistique) en Californie.')],
   [_m('آخر 70s','Fin 1970s'),_m('ليسلي كاميرون-باندلر تلاحظ «الميتا-برامج»: فلاتر تقرّر شنوّة نلاحظو وشنوّة يحرّكنا.','Leslie Cameron-Bandler repère les « méta-programmes » chez ses clients : des filtres qui décident ce que l’on remarque et ce qui nous fait bouger.')],
   ['1980s',_m('روجر بايلي يخلّي حوالي 14 منهم ويعمل «LAB Profile»: نعرفو الفلتر من الكلمات.','Rodger Bailey en garde une quinzaine et crée le LAB Profile (Language And Behavior) : on repère les filtres à partir des mots employés.')],
   ['1995',_m('شيل روز شارفي تنشر كتاب «Words That Change Minds» واللي شهّر الطريقة.','Shelle Rose Charvet popularise la méthode avec son livre « Words That Change Minds ».')]],
   lim:_m('الـPNL ما عندهاش برشا براهين علمية. هنا نستعملوها كأداة باش نسمعو خير، موش كعلم دقيق.','La PNL a peu de validation scientifique. Ici, on s’en sert comme d’un outil d’écoute pratique, pas comme d’une science exacte.') }
};
function recoBox(k){ var r=RECO[k]; if(!r) return '';
  return '<div class="card">'+secH('🔍',t(FT.reco))+'<div class="reco">'+Object.keys(RECO_L).map(function(x){ var l=RECO_L[x];
    return '<div class="rrow"><span class="ric">'+l[0]+'</span><div><b>'+t(l[1])+'</b><p>'+t(r[x])+'</p></div></div>'; }).join('')+'</div><p class="small muted">'+t(FT.recoN)+'</p></div>'; }
function histBox(id){ var h=HIST[id]; if(!h) return '';
  return '<div class="card">'+secH('📜',t(FT.hist))+'<div class="hist">'+h.rows.map(function(r){
    return '<div class="hrow"><span class="hy" dir="ltr">'+(typeof r[0]==='string'?r[0]:t(r[0]))+'</span><p>'+t(r[1])+'</p></div>'; }).join('')+'</div>'+
    '<div class="note"><b>'+t(FT.lim)+' :</b> '+t(h.lim)+'</div></div>'; }
function scrFiche(c){ var f=encById(c.id); if(!f) return '';
  var T=f.c==='codes'?FT.codes:FT.other, k=f.c==='codes'?f.id.slice(2).toUpperCase():null;
  return '<div class="stack fade-up"><div class="card'+(k?' t-'+k:'')+'"><div class="sec-h">'+(k?'<span class="avbox ficav">'+avatar(k)+'</span>':'<span class="em">'+f.ic+'</span>')+t(f.t)+'</div><p><b>'+t(T.def)+' :</b> '+t(f.def)+'</p></div>'+
   histBox(f.id)+(k?recoBox(k):'')+
   '<div class="card">'+secH('💡',t(T.why))+'<p>'+t(f.why)+'</p></div>'+
   '<div class="card">'+secH(k?'💬':'🛠️',t(T.how))+'<ol class="lsteps">'+f.how.map(function(x){ return '<li>'+t(x)+'</li>'; }).join('')+'</ol></div>'+
   '<div class="note">🇹🇳 <b>'+t(T.ex)+' :</b> '+t(f.ex)+'</div>'+
   '<div class="card">'+secH(k?'🚫':'⚠️',t(T.err))+list(f.err)+'</div>'+
   (f.see&&f.see.length?'<div class="q-title">'+lu('also')+'</div><div class="chips">'+f.see.map(function(id){ var g=encById(id); return g?'<button class="chipb" data-act="fiche" data-v="'+id+'">'+g.ic+' '+t(g.t)+'</button>':''; }).join('')+'</div>':'')+'</div>';
}
(function(){ var s=document.createElement('style'); s.textContent=
 '.reco{display:flex;flex-direction:column;gap:12px}.rrow{display:flex;gap:12px;align-items:flex-start}.rrow p{margin:2px 0 0}'+
 '.ric{flex:none;width:38px;height:38px;border-radius:12px;background:var(--chip);display:grid;place-items:center;font-size:19px}'+
 '.hist{display:flex;flex-direction:column;gap:12px;border-inline-start:2px solid var(--gold);padding-inline-start:14px;margin-inline-start:6px}'+
 '.hrow p{margin:2px 0 0}.hy{display:inline-block;font-weight:700;font-size:13px;color:#fff;background:var(--gold);border-radius:999px;padding:2px 10px}'+
 '.ficav{flex:none;display:inline-block;width:46px;height:46px;border-radius:14px;overflow:hidden;vertical-align:middle}.ficav .av,.ficav img{width:100%;height:100%}';
 document.head.appendChild(s); })();

/* v5.22 «Conseil du jour»: a mixed daily pool (force, piège, personne de ta liste, fiche du jour, astuce), tap = conseil suivant. */
var TIPS = [
 'Avant de répondre à un message qui t’agace, attends 10 minutes.',
 'Aujourd’hui, pose une question de plus avant de donner ton avis.',
 'Reformule une phrase de l’autre avant de répondre : « Si je comprends bien… ».',
 'Commence ta prochaine demande par le pourquoi, puis le quoi.',
 'Fais un compliment précis à quelqu’un : un fait, pas un adjectif.',
 'Dans une discussion tendue, baisse le ton et le débit : l’autre suit souvent.',
 'Choisis une personne et devine son code. Vérifie avec 3 indices.',
 'Un « non » clair et poli vaut mieux qu’un « oui » que tu regretteras.',
 'Écoute les mots que l’autre répète : c’est sa clé.',
 'Avant une conversation importante, écris en une phrase ce que tu veux obtenir.',
 'Remercie quelqu’un pour un effort, pas seulement pour un résultat.',
 'Si tu sens que tu vas couper la parole, compte jusqu’à 3.',
 'Donne deux choix au lieu d’un ordre : l’autre coopère mieux.',
 'Parle du comportement, jamais de la personne : « ce retard » plutôt que « tu es nul ».',
 'Termine une discussion en résumant qui fait quoi et pour quand.',
 'Observe ton propre code sous stress aujourd’hui : qu’est-ce qui change chez toi ?',
 'Adapte ta façon de parler, pas ta personnalité.',
 'Demande « Et toi, tu en penses quoi ? » à quelqu’un qui parle peu.',
 'Envoie un message vocal chaleureux à quelqu’un que tu as négligé.',
 'Quand tu n’es pas d’accord, dis d’abord ce sur quoi tu es d’accord.'
];
var CT = { title:L('نصيحة اليوم','Conseil du jour'), more:L('نصيحة أخرى','Autre conseil'), fiche:L('فيشة اليوم','Fiche du jour'), open:L('اقرا','Lire'),
 str:L('قوّتك: «%x». استعملها بوعي اليوم.','Ta force : « %x ». Utilise-la consciemment aujourd’hui.'),
 bl:L('فخّ شفرتك: «%x». لاحظو مرّة اليوم.','Piège de ton code : « %x ». Repère-le une fois aujourd’hui.'),
 with:L('مع %n اليوم: %x','Avec %n aujourd’hui : %x'), tip:L('%x','%x') };
var _cN=0;
function coachPool(){ var T=TYPES[S.me.t], P=[];
  T.strengths.forEach(function(x){ P.push(t(CT.str).replace('%x',esc(t(x)))); });
  T.blind.forEach(function(x){ P.push(t(CT.bl).replace('%x',esc(t(x)))); });
  (S.people||[]).forEach(function(p){ if(p.t&&FLEX[S.me.t]&&FLEX[S.me.t][p.t]) P.push(t(CT.with).replace('%n','<b>'+esc(p.n)+'</b>').replace('%x',esc(t(FLEX[S.me.t][p.t].adapt)))); });
  TIPS.forEach(function(x){ P.push(esc(tr(x))); });
  ENC.forEach(function(f){ P.push('📒 <b>'+t(CT.fiche)+(S.lang==='fr'?' : ':': ')+t(f.t)+'</b><br>'+esc(t(f.def))+' <button class="clink" data-act="fiche" data-v="'+f.id+'">'+t(CT.open)+' →</button>'); });
  return P; }
function coachHome(){ if(!S.me) return '';
  if(!S.sex) return '<div class="card coachpick t-'+S.me.t+'"><b>'+t(CO.pick)+'</b><small class="muted">'+t(CO.pick_d)+'</small><div class="cprow"><button data-act="setsex" data-v="m"><span class="avbox">'+avatar(S.me.t,'m')+'</span>'+t(CO.man)+'</button><button data-act="setsex" data-v="f"><span class="avbox">'+avatar(S.me.t,'f')+'</span>'+t(CO.woman)+'</button></div></div>';
  var P=coachPool(), d=Math.floor(Date.now()/864e5), i=((d*37)%P.length+_cN*11)%P.length, nm=store.get('myname','');
  return coach('<b>'+(nm?t(CO.hi).replace('%n',esc(nm)):t(CO.hi0))+'</b> <span class="ctag">💡 '+t(CT.title)+'</span><br>'+P[i]+'<button class="cnext" data-act="cnext">↻ '+t(CT.more)+'</button>'); }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-act=cnext]'); if(!b) return; e.stopPropagation(); e.preventDefault(); _cN++; try{ fb('tap'); }catch(x){} render(); },true);
(function(){ var s=document.createElement('style'); s.textContent=
 '.ctag{display:inline-block;font-size:12px;font-weight:700;color:var(--gold);margin-inline-start:4px}'+
 '.cnext,.clink{display:inline-block;background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--gold);cursor:pointer}'+
 '.cnext{display:block;margin-top:8px;font-size:13px;opacity:.9}';
 document.head.appendChild(s); })();
