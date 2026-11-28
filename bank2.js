/* شفرة الناس v4: longer, more reliable tests.
   Adults: 24 DISC blocks (12 general from 16 + 12 context from 12), 5 items per meta-program (from 6).
   Teens: 14 DISC from 16, 4 items per meta-program. Reading others: 3 cues per DISC axis, 2 per meta-program. */

/* ---------- DISC general: +4 (bank 16) ---------- */
DISC_GEN = DISC_GEN.concat([
  {q:L('كي يتبدّل البرنامج في آخر لحظة:','Quand le programme change à la dernière minute :'),o:[
    ['D',L('نقرر طول شنوة نعملو توا','Je décide tout de suite de la suite')],['I',L('نقول «عادي!» ونلقى فيها فرصة نتلاهاو','Je dis « pas grave ! » et j’y vois une occasion de s’amuser')],
    ['S',L('نحتاج شوية وقت باش نتعوّد','J’ai besoin d’un peu de temps pour m’adapter')],['C',L('نسأل علاش تبدّل وشنوة يتبدّل بالضبط','Je demande pourquoi et ce qui change exactement')]]},
  {q:L('الناس يقصدوك باش:','Les gens viennent vers toi pour :'),o:[
    ['D',L('تحسملهم موضوع وتقرر','Trancher et décider')],['I',L('ترجعلهم المورال والحماس','Leur redonner le moral et l’envie')],
    ['S',L('تسمعهم وتهدّيهم','Les écouter et les apaiser')],['C',L('تعطيهم معلومة صحيحة ولا نصيحة مدروسة','Une info juste ou un conseil réfléchi')]]},
  {q:L('في نهار عطلة، تحب:','Un jour de congé, tu aimes :'),o:[
    ['D',L('نكمّل حاجات كنت مأجّلها','Boucler des choses en attente')],['I',L('نخرج ونشوف الناس','Sortir et voir du monde')],
    ['S',L('نرتاح في الدار مع ناسي','Me reposer à la maison avec les miens')],['C',L('نرتّب ونصلّح ونخطط للجمعة','Ranger, réparer et planifier la semaine')]]},
  {q:L('كي تحكي، الناس يحسّوك:','Quand tu parles, on te trouve :'),o:[
    ['D',L('مباشر وتمشي للنتيجة','Direct, tu vas au résultat')],['I',L('حيوي وتحكي بالقصص','Vivant, tu racontes des histoires')],
    ['S',L('هادي وتسمع أكثر مما تحكي','Calme, tu écoutes plus que tu ne parles')],['C',L('دقيق وتختار كلامك','Précis, tu choisis tes mots')]]}
]);

