/* شفرة الناس — question banks (Arabic / French). Each run draws a random subset. */
function L(ar, fr){ return {ar:ar, fr:fr}; }

/* ---------- DISC, adults: general pool (6 drawn) ---------- */
var DISC_GEN = [
  {q:L('كي تبدا نهارك، أول حاجة تفكر فيها:','En commençant ta journée, tu penses d’abord à :'),o:[
    ['D',L('شنوة لازم نكمّل اليوم','Ce que je dois accomplir')],['I',L('شكون باش نشوف ولا نحكي معاه','Les personnes que je vais voir')],
    ['S',L('نحب النهار يتعدى هادي من غير مفاجآت','Une journée calme, sans surprise')],['C',L('نراجع اللي مبرمج ونتأكد إنو كل شي في بلاصتو','Vérifier mon planning')]]},
  {q:L('كيفاش تحكي عادة:','En général, tu parles :'),o:[
    ['I',L('برشا، بحماس، ونحكي قصص','Beaucoup, avec enthousiasme et des histoires')],['D',L('مباشر وقصير','De façon directe et brève')],
    ['S',L('بالشوية، ونسمع أكثر مما نحكي','Doucement, j’écoute plus que je ne parle')],['C',L('بالدقة، ونختار كلامي','Avec précision, je choisis mes mots')]]},
  {q:L('الناس يوصفوك عادة:','Les gens te décrivent comme :'),o:[
    ['D',L('قوي، يعرف شنوة يحب','Fort, il sait ce qu’il veut')],['I',L('فرحان واجتماعي','Joyeux et sociable')],
    ['S',L('طيب ويُعتمد عليه','Gentil et fiable')],['C',L('منظم ودقيق','Organisé et précis')]]},
  {q:L('شنوة يقلقك أكثر:','Ce qui t’agace le plus :'),o:[
    ['S',L('التبديل المفاجئ والصراعات','Les changements brusques et les conflits')],['C',L('الغلطات والخدمة المرقعة','Les erreurs et le travail bâclé')],
    ['D',L('الشطان والناس اللي ما تقررش','La lenteur et l’indécision')],['I',L('الروتين والجو البارد','La routine et la froideur')]]},
  {q:L('في نقاش حامي:','Dans une discussion tendue :'),o:[
    ['D',L('ندافع على رأيي للآخر','Je défends mon avis jusqu’au bout')],['C',L('نجيب الحجج والمنطق','J’apporte des arguments logiques')],
    ['S',L('نحاول نهدّي ونلقى حل وسط','J’apaise et je cherche un compromis')],['I',L('نضحّك ونخفف الجو','Je détends l’atmosphère avec humour')]]},
  {q:L('شنوة يحفزك أكثر:','Ce qui te motive le plus :'),o:[
    ['D',L('الربح والتحدي','Gagner et relever des défis')],['I',L('الاعتراف والتصفيق','La reconnaissance')],
    ['S',L('الأمان والجو الطيب','La sécurité et l’harmonie')],['C',L('الجودة والإتقان','La qualité et le travail bien fait')]]},
  {q:L('القرار الصعيب:','Face à une décision difficile :'),o:[
    ['I',L('نتبع إحساسي وحماسي','Je suis mon intuition')],['C',L('نخذ وقتي باش نحلل','Je prends le temps d’analyser')],
    ['D',L('نقرر ونتحمل','Je tranche et j’assume')],['S',L('نشاور ونحب الكل يكون موافق','Je consulte, je veux l’accord de tous')]]},
  {q:L('تحت الضغط تولّي:','Sous pression, tu deviens :'),o:[
    ['D',L('حاد ونقرر وحدي','Brusque, je décide seul')],['I',L('مشتت ونحكي برشا','Dispersé et bavard')],
    ['S',L('نسكت ونتبع برك','Silencieux, je suis le mouvement')],['C',L('ننتقد وننعزل','Critique, je m’isole')]]},
  {q:L('مع الوقت والمواعيد:','Avec le temps et les rendez-vous :'),o:[
    ['D',L('ديما مستعجل، نحب نربح الوقت','Toujours pressé')],['S',L('نمشي بالراحة، أما نكمّل','À mon rythme, mais je finis')],
    ['I',L('مرات نتأخر خاطر نتلهى في الحديث','Parfois en retard, pris dans les discussions')],['C',L('نحترم المواعيد ونخطط','Ponctuel et organisé')]]},
  {q:L('نهار عطلة مثالي:','Une journée de repos idéale :'),o:[
    ['I',L('خرجة مع جماعة كبيرة','Une sortie avec plein d’amis')],['S',L('في الدار مع العايلة، مرتاح','À la maison en famille')],
    ['D',L('نعمل حاجة فيها تحدي ولا إنجاز','Une activité avec un défi')],['C',L('مشروع شخصي ولا قراية حاجة نتعلم منها','Un projet perso ou une lecture')]]},
  {q:L('كي تشري حاجة غالية:','Pour un achat important :'),o:[
    ['C',L('نقارن برشا ونقرى كل التفاصيل','Je compare et je lis tout')],['D',L('نقرر بسرعة كان شفت إنها تخدم','Je décide vite si ça marche')],
    ['S',L('نستشير الناس اللي نثق فيهم ونخذ وقتي','Je consulte mes proches et prends mon temps')],['I',L('يعجبني الشكل والتجربة','Le look et l’expérience me séduisent')]]},
  {q:L('كي يغلط معاك واحد:','Quand quelqu’un fait une erreur avec toi :'),o:[
    ['C',L('نوريه الغلطة بالضبط وكيفاش تتصلح','Je lui montre l’erreur précise et comment corriger')],['I',L('نقلّو بلطف وننساو','Je le dis gentiment et on oublie')],
    ['D',L('نقلّو طول ومن غير لف','Je le dis directement')],['S',L('نسكت مرات باش ما نجرحوش','Parfois je me tais pour ne pas blesser')]]}
];