/* ---------- DISC by context: +2 each (bank 12) ---------- */
DISC_CTX.family = DISC_CTX.family.concat([
  {q:L('كي الصغار يتعاركو في الدار:','Quand les enfants se disputent à la maison :'),o:[
    ['D',L('نوقّف العراك ونقرر شكون يعمل شنوة','J’arrête la dispute et je tranche')],['I',L('نضحّكهم وننسّيهم','Je les fais rire pour qu’ils passent à autre chose')],
    ['S',L('نقعد معاهم ونهدّيهم واحد واحد','Je m’assois avec eux et je les calme un par un')],['C',L('نفهم شكون بدا ونعاود القاعدة','Je cherche qui a commencé et je rappelle la règle')]]},
  {q:L('في العيد ولا مناسبة عايلية:','Pour une fête ou un événement familial :'),o:[
    ['D',L('نوزّع الخدمة ونتابع','Je répartis les tâches et je suis')],['I',L('نجيب الجو ونستقبل الناس','J’anime et j’accueille les invités')],
    ['S',L('نعاون في الكوجينة ونهتم بالكبار','J’aide en cuisine et je m’occupe des aînés')],['C',L('نحضّر القائمة والحسابات من قبل','Je prépare la liste et le budget à l’avance')]]}
]);
DISC_CTX.personal = DISC_CTX.personal.concat([
  {q:L('صاحبك عندو مشكل كبير:','Un ami a un gros problème :'),o:[
    ['D',L('نقلّو شنوة لازم يعمل ونعاونو يتحرك','Je lui dis quoi faire et je l’aide à agir')],['I',L('نخرّجو باش يبدّل الجو','Je le sors pour lui changer les idées')],
    ['S',L('نكون حذاه ونسمعو قداش يلزم','Je reste près de lui et je l’écoute aussi longtemps qu’il faut')],['C',L('نحللو معاه المشكل ونشوفو الحلول','J’analyse le problème avec lui et on voit les solutions')]]},
  {q:L('في القروب متاع الأصحاب في الواتساب:','Dans le groupe WhatsApp des amis :'),o:[
    ['D',L('نقترح البلاصة والوقت ونسكّر النقاش','Je propose lieu et heure et je clos la discussion')],['I',L('نبعث برشا ونضحّك','J’envoie beaucoup et je fais rire')],
    ['S',L('نقرا ونوافق على اللي يرضي الكل','Je lis et je valide ce qui convient à tous')],['C',L('نتأكد من العنوان والوقت والتفاصيل','Je vérifie l’adresse, l’heure et les détails')]]}
]);
DISC_CTX.pro = DISC_CTX.pro.concat([
  {q:L('كليان متردد قدامك:','Face à un client hésitant :'),o:[
    ['D',L('نعطيه سبب واضح ونطلب منو يقرر','Je lui donne une raison claire et je l’invite à décider')],['I',L('نحكيلو تجربة ناس فرحو بالمنتوج','Je lui raconte l’histoire de clients ravis')],
    ['S',L('نطمّنو ونخليه ياخذ وقتو','Je le rassure et je lui laisse le temps')],['C',L('نوريه الأرقام والمقارنة والضمانات','Je lui montre chiffres, comparaison et garanties')]]},
  {q:L('في آخر الشهر، كي تراجع النتائج:','En fin de mois, en revoyant les résultats :'),o:[
    ['D',L('نشوف وصلت للهدف ولا لا، ونزيد','Je regarde si j’ai atteint l’objectif, et je relance')],['I',L('نتفكر الناس اللي تعرفت عليهم','Je pense aux gens que j’ai rencontrés')],
    ['S',L('نشوف الكليانات الدايمين لاباس عليهم','Je vérifie que les clients fidèles vont bien')],['C',L('نحلل الأرقام بالتفصيل وين ربحت ووين خسرت','J’analyse les chiffres en détail')]]}
]);

/* ---------- Teens: +4 (bank 16) ---------- */
DISC_TEEN = DISC_TEEN.concat([
  {q:L('كي تحضّر للامتحان:','Pour préparer un examen :'),o:[
    ['D',L('نحط هدف ونبدا طول','Je me fixe un objectif et je commence tout de suite')],['I',L('نراجع مع صحابي باش ما نقلقش','Je révise avec des amis pour ne pas m’ennuyer')],
    ['S',L('نراجع كل نهار شوية، بنفس الطريقة','Je révise un peu chaque jour, toujours pareil')],['C',L('نعمل جدول ونلخّص كل درس','Je fais un planning et je résume chaque leçon')]]},
  {q:L('في الويكاند، تحب:','Le week-end, tu aimes :'),o:[
    ['D',L('ماتش ولا تحدي نربح فيه','Un match ou un défi à gagner')],['I',L('سهرية ولا خرجة مع برشا ناس','Une sortie avec plein de monde')],
    ['S',L('نقعد مع صاحبي المقرّب ولا العايلة','Rester avec mon meilleur ami ou la famille')],['C',L('هواية نتعلّم فيها حاجة: رسم، برمجة، كتاب','Un loisir où j’apprends : dessin, code, lecture')]]},
  {q:L('كي الوالدين يقولولك «لا»:','Quand tes parents disent « non » :'),o:[
    ['D',L('نتناقش باش نقنعهم','Je négocie pour les convaincre')],['I',L('نحاول بالضحك والدلال','J’essaie avec humour et charme')],
    ['S',L('نقبل حتى كان ما عجبنيش','J’accepte même si ça ne me plaît pas')],['C',L('نسأل علاش ونحب سبب منطقي','Je demande pourquoi, je veux une raison logique')]]},
  {q:L('صحابك يقولو عليك:','Tes amis disent de toi :'),o:[
    ['D',L('«ما يخافش»','« Il n’a peur de rien »')],['I',L('«يضحّك»','« Il est drôle »')],
    ['S',L('«نثقو فيه»','« On peut compter sur lui »')],['C',L('«يعرف كل شي»','« Il sait tout »')]]}
]);