/* ---------- DISC, adults: context pools (6 drawn) ---------- */
var DISC_CTX = {
 family:[
  {q:L('في الدار، الدور اللي تاخذو من غير ما تحس:','À la maison, ton rôle naturel :'),o:[
    ['D',L('اللي ينظّم ويقرر','Celui qui organise et tranche')],['I',L('اللي يجيب الضحك والحركة','Celui qui met l’ambiance')],
    ['S',L('اللي يهدّي ويعاون الكل','Celui qui apaise et aide tout le monde')],['C',L('اللي يتبع الميزانية والتفاصيل','Celui qui gère le budget et les détails')]]},
  {q:L('كي صغيرك ما يسمعش الكلام:','Quand ton enfant n’obéit pas :'),o:[
    ['D',L('نعلي صوتي ونفرض القرار','J’élève la voix et j’impose')],['I',L('نحاول نقنعو ونردّها لعبة','Je le convaincs en jouant')],
    ['S',L('نصبر ونعاود نحكي بالشوية','Je patiente et répète doucement')],['C',L('نفسّرلو القاعدة وعلاش','J’explique la règle et pourquoi')]]},
  {q:L('في عرس ولا لمة عايلية كبيرة:','À un mariage ou une grande réunion de famille :'),o:[
    ['I',L('نتمتع ونحكي مع الكل','Je profite et parle à tout le monde')],['S',L('نقعد مع الناس اللي نعرفهم مليح','Je reste avec mes proches')],
    ['D',L('نعاون في التنظيم ونعطي التعليمات','J’aide à organiser et je dirige')],['C',L('نلاحظ التفاصيل اللي ناقصة','Je remarque ce qui manque')]]},
  {q:L('كي يصير خلاف مع الشريك (الزوج ولا الزوجة):','En cas de désaccord avec ton/ta partenaire :'),o:[
    ['D',L('نقول اللي في قلبي طول','Je dis tout de suite ce que je pense')],['S',L('نسكت باش ما تكبرش','Je me tais pour ne pas envenimer')],
    ['C',L('نرجع للوقائع ونحلل شنوة صار','Je reviens aux faits')],['I',L('نحب نتصالحو بسرعة ونرجّعو الجو','Je veux vite me réconcilier')]]},
  {q:L('كي تخططو لعطلة العايلة:','Pour organiser les vacances en famille :'),o:[
    ['C',L('نقارن الأسعار ونحضّر برنامج','Je compare les prix et fais un programme')],['D',L('نختار البلاصة ونحسم','Je choisis la destination et je tranche')],
    ['I',L('نقترح أفكار جديدة ومغامرة','Je propose des idées originales')],['S',L('نختار بلاصة نعرفوها ومرتاحين فيها','Je préfère un endroit connu et confortable')]]},
  {q:L('كي حد من العايلة يطلب منك عاونة:','Quand un proche te demande de l’aide :'),o:[
    ['S',L('نقول «إيه» حتى كان عندي برشا','Je dis oui même si je suis débordé')],['D',L('نشوف كان ننجم ونقرر بسرعة','Je vois si je peux et je décide vite')],
    ['C',L('نسأل بالضبط شنوة يحتاج','Je demande précisément ce qu’il faut')],['I',L('نعاونو بفرحة ونجيب معايا ناس','J’aide avec plaisir et j’entraîne d’autres')]]},
  {q:L('الفلوس في الدار:','L’argent à la maison :'),o:[
    ['C',L('نكتب كل مصروف','Je note chaque dépense')],['S',L('نحب ديما نخلي شوية على جنب','Je garde toujours une réserve')],
    ['I',L('نصرف على الفرحة واللمات','Je dépense pour les bons moments')],['D',L('أنا اللي نقرر في المصاريف الكبيرة','Je décide des grosses dépenses')]]},
  {q:L('كي صغيرك ينجح في حاجة:','Quand ton enfant réussit :'),o:[
    ['I',L('نحتفل ونقول للعايلة الكل','Je fête et je le dis à toute la famille')],['D',L('نحطلو هدف أكبر','Je lui fixe un objectif plus grand')],
    ['S',L('نحضنو ونقلّو إني فخور بيه','Je le serre et lui dis ma fierté')],['C',L('نراجع معاه شنوة ينجم يحسّن','Je regarde avec lui ce qu’il peut améliorer')]]},
  {q:L('الدار متاعك لازم تكون:','Ta maison doit être :'),o:[
    ['C',L('مرتبة وكل شي في بلاصتو','Rangée, chaque chose à sa place')],['I',L('مليانة ناس وحركة','Pleine de monde et de vie')],
    ['S',L('دافية ومريحة','Chaleureuse et confortable')],['D',L('عملية وكل شي يمشي بسرعة','Pratique et efficace')]]},
  {q:L('كي يتبدل حاجة كبيرة في العايلة (دار، قراية):','Quand un grand changement arrive (déménagement, école) :'),o:[
    ['D',L('نشوفها فرصة ونتحرك','J’y vois une opportunité')],['I',L('نتحمس للجديد','La nouveauté m’enthousiasme')],
    ['S',L('نتقلق ونحتاج وقت','Je m’inquiète, j’ai besoin de temps')],['C',L('نحضّر كل شي بالتفصيل','Je prépare tout en détail')]]}
 ],
 personal:[
  {q:L('مع صحابك، إنت:','Avec tes amis, tu es :'),o:[
    ['I',L('اللي يجمعهم ويقترح الخرجات','Celui qui rassemble et propose les sorties')],['S',L('الصاحب اللي يسمع ويُعتمد عليه','L’ami fidèle qui écoute')],
    ['D',L('اللي يقرر وين نمشيو','Celui qui décide où aller')],['C',L('اللي ينظّم ويحجز','Celui qui organise et réserve')]]},
  {q:L('كي تتعلم حاجة جديدة:','Quand tu apprends quelque chose :'),o:[
    ['C',L('نقرى ونفهم القواعد قبل','Je lis et comprends les règles d’abord')],['D',L('ندخل طول ونجرّب','Je me lance directement')],
    ['I',L('نتعلم مع ناس ونتمتع','J’apprends avec d’autres, dans le plaisir')],['S',L('نمشي خطوة بخطوة على راحتي','J’avance pas à pas à mon rythme')]]},
  {q:L('كي صاحبك عندو مشكل:','Quand un ami a un problème :'),o:[
    ['S',L('نسمعلو ونكون حذاه','Je l’écoute et je suis là')],['D',L('نقلّو الحل طول','Je lui donne la solution directement')],
    ['I',L('نخرجو ونبدّلولو الجو','Je l’emmène se changer les idées')],['C',L('نعاونو يحلل ويفهم','Je l’aide à analyser')]]},
  {q:L('في السوشيال ميديا:','Sur les réseaux sociaux :'),o:[
    ['I',L('ننشر برشا ونحب التفاعل','Je publie beaucoup et j’aime les réactions')],['C',L('نقرى ونتثبت قبل ما نشارك','Je vérifie avant de partager')],
    ['S',L('نتبع صحابي ونحط لايك','Je suis mes amis et je like')],['D',L('ننشر قليل، وكي ننشر رأيي واضح','Je publie peu, mais avec un avis tranché')]]},
  {q:L('هدف شخصي (رياضة، ريجيم):','Un objectif perso (sport, régime) :'),o:[
    ['D',L('نحطو كبير ونمشي فيه بقوة','Je vise haut et je fonce')],['C',L('نعمل خطة ونتبع الأرقام','Je fais un plan et je suis les chiffres')],
    ['I',L('نبدا بحماس مع جماعة','Je démarre à fond avec un groupe')],['S',L('نمشي بالشوية أما بانتظام','J’avance lentement mais régulièrement')]]},
  {q:L('في الكرهبة وفي الزحمة:','Au volant, dans les bouchons :'),o:[
    ['D',L('نتقلق ونحب نفوت','Je m’énerve, je veux passer')],['I',L('نحط الموسيقى ونحكي في التليفون','Musique et appels')],
    ['S',L('نصبر، ما فماش حل','Je patiente')],['C',L('حسبت الطريق الأقصر قبل ما نخرج','J’avais calculé le meilleur trajet')]]},
  {q:L('كي تتعرف على ناس جدد:','En rencontrant des inconnus :'),o:[
    ['I',L('نحكي معاهم طول','J’engage tout de suite la conversation')],['S',L('نستنى هوما يبداو','J’attends qu’ils viennent vers moi')],
    ['C',L('نلاحظ قبل ما نحكي','J’observe avant de parler')],['D',L('نعرّف بروحي ونسأل شنوة يخدمو','Je me présente et demande ce qu’ils font')]]},
  {q:L('كي تحكي حكاية:','Quand tu racontes une histoire :'),o:[
    ['I',L('نزيد ونمثّل ونضحّك','J’en rajoute, je mime, je fais rire')],['C',L('نحكيها بالترتيب وبالتفاصيل','Dans l’ordre, avec les détails')],
    ['D',L('نوصل للنهاية بسرعة','J’arrive vite à la fin')],['S',L('نحكيها بهدوء ونسأل رأي الناس','Calmement, en demandant l’avis des autres')]]},
  {q:L('كي تحس روحك تعبان:','Quand tu es fatigué :'),o:[
    ['S',L('نرتاح في الدار مع القريبين','Je me repose chez moi avec mes proches')],['I',L('نخرج مع صحابي باش نتبدل','Je sors voir des amis')],
    ['D',L('نعمل حاجة مفيدة باش نحس روحي منتج','Je fais quelque chose d’utile')],['C',L('نرتّب ولا نقرا','Je range ou je lis')]]},
  {q:L('الهدية المثالية ليك:','Le cadeau idéal pour toi :'),o:[
    ['C',L('حاجة مفيدة ومن نوعية باهية','Un objet utile et de qualité')],['I',L('مفاجأة قدام الناس','Une surprise devant tout le monde')],
    ['S',L('حاجة فيها معنى من حد قريب','Un geste qui a du sens, d’un proche')],['D',L('تجربة فيها تحدي ولا مغامرة','Une expérience avec un défi')]]}
 ],
 pro:[
  {q:L('في خدمة جماعية، الدور اللي تاخذو:','En équipe, ton rôle naturel :'),o:[
    ['D',L('اللي يقسم الخدمة ويدفع للنتيجة','Répartir et pousser vers le résultat')],['S',L('اللي يعاون الكل ويخلي الجو مريح','Aider tout le monde et garder une bonne ambiance')],
    ['C',L('اللي يثبت في الجودة والأخطاء','Vérifier la qualité')],['I',L('اللي يحمّس ويجيب أفكار','Motiver et proposer des idées')]]},
  {q:L('في اجتماع طويل:','Dans une longue réunion :'),o:[
    ['D',L('نتقلق، نحب نوصلو لقرار','Je m’impatiente, je veux une décision')],['I',L('نحكي برشا ونقترح','Je parle et je propose beaucoup')],
    ['S',L('نسمع ونحكي كان سألوني','J’écoute et je parle si on me sollicite')],['C',L('نسجّل ونسأل أسئلة دقيقة','Je note et pose des questions précises')]]},
  {q:L('كي تاخذ مسؤولية جديدة، تحتاج أكثر:','Avec une nouvelle responsabilité, tu as surtout besoin :'),o:[
    ['S',L('نفهم شنوة متوقع مني','De savoir ce qu’on attend de moi')],['D',L('الصلاحيات والحرية','D’autorité et de liberté')],
    ['C',L('المعلومات والقواعد الواضحة','D’informations et de règles claires')],['I',L('نعرف شكون باش نخدم معاهم','De connaître l’équipe')]]},
  {q:L('كي يصير مشكل في الخدمة:','Face à un problème au travail :'),o:[
    ['C',L('نحلل الأسباب قبل','J’analyse les causes')],['D',L('نتحرك طول','J’agis tout de suite')],
    ['I',L('نجمع الفريق ونلقاو حل','Je réunis l’équipe pour trouver une solution')],['S',L('نحافظ على الهدوء ونكمّل','Je garde mon calme et je continue')]]},
  {q:L('مع حريف صعيب:','Avec un client difficile :'),o:[
    ['D',L('نكون حازم ونحدد الحدود','Je suis ferme et je pose des limites')],['I',L('نحاول نربحو بالكلام الحلو','J’essaie de le séduire')],
    ['S',L('نصبر ونسمعو للآخر','Je l’écoute patiemment jusqu’au bout')],['C',L('نرجع للعقد والوقائع','Je reviens au contrat et aux faits')]]},
  {q:L('الخدمة اللي تعجبك أكثر:','Le travail que tu préfères :'),o:[
    ['I',L('بيع، تواصل، ناس','Vente, communication, contact')],['C',L('تحليل، أرقام، جودة','Analyse, chiffres, qualité')],
    ['D',L('قيادة مشاريع وتحديات','Piloter des projets, relever des défis')],['S',L('متابعة وخدمة الناس','Suivi et accompagnement')]]},
  {q:L('كي يبدلو طريقة الخدمة:','Quand on change les méthodes de travail :'),o:[
    ['S',L('نحتاج وقت ونفهم علاش','J’ai besoin de temps et de comprendre')],['D',L('كان أسرع، يلا','Si c’est plus rapide, allons-y')],
    ['I',L('نتحمس للجديد','La nouveauté m’enthousiasme')],['C',L('نحب نشوف الدليل إنها أحسن','Je veux la preuve que c’est mieux')]]},
  {q:L('التقييم اللي يفرحك أكثر:','Le compliment qui te touche le plus :'),o:[
    ['I',L('«الكل يحبك وعندك تأثير»','« Tout le monde t’apprécie »')],['D',L('«حققت الهدف قبل الوقت»','« Objectif atteint avant l’heure »')],
    ['S',L('«من غيرك الفريق ما يمشيش»','« L’équipe ne tiendrait pas sans toi »')],['C',L('«خدمتك بلا غلطة»','« Ton travail est irréprochable »')]]},
  {q:L('بلاصة خدمتك:','Ton espace de travail :'),o:[
    ['C',L('مرتبة ومنظمة','Rangé et organisé')],['I',L('فيها صور وحاجات شخصية','Plein de photos et d’objets perso')],
    ['D',L('عملية، كان اللي نحتاجو','Fonctionnel, l’essentiel')],['S',L('مريحة ودافية','Confortable et chaleureux')]]},
  {q:L('كي تحب تقنع مديرك ولا شريكك:','Pour convaincre ton chef ou un associé :'),o:[
    ['C',L('نحضّر ملف بالأرقام','Je prépare un dossier chiffré')],['D',L('نقلّو النتيجة اللي باش نربحوها','J’annonce le gain attendu')],
    ['I',L('نحكيلو بحماس ونرسملو الصورة','Je raconte avec passion')],['S',L('نستنى الوقت المناسب ونحكي بهدوء','J’attends le bon moment et je parle calmement')]]}
 ]
};

/* ---------- DISC, kids 7–12 (10 drawn). The child answers; a parent can read aloud. ---------- */
var DISC_KID = [
  {e:'⚽',q:L('في الراحة (الكور)، تحب:','À la récré, tu préfères :'),o:[
    ['D',L('نكون أنا اللي نختار اللعبة','Choisir le jeu')],['I',L('نلعب مع برشا صغار ونضحك','Jouer avec plein d’enfants et rire')],
    ['S',L('نلعب مع صاحبي المفضّل','Jouer avec mon meilleur ami')],['C',L('لعبة فيها قواعد ولا بازل','Un jeu avec des règles ou un puzzle')]]},
  {e:'✏️',q:L('كي المعلمة تعطي تمرين صعيب:','Quand la maîtresse donne un exercice difficile :'),o:[
    ['D',L('نحب نكون الأول اللي يكمّل','Je veux finir le premier')],['I',L('نسأل صاحبي اللي حذايا','Je demande à mon voisin')],
    ['S',L('نستنى المعلمة تفسّر مرة أخرى','J’attends qu’elle réexplique')],['C',L('نقرا السؤال برشا مرات','Je relis la question plusieurs fois')]]},
  {e:'🎲',q:L('كي تخسر في لعبة:','Quand tu perds à un jeu :'),o:[
    ['D',L('نتغشش ونحب نعاود','Je me fâche et je veux rejouer')],['I',L('نضحك وننسى','Je rigole et j’oublie')],
    ['S',L('ما يهمنيش، المهم لعبنا مع بعضنا','Pas grave, on a joué ensemble')],['C',L('نحب نفهم علاش خسرت','Je veux comprendre pourquoi')]]},
  {e:'🧸',q:L('بيتك:','Ta chambre :'),o:[
    ['C',L('مرتبة، كل لعبة في بلاصتها','Rangée, chaque jouet à sa place')],['I',L('فيها برشا ألوان وحاجات','Pleine de couleurs et de choses')],
    ['S',L('فيها لعبتي المفضّلة اللي ما نبدلهاش','Avec mon jouet préféré que je garde toujours')],['D',L('ما يهمنيش، نحب نلعب برا','Peu importe, je préfère jouer dehors')]]},
  {e:'🎂',q:L('في عيد ميلادك تحب:','Pour ton anniversaire, tu veux :'),o:[
    ['I',L('حفلة كبيرة بصحابي الكل','Une grande fête avec tous mes amis')],['S',L('العايلة وصاحب ولا زوز','La famille et un ou deux amis')],
    ['D',L('ألعاب ومسابقات نربح فيها','Des jeux et des concours à gagner')],['C',L('الهدية اللي طلبتها بالضبط','Le cadeau exact que j’ai demandé')]]},
  {e:'🙅',q:L('كي ماما ولا بابا يقولولك «لا»:','Quand papa ou maman dit non :'),o:[
    ['D',L('نعاند ونعاود نطلب','J’insiste et je redemande')],['I',L('نحاول نضحّكهم باش يقبلو','J’essaie de les faire rire')],
    ['S',L('نقبل حتى كان حزين','J’accepte même si je suis triste')],['C',L('نسأل «علاش؟»','Je demande « pourquoi ? »')]]},
  {e:'👋',q:L('صغير جديد جا للقسم:','Un nouvel élève arrive en classe :'),o:[
    ['I',L('نمشي نحكي معاه طول','Je vais lui parler tout de suite')],['S',L('نستنى شوية، من بعد نحكي معاه','J’attends un peu, puis je lui parle')],
    ['D',L('نوريه كيفاش تمشي الأمور في الكور','Je lui montre comment ça marche à la récré')],['C',L('نلاحظو قبل','Je l’observe d’abord')]]},
  {e:'🏫',q:L('أكثر حاجة تعجبك في القراية:','Ce que tu préfères à l’école :'),o:[
    ['D',L('كي نربح ولا نكون الأول','Gagner ou être premier')],['I',L('الكور وصحابي','La récré et les copains')],
    ['S',L('المعلمة الطيبة','Ma maîtresse gentille')],['C',L('كي نتعلم حاجة جديدة ونفهمها','Apprendre et comprendre')]]},
  {e:'😬',q:L('كي تعمل غلطة:','Quand tu fais une erreur :'),o:[
    ['C',L('نتقلق برشا ونحب نصلحها','Ça m’embête beaucoup, je veux corriger')],['D',L('نقول موش أنا','Je dis que ce n’est pas moi')],
    ['I',L('نضحك ونكمّل','Je rigole et je continue')],['S',L('نخاف لا يتغششو مني','J’ai peur qu’on soit fâché contre moi')]]},
  {e:'🤝',q:L('في لعبة جماعية:','Dans un jeu en équipe :'),o:[
    ['D',L('نحب نكون القائد','Je veux être le chef')],['I',L('نحمّس الفريق ونصيّح','J’encourage l’équipe en criant')],
    ['S',L('نعاون صحابي','J’aide mes copains')],['C',L('نتثبت إنو الكل يحترم القواعد','Je vérifie que tout le monde respecte les règles')]]},
  {e:'📺',q:L('في الرسوم المتحركة، تحب الشخصية:','Dans les dessins animés, tu préfères le personnage :'),o:[
    ['D',L('القوية اللي تربح ديما','Fort, qui gagne toujours')],['I',L('اللي تضحّك','Drôle, qui fait rire')],
    ['S',L('الطيبة اللي تعاون صحابها','Gentil, qui aide ses amis')],['C',L('الذكية اللي تلقى الحلول','Malin, qui trouve les solutions')]]},
  {e:'🆕',q:L('كي تبدا لعبة جديدة:','Avec un nouveau jeu :'),o:[
    ['D',L('نبدا نلعب طول','Je commence tout de suite')],['C',L('نقرا القواعد قبل','Je lis les règles d’abord')],
    ['I',L('نجيب صحابي يلعبو معايا','J’invite des copains')],['S',L('نتفرج على غيري قبل','Je regarde les autres d’abord')]]},
  {e:'😠',q:L('كي تكون زعفان:','Quand tu es en colère :'),o:[
    ['D',L('نصيّح ونقول اللي في قلبي','Je crie et je dis tout')],['I',L('نحكي لبرشا ناس','J’en parle à tout le monde')],
    ['S',L('نسكت ونبقى وحدي','Je me tais et je reste seul')],['C',L('نفكر برشا في اللي صار','Je repense beaucoup à ce qui s’est passé')]]},
  {e:'😄',q:L('شنوة يفرحك أكثر:','Ce qui te rend le plus content :'),o:[
    ['D',L('كي نربح','Quand je gagne')],['I',L('كي الناس يصفقولي','Quand on m’applaudit')],
    ['S',L('كي العايلة الكل مع بعضها','Quand toute la famille est réunie')],['C',L('كي نعمل حاجة بلا غلطة','Quand je fais quelque chose sans erreur')]]}
];