/* ---------- Meta-programs, adults: rewrite the two least balanced items, +2 each (bank 6, 5 drawn) ---------- */
MP_BANK.act[2] = [L('كي يلزمك تتصل بحد ما تعرفوش:','Quand tu dois appeler un inconnu :'),L('نتصل طول ونشوف','J’appelle tout de suite, on verra bien'),L('نحضّر شنوة باش نقول قبل ما نتصل','Je prépare ce que je vais dire avant d’appeler')];
MP_BANK.act[3] = [L('كي تشوف مشكل في الحومة:','Face à un problème dans le quartier :'),L('نتحرك طول وندبّر حل','J’agis tout de suite et je trouve une solution'),L('نفهم المشكل مليح ونشوف شكون معني قبل ما نتحرك','Je comprends bien le problème et qui est concerné avant d’agir')];
MP_BANK.dir.push(
  [L('كي تبدّل خدمة ولا دار، السبب الأول عادة:','Quand tu changes de travail ou de logement, la raison principale :'),L('لقيت حاجة خير نحب نوصللها','J’ai trouvé mieux et je veux y aller'),L('ما عادش نجم نصبر على اللي كنت فيه','Je ne supportais plus la situation')],
  [L('كي تحط هدف للعام الجديد، تكتب:','Pour tes résolutions de l’année, tu écris :'),L('شنوة نحب نوصل نحقق','Ce que je veux accomplir'),L('شنوة ما عادش نحب نعيشو','Ce que je ne veux plus vivre')]);
MP_BANK.scope.push(
  [L('كي تحضّر لسفرة:','Pour préparer un voyage :'),L('نعرف الوجهة وبقية الحاجات تتدبّر','Je connais la destination, le reste s’arrangera'),L('نحضّر برنامج وقائمة حاجات','Je prépare un programme et une liste')],
  [L('كي حد يعطيك ملاحظة:','Quand on te fait une remarque :'),L('نحب نعرف الفكرة العامة','Je veux l’idée générale'),L('نحب أمثلة بالضبط وين ووقتاش','Je veux des exemples précis : où et quand')]);
MP_BANK.ref.push(
  [L('كي تختار فيلم ولا بلاصة تاكل فيها:','Pour choisir un film ou un resto :'),L('نمشي بإحساسي','Je suis mon intuition'),L('نشوف التقييمات وشنوة يقولو صحابي','Je regarde les notes et l’avis de mes amis')],
  [L('بعد ما تقدّم حاجة قدام الناس، تعرف إنها نجحت:','Après une présentation, tu sais que c’était réussi :'),L('كي نحس إني عطيت اللي عندي','Quand je sens que j’ai donné le meilleur'),L('كي الناس يعطيوني رأيهم ولا يصفقو','Quand les gens me le disent ou applaudissent')]);
MP_BANK.proc.push(
  [L('في الخدمة تحب أكثر:','Au travail, tu préfères :'),L('هدف واضح والطريقة عليّ','Un objectif clair, la méthode c’est moi'),L('إجراءات واضحة نعرف بيها شنوة نعمل','Des procédures claires pour savoir quoi faire')],
  [L('كي تتعلّم برنامج جديد على التليفون:','Pour apprendre une nouvelle appli :'),L('نكبس ونكتشف','Je clique et je découvre'),L('نتفرج على فيديو يفسّر خطوة بخطوة','Je regarde un tuto étape par étape')]);
MP_BANK.same.push(
  [L('في الخدمة، تحب:','Au travail, tu aimes :'),L('نتقن نفس الخدمة ونولّي فيها خبير','Maîtriser le même métier et devenir expert'),L('مشاريع جديدة وتحديات تتبدّل','Des projets nouveaux et des défis qui changent')],
  [L('كي ترجع لبلاصة زرتها قبل:','Quand tu retournes dans un lieu déjà visité :'),L('نفرح كي نلقاها كيما خليتها','Je suis content qu’il n’ait pas changé'),L('ندوّر على شنوة تبدّل فيها','Je cherche ce qui a changé')]);
MP_BANK.act.push(
  [L('كي تحب تتعلّم حاجة جديدة:','Pour apprendre quelque chose de nouveau :'),L('نبدا نعمل ونتعلّم بالغلط','Je me lance et j’apprends en faisant'),L('نقرا ونفهم مليح قبل ما نبدا','Je lis et je comprends bien avant de commencer')],
  [L('كي يتبدّل حاجة في الخدمة ولا الدار:','Quand quelque chose change au travail ou à la maison :'),L('نتحرك من أول نهار','J’agis dès le premier jour'),L('نستنى نشوف كيفاش الأمور تستقر','J’attends de voir comment les choses se stabilisent')]);