/* ---------- Meta-programs, adults: 4 per program, 2 drawn ---------- */
var MP_BANK = {
 dir:[
  [L('علاش تخدم وتتعب؟','Pourquoi travailles-tu dur ?'),L('باش نوصل لحياة أحسن ونحقق أهدافي','Pour vivre mieux et réaliser mes objectifs'),L('باش نأمّن روحي وعايلتي ونتفادى المفاجآت الخايبة','Pour me mettre à l’abri, moi et les miens, des mauvaises surprises')],
  [L('كي تختار خدمة ولا مشروع، تسأل أكثر:','En choisissant un projet, tu te demandes surtout :'),L('شنوة باش نربح؟','Qu’est-ce que je vais gagner ?'),L('شنوة المخاطر اللي لازم نتفاداها؟','Quels risques dois-je éviter ?')],
  [L('علاش تعمل الرياضة ولا تاكل صحي؟','Pourquoi fais-tu du sport ou manges-tu sain ?'),L('باش نكون في فورمة ونحس روحي باهي','Pour être en forme'),L('باش نحمي صحتي ونتفادى المشاكل','Pour protéger ma santé et éviter les soucis')],
  [L('كي تشري دار ولا كرهبة، أهم حاجة:','Pour un logement ou une voiture, l’essentiel :'),L('الحاجات الباهية اللي فيها','Ses avantages'),L('إنو ما يكونش فيها مشاكل','Qu’il n’y ait pas de problèmes')]
 ],
 scope:[
  [L('كي حد يحكيلك على مشروع، تحب تسمع:','Quand on te présente un projet, tu veux :'),L('الفكرة العامة في دقيقة','L’idée générale en une minute'),L('التفاصيل خطوة بخطوة','Les détails étape par étape')],
  [L('كي تحكي على عطلتك:','Pour raconter tes vacances :'),L('«كانت ممتازة، ارتحت برشا»','« C’était génial, je me suis reposé »'),L('نحكي النهار بنهار، وين مشيت وشنوة كليت','Je raconte jour par jour')],
  [L('كي تقرا مقال:','En lisant un article :'),L('نقرا العنوان والخلاصة','Je lis le titre et la conclusion'),L('نقرا كل كلمة','Je lis tout, mot à mot')],
  [L('كي تفسّر لحد الطريق:','Pour indiquer un chemin :'),L('نقلّو الاتجاه العام','Je donne la direction générale'),L('نقلّو كل منعرج بالضبط','J’indique chaque virage')]
 ],
 ref:[
  [L('كيفاش تعرف إنك عملت خدمة باهية؟','Comment sais-tu que tu as bien travaillé ?'),L('نحس بيها في داخلي','Je le sens en moi'),L('كي الناس يقولولي، ولا النتائج تبان','Quand on me le dit ou que les résultats le montrent')],
  [L('قبل ما تشري حاجة:','Avant d’acheter :'),L('نقرر بروحي','Je décide seul'),L('نقرى التعاليق ونسأل الناس','Je lis les avis et je demande')],
  [L('كي حد ينتقد خدمتك:','Quand on critique ton travail :'),L('نسمع، أما نبقى على رأيي كان مقتنع','J’écoute, mais je garde mon avis si je suis sûr'),L('نعاود نفكر، يمكن عندو الحق','Je reconsidère, il a peut-être raison')],
  [L('كي تلبس لمناسبة مهمة:','Pour t’habiller pour un événement :'),L('نلبس اللي يعجبني أنا','Ce qui me plaît à moi'),L('نسأل رأي حد قبل ما نخرج','Je demande un avis avant de sortir')]
 ],
 proc:[
  [L('كي تاخذ خدمة جديدة:','Pour une nouvelle tâche :'),L('نحب نلقى طريقتي ونجرب حلول','Je trouve ma propre méthode'),L('نحب طريقة واضحة نتبعها','Je préfère une méthode claire à suivre')],
  [L('الجملة اللي تعجبك أكثر:','La phrase que tu préfères :'),L('«عندك برشا خيارات»','« Tu as plein d’options »'),L('«هاي الطريقة الصحيحة»','« Voici la bonne méthode »')],
  [L('كي تطيّب وصفة:','Pour cuisiner une recette :'),L('نبدّل ونزيد من عندي','J’improvise à ma façon'),L('نتبع الوصفة بالضبط','Je suis la recette à la lettre')],
  [L('كي تركّب خزانة ولا طاولة جديدة:','Pour monter un meuble :'),L('نركّب بالفهم من غير الكتيّب','Au feeling, sans notice'),L('نتبع الكتيّب مرحلة بمرحلة','Je suis la notice étape par étape')]
 ],
 same:[
  [L('كي تقارن حياتك توا بالعام اللي فات، تشوف أكثر:','En comparant ta vie à l’an dernier, tu vois surtout :'),L('شنوة اللي بقى كيف كيف','Ce qui est resté pareil'),L('شنوة اللي تبدّل','Ce qui a changé')],
  [L('تحب أكثر:','Tu préfères :'),L('الاستقرار: نفس البلاصة ونفس الطريقة','La stabilité : même lieu, même façon de faire'),L('التبديل والحاجات الجديدة كل مدة','Le changement et la nouveauté régulière')],
  [L('في الريسطو:','Au restaurant :'),L('نطلب الماكلة اللي نعرفها','Je prends le plat que je connais'),L('نجرّب حاجة جديدة','J’essaie un nouveau plat')],
  [L('كي تشري تليفون جديد:','Avec un nouveau téléphone :'),L('نحبو يكون كيف القديم باش ما نضيعش','Je veux qu’il ressemble à l’ancien'),L('نتمتع بالحاجات الجديدة اللي فيه','J’adore découvrir les nouveautés')]
 ],
 act:[
  [L('كي تجيك فرصة:','Face à une opportunité :'),L('نتحرك طول ونشوف من بعد','J’agis tout de suite'),L('نستنى، نفهم ونحلل قبل','J’attends, je comprends et j’analyse')],
  [L('في جماعة، إنت عادة:','En groupe, tu es plutôt :'),L('اللي يبدا ويتحرك','Celui qui lance'),L('اللي يستنى يشوف شنوة باش يصير','Celui qui observe d’abord')],
  [L('كي يلزمك تتصل بحد ما تعرفوش:','Quand tu dois appeler un inconnu :'),L('نتصل طول','J’appelle tout de suite'),L('نأجّل ونحضّر روحي','Je repousse et je me prépare')],
  [L('كي تشوف مشكل في الحومة:','Face à un problème dans le quartier :'),L('نتحرك وندبّر حل','J’agis et je trouve une solution'),L('نستنى نشوف شكون يتحرك','J’attends de voir qui va agir')]
 ]
};

/* ---------- Meta-programs, kids: 3 programs, 3 each, 2 drawn ---------- */
var MP_KID = {
 dir:[
  [L('الصباح، كي تحضّر محفظتك، تفكر أكثر في:','Le matin, en préparant ton cartable, tu penses surtout :'),L('الحاجات الباهية اللي باش نعملها اليوم','Aux choses chouettes que je vais faire'),L('ما ننسى حتى حاجة','À ne rien oublier')],
  [L('في لعبة فيديو ولا لعبة جديدة، تحب أكثر:','Dans un nouveau jeu, tu aimes surtout :'),L('نوصل للمرحلة الجاية ونربح','Passer au niveau suivant et gagner'),L('ما نغلطش وما نخسرش حياتي','Ne pas faire d’erreur et ne pas perdre de vie')],
  [L('علاش تاكل الخضرة؟','Pourquoi tu manges des légumes ?'),L('باش نكبر ونولّي قوي','Pour grandir et devenir fort'),L('باش ما نمرضش','Pour ne pas tomber malade')]
 ],
 scope:[
  [L('كي تحكي على نهارك في القراية:','Pour raconter ta journée d’école :'),L('«كان باهي»','« C’était bien »'),L('نحكي كل شي صار بالترتيب','Je raconte tout dans l’ordre')],
  [L('كي ترسم:','Quand tu dessines :'),L('رسمة كبيرة بالألوان','Un grand dessin en couleurs'),L('نزيد برشا تفاصيل صغار','J’ajoute plein de petits détails')],
  [L('بعد ما تتفرج على فيلم:','Après un film :'),L('نتذكر القصة بالعموم','Je me souviens de l’histoire en gros'),L('نتذكر كل مشهد','Je me souviens de chaque scène')]
 ],
 proc:[
  [L('كي تلعب ليغو:','Avec des Lego :'),L('نبني اللي في بالي','Je construis ce que j’imagine'),L('نتبع الصور مرحلة بمرحلة','Je suis le modèle étape par étape')],
  [L('كي تلعب لعبة:','Pour un jeu :'),L('نبدّل القواعد ونخترع','Je change les règles et j’invente'),L('نحب نلعبو بالقواعد الصحيحة','Je veux jouer avec les vraies règles')],
  [L('كي ماما تطلب منك حاجة:','Quand maman te demande quelque chose :'),L('نعملها بطريقتي','Je le fais à ma façon'),L('نحب تقلّي بالضبط كيفاش','Je veux qu’elle me dise exactement comment')]
 ]
};