/* ---------- Meta-programs, teens: +1 each (bank 4, 4 drawn) ---------- */
MP_TEEN.dir.push([L('كي تختار شنوة تعمل في الصيف:','Pour choisir ton été :'),L('حاجة تقرّبني لحلم عندي','Quelque chose qui me rapproche d’un rêve'),L('حاجة تبعّدني على القلق والملل','Quelque chose qui m’évite le stress et l’ennui')]);
MP_TEEN.scope.push([L('كي تعمل exposé:','Pour un exposé :'),L('نبدا بالفكرة الكبيرة','Je commence par la grande idée'),L('نبدا بالتفاصيل والأمثلة','Je commence par les détails et les exemples')]);
MP_TEEN.ref.push([L('كي تشري حوايج:','Pour acheter des vêtements :'),L('نشري اللي يعجبني أنا','J’achète ce qui me plaît à moi'),L('نبعث تصويرة لصحابي قبل','J’envoie une photo à mes amis avant')]);
MP_TEEN.proc.push([L('كي تراجع:','Pour réviser :'),L('كل مرة بطريقة','Chaque fois d’une façon différente'),L('نفس الطريقة اللي نعرفها تخدم','La même méthode qui marche')]);

/* ---------- Reading others: 3rd cue per DISC axis, 2nd cue per meta-program ---------- */
READ_Q = READ_Q.concat([
  {k:'pace3',q:L('في جماعة:','En groupe :'),o:[['fast',L('ياخذ الكلمة ويبادر','Il prend la parole et lance')],['slow',L('يستنى دورو ويسمع','Il attend son tour et écoute')]]},
  {k:'focus3',q:L('كي يجي لموعد، يبدا بـ:','En arrivant à un rendez-vous, il commence par :'),o:[['task',L('الموضوع طول','Le sujet directement')],['people',L('السلام والحديث على الأحوال','Les salutations et les nouvelles')]]},
  {k:'dir2',q:L('كي يشكي ولا يحكي على مشكل:','Quand il parle d’un problème :'),o:[['a',L('يحكي على شنوة يحب يوصل','Il parle de ce qu’il veut obtenir')],['b',L('يحكي على شنوة يحب يتفادى','Il parle de ce qu’il veut éviter')]]},
  {k:'scope2',q:L('كي يحكي على نهارو:','Quand il raconte sa journée :'),o:[['a',L('في جملتين','En deux phrases')],['b',L('بالترتيب وبالتفاصيل','Dans l’ordre et en détail')]]},
  {k:'ref2',q:L('كي تعطيه رأيك:','Quand vous lui donnez votre avis :'),o:[['a',L('يسمع وبعد يعمل كيف ما يحب هو','Il écoute puis fait à sa façon')],['b',L('ياخذو بالجدّ ويبدّل','Il le prend au sérieux et ajuste')]]},
  {k:'proc2',q:L('كي يعمل حاجة:','Quand il fait quelque chose :'),o:[['a',L('يبدّل في الطريقة ويجرّب','Il change de méthode et teste')],['b',L('يمشي خطوة بخطوة كيما ديما','Il suit les étapes comme toujours')]]},
  {k:'same2',q:L('كي يتبدّل حاجة حولو:','Quand quelque chose change autour de lui :'),o:[['a',L('يتقلق ويحب يرجّع كيما كانت','Ça le dérange, il veut revenir à avant')],['b',L('يفرح ويتحمّس','Ça lui plaît, il s’enthousiasme')]]},
  {k:'act2',q:L('كي فما مشكل:','Face à un problème :'),o:[['a',L('يتحرك قبل ما الناس يحكيو','Il agit avant que les autres parlent')],['b',L('يحكي عليه ويحلّلو قبل','Il en parle et l’analyse d’abord')]]}
]);
(function(){ var order=['pace','pace2','pace3','focus','focus2','focus3','dir','dir2','scope','scope2','ref','ref2','proc','proc2','same','same2','act','act2'];
  var by={}; READ_Q.forEach(function(q){ by[q.k]=q; }); READ_Q=order.map(function(k){ return by[k]; });
  /* alternate DISC and meta questions so the list feels lighter */
  var d=READ_Q.slice(0,6), m=READ_Q.slice(6); var mixd=[d[0],d[3],m[0],m[2],d[1],d[4],m[4],m[6],d[2],d[5],m[8],m[10],m[1],m[3],m[5],m[7],m[9],m[11]]; READ_Q=mixd; })();