var CONV = {
  channel:{q:L('باش تقتنع بمنتج ولا فكرة، تحتاج أكثر:','Pour être convaincu par un produit ou une idée, tu as besoin de :'), o:[
    ['see',L('نشوفو بعيني (صور، فيديو، عرض مباشر)','Le voir (photos, vidéo, démo)')],['hear',L('نسمع عليه من حد نثق فيه','En entendre parler par quelqu’un de confiance')],
    ['read',L('نقرى عليه (تعاليق، فيش، مقال)','Lire (avis, fiche, article)')],['do',L('نجرّبو بيدي','L’essayer moi-même')]]},
  count:{q:L('وقداش من مرة يلزمك قبل ما تقتنع؟','Combien de fois avant d’être convaincu ?'), o:[
    ['auto',L('مرة وحدة تكفي','Une seule fois suffit')],['times',L('زوز ولا ثلاثة مرات','Deux ou trois fois')],
    ['period',L('مدة من الوقت (أسبوع، شهر)','Sur une période (une semaine, un mois)')],['always',L('ديما نعاود نتثبت','Je revérifie toujours')]]}
};


/* ---------- Teens 13–15: DISC (12, 10 drawn) ---------- */
var DISC_TEEN = [
  {q:L('في القروب متاع القسم في الواتساب، إنت:','Dans le groupe WhatsApp de la classe, tu es :'),o:[
    ['D',L('اللي يقرر وين نتلاقاو ووقتاش','Celui qui décide où et quand on se voit')],['I',L('اللي يبعث برشا ويضحّك الناس','Celui qui envoie plein de messages et fait rire')],
    ['S',L('نقرا ونجاوب كي يلزم','Je lis et je réponds quand il faut')],['C',L('اللي يصحّح المعلومات والمواعيد','Celui qui corrige les infos et les horaires')]]},
  {q:L('خدمة جماعية في القراية (exposé):','Un exposé en groupe :'),o:[
    ['D',L('نقسّم الخدمة ونوقّت','Je répartis le travail et je fixe les délais')],['I',L('نحب نكون اللي يقدّم قدام القسم','Je veux présenter devant la classe')],
    ['S',L('نعاون شكون يحتاج وناخذ الجزء اللي يبقى','J’aide les autres et je prends la partie restante')],['C',L('ندوّر على المعلومات الصحيحة والمصادر','Je cherche les bonnes infos et les sources')]]},
  {q:L('كي الأستاذ يظلمك في عدد:','Quand un prof te met une note injuste :'),o:[
    ['D',L('نمشي نحكي معاه طول','Je vais lui parler directement')],['I',L('نحكي لصحابي ونشوف رايهم','J’en parle à mes amis')],
    ['S',L('نسكت، أما نبقى متقلق','Je ne dis rien mais ça me reste')],['C',L('نراجع الإصلاح ونجيب الدليل','Je vérifie la correction et j’apporte la preuve')]]},
  {q:L('سبت مثالي:','Un samedi idéal :'),o:[
    ['D',L('ماتش ولا تحدّي نربح فيه','Un match ou un défi à gagner')],['I',L('خرجة مع برشا صحاب','Une sortie avec plein d’amis')],
    ['S',L('الدار، فيلم مع صاحبي ولا العايلة','À la maison, un film avec un ami ou la famille')],['C',L('نتعلم حاجة: كود، رسم، موسيقى','Apprendre un truc : code, dessin, musique')]]},
  {q:L('كي الوالدين يقولولك «لا»:','Quand tes parents disent « non » :'),o:[
    ['D',L('نتفاوض باش نربح','Je négocie pour gagner')],['I',L('نحاول نضحّكهم ونقنعهم','J’essaie de les faire rire et de les convaincre')],
    ['S',L('نقبل حتى كان ما عجبنيش','J’accepte même si ça ne me plaît pas')],['C',L('نسأل علاش ونحب سبب منطقي','Je demande pourquoi, je veux une vraie raison')]]},
  {q:L('في السوشيال ميديا:','Sur les réseaux :'),o:[
    ['D',L('نتبع اللي ينجحو ويربحو','Je suis ceux qui réussissent')],['I',L('ننشر ستوريات برشا','Je poste beaucoup de stories')],
    ['S',L('نتفرج أكثر مما ننشر','Je regarde plus que je ne poste')],['C',L('نتثبت قبل ما نصدّق ولا نبارتاجي','Je vérifie avant de croire ou partager')]]},
  {q:L('كي تبدا هواية جديدة:','Quand tu commences un nouveau loisir :'),o:[
    ['D',L('نحب نولّي الأحسن فيها بسرعة','Je veux vite devenir le meilleur')],['I',L('نحب نعملها مع صحابي','Je veux la faire avec des amis')],
    ['S',L('نمشي بالشوية ونتعوّد','J’y vais doucement')],['C',L('نتفرج على tutos ونتعلم القواعد','Je regarde des tutos et j’apprends les règles')]]},
  {q:L('صاحبك عندو مشكل كبير:','Ton ami a un gros problème :'),o:[
    ['D',L('نقلّو شنوة يعمل','Je lui dis quoi faire')],['I',L('نخرّجو ونبدّلّو الجو','Je le sors pour lui changer les idées')],
    ['S',L('نسمعلو مدة طويلة','Je l’écoute longtemps')],['C',L('نفكر معاه في الحلول وحدة بوحدة','On réfléchit aux solutions une par une')]]},
  {q:L('قبل الامتحان:','Avant un examen :'),o:[
    ['D',L('نراجع الحاجات اللي تجيب أكثر أعداد','Je révise ce qui rapporte le plus de points')],['I',L('نراجع مع صحابي','Je révise avec des amis')],
    ['S',L('نبدا بكري ونمشي بالشوية','Je commence tôt, tranquillement')],['C',L('نعمل برنامج مفصّل ونتبعو','Je fais un planning détaillé et je le suis')]]},
  {q:L('بيتك:','Ta chambre :'),o:[
    ['D',L('بيتي، وأنا نقرر فيها','C’est mon espace, je décide')],['I',L('فيها برشا صور وألوان','Pleine de photos et de couleurs')],
    ['S',L('مريحة ونحب نبقى فيها','Confortable, j’aime y rester')],['C',L('مرتّبة وكل حاجة في بلاصتها','Rangée, chaque chose à sa place')]]},
  {q:L('كي تغلط قدام الناس:','Quand tu te trompes devant tout le monde :'),o:[
    ['D',L('نصلّح ونكمّل كأن ما صار شي','Je corrige et je continue')],['I',L('نضحك على روحي','J’en ris')],
    ['S',L('نحشم ونسكت','J’ai honte et je me tais')],['C',L('نعاود نفكر فيها برشا من بعد','J’y repense beaucoup après')]]},
  {q:L('صغير جديد في القسم:','Un nouveau dans la classe :'),o:[
    ['D',L('نوريه كيفاش تمشي الأمور','Je lui montre comment ça marche')],['I',L('نعرّفو على الكل','Je le présente à tout le monde')],
    ['S',L('نقعد حذاه ونعاونو','Je m’assois à côté et je l’aide')],['C',L('نلاحظو قبل ما نحكي معاه','Je l’observe avant de lui parler')]]}
];

/* ---------- Teens: meta-programs (4 programs, 3 each) ---------- */
var MP_TEEN = {
 dir:[
  [L('علاش تقرا؟','Pourquoi tu étudies ?'),L('باش نوصل للشعبة ولا الخدمة اللي نحلم بيها','Pour atteindre la filière ou le métier dont je rêve'),L('باش نأمّن مستقبلي وما نندمش','Pour assurer mon avenir et ne pas avoir de regrets')],
  [L('في الرياضة، تحب أكثر:','En sport, tu aimes surtout :'),L('نربح ونتقدّم','Gagner et progresser'),L('ما نتجرحش وما نغلطش','Ne pas me blesser ni faire d’erreur')],
  [L('كي تختار صحابك:','Pour choisir tes amis :'),L('ناس يخلّوني نكبر','Des gens qui me font grandir'),L('ناس ما يجيبولي حتى مشكل','Des gens qui ne m’attirent pas d’ennuis')]
 ],
 scope:[
  [L('كي تحكي على فيلم:','Pour raconter un film :'),L('الفكرة في جملتين','L’idée en deux phrases'),L('المشاهد بالترتيب','Les scènes dans l’ordre')],
  [L('كي تراجع درس:','Pour réviser une leçon :'),L('نفهم الفكرة الكبيرة','Je comprends l’idée générale'),L('نحفظ كل تفصيل','J’apprends chaque détail')],
  [L('كي تحكي على سفرة:','Pour raconter un voyage :'),L('«كانت ممتازة»','« C’était génial »'),L('وين مشينا نهار بنهار','Où on est allés, jour par jour')]
 ],
 ref:[
  [L('كيفاش تعرف إنك لابس مليح؟','Comment sais-tu que tu es bien habillé ?'),L('نحس بيها','Je le sens'),L('كي صحابي يقولولي','Quand mes amis me le disent')],
  [L('كي تختار شعبة ولا هواية:','Pour choisir une filière ou un loisir :'),L('نختار اللي نحس بيه أنا','Je choisis ce que je ressens'),L('نسأل الوالدين والأساتذة قبل','Je demande d’abord aux parents et aux profs')],
  [L('كي ستوري ما جابتش لايكات:','Quand une story n’a pas de likes :'),L('عادي، عجبتني أنا','Pas grave, elle me plaît'),L('نحس إنها ما كانتش باهية','Je me dis qu’elle n’était pas bien')]
 ],
 proc:[
  [L('لعبة جديدة:','Un nouveau jeu :'),L('نجرّب ونكتشف وحدي','J’essaie et je découvre seul'),L('نقرا القواعد ولا نتفرج على tuto','Je lis les règles ou je regarde un tuto')],
  [L('كي الأستاذ يعطي تمرين:','Quand le prof donne un exercice :'),L('نلقى طريقتي','Je trouve ma méthode'),L('نحب نعرف الطريقة اللي يحبها','Je veux connaître la méthode attendue')],
  [L('كي تطيّب حاجة:','Quand tu cuisines :'),L('نبدّل ونزيد','J’improvise'),L('نتبع الوصفة','Je suis la recette')]
 ]
};
