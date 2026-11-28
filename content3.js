/* شفرة الناس v3.1: examples by relation. rel = child | spouse (family), friend (personal), work (pro: uses TYPE_PHRASES / T.talk / FLEX). */

var REL_OF = {family:['child','spouse'], personal:['friend'], pro:['work']};

/* How to talk + what to avoid, by relation and by the other person's type */
var TALK = {
 child:{
  D:{talk:[L('اعطيه خيار بين زوز، موش أمر: «تلبس الأزرق ولا الأحمر؟»','Donnez-lui un choix entre deux, pas un ordre : « le bleu ou le rouge ? »'),L('حوّل الطلب لتحدي: «نشوفو تكمّل قبل ما الماء يسخن»','Transformez la demande en défi : « voyons si tu finis avant que l’eau chauffe »'),L('اعطيه مسؤولية صغيرة متاعو هو: «إنت مسؤول على الطاولة»','Donnez-lui une petite responsabilité à lui : « tu es chargé de la table »')],
     avoid:L('صراع القوة قدام الناس، و«على خاطر أنا قلت».','Le bras de fer en public et « parce que je l’ai dit ».')},
  I:{talk:[L('ردّ الحاجة لعبة ولا أغنية','Faites-en un jeu ou une chanson'),L('افرح بيه قدام العايلة كي يعمل حاجة باهية','Félicitez-le devant la famille quand il réussit'),L('احكيلو قصة قبل الطلب، وخلّيه يحكيلك نهارو','Racontez-lui une histoire avant la demande, laissez-le raconter sa journée')],
     avoid:L('تعاقبو بالعزلة («اقعد وحدك في بيتك») ولا تضحك عليه قدام الناس.','Le punir par l’isolement (« va seul dans ta chambre ») ou se moquer de lui devant les autres.')},
  S:{talk:[L('علمو بكري بأي تبديل: «غدوة باش نمشيو لجدّك»','Prévenez-le tôt de tout changement : « demain on va chez papi »'),L('حافظ على نفس الروتين، خاصة الصباح وقبل النوم','Gardez la même routine, surtout le matin et au coucher'),L('اسألو بالشوية واستنى الجواب: «كيفاش كان نهارك؟»','Demandez doucement et attendez la réponse : « c’était comment ta journée ? »')],
     avoid:L('المفاجآت الكبيرة والاستعجال: «يلا، فيسع، فيسع!»','Les grosses surprises et la précipitation : « allez, vite, vite ! »')},
  C:{talk:[L('فسّرلو علاش: «ناكلو الخضرة على خاطر...»','Expliquez-lui pourquoi : « on mange des légumes parce que... »'),L('قسّم الطلب خطوات: «أولا الدوش، من بعد البيجاما، من بعد الحكاية»','Découpez en étapes : « d’abord la douche, puis le pyjama, puis l’histoire »'),L('جاوب على أسئلتو بالصبر، حتى كي يسأل برشا','Répondez patiemment à ses questions, même nombreuses')],
     avoid:L('تقلّو «غالط» قدام الناس، ولا تبدّل القاعدة كل نهار.','Lui dire « tu as tort » devant les autres, ou changer la règle chaque jour.')}
 },
 spouse:{
  D:{talk:[L('قول اللي تحب بالوضوح وفي جملتين','Dites ce que vous voulez clairement, en deux phrases'),L('اقترح حل، موش شكوى: «شنوة رأيك نعملو كذا؟»','Proposez une solution, pas une plainte : « et si on faisait comme ça ? »'),L('خلّيه يقرر في جهة: «إنت تختار المطعم، وأنا نختار الفيلم»','Laissez-le décider sur un point : « tu choisis le resto, moi le film »')],
     avoid:L('تدور على الموضوع برشا، ولا تعاود نفس الملاحظة كل يوم.','Tourner autour du pot, ou répéter le même reproche chaque jour.')},
  I:{talk:[L('ابدا بحاجة باهية قبل الطلب','Commencez par quelque chose de positif avant la demande'),L('اعملو برامج مع بعضكم: خرجة، زيارة، سهرية','Prévoyez des moments à deux : sortie, visite, soirée'),L('قلّو قداش هو مهم في حياتك، قدام الناس زادة','Dites-lui combien il compte, devant les autres aussi')],
     avoid:L('البرودة والسكات الطويل، والتعليق على أفكارو قدام الناس.','La froideur, le long silence, et critiquer ses idées devant les autres.')},
  S:{talk:[L('اختار وقت هادي باش تحكيو، موش كي يروّح تعبان','Choisissez un moment calme pour parler, pas quand il rentre épuisé'),L('طمّنو على العلاقة قبل الموضوع: «إحنا مع بعضنا»','Rassurez sur le couple avant le sujet : « on est ensemble »'),L('اسألو رأيو واستنى، السكات موش معناه موافق','Demandez son avis et attendez : silence ne veut pas dire accord')],
     avoid:L('القرارات الكبيرة في آخر لحظة، والصياح.','Les grandes décisions de dernière minute et les cris.')},
  C:{talk:[L('كون دقيق: «نهار الثلاث» موش «ديما»','Soyez précis : « mardi », pas « toujours »'),L('حضّر الأرقام قبل ما تحكيو على مصروف ولا شرية','Préparez les chiffres avant de parler budget ou achat'),L('اعطيه وقت يفكر: «نحكيو عليها غدوة؟»','Laissez-lui le temps : « on en reparle demain ? »')],
     avoid:L('التعميم («عمرك ما...») والقرار العاطفي من غير تفسير.','Les généralités (« tu ne... jamais ») et les décisions sur un coup de tête.')}
 },
 friend:{
  D:{talk:[L('قلّو الحاجة ديراكت، يحب الصراحة','Dites-le-lui franchement, il aime la franchise'),L('اقترح برنامج واضح: «السبت 4، القهوة الفلانية»','Proposez un plan clair : « samedi 16 h, tel café »'),L('احترم وقتو ووفي بالموعد','Respectez son temps et soyez à l’heure')],
     avoid:L('تلفّ وتدور، ولا تعاود تبدّل البرنامج.','Tourner en rond ou changer le plan sans cesse.')},
  I:{talk:[L('ابعثلو ميساج دافي، وفيديو يضحّك','Envoyez-lui un message chaleureux, une vidéo drôle'),L('عرضو على الخرجات واللمات','Invitez-le aux sorties et aux réunions'),L('اسمع حكاياتو وتفاعل معاه','Écoutez ses histoires et réagissez')],
     avoid:L('تنساه في الخرجات، ولا تجاوبو بكلمة وحدة.','L’oublier dans les sorties ou répondre en un mot.')},
  S:{talk:[L('سأل عليه حتى كي ما يحتاج شي','Prenez de ses nouvelles même sans raison'),L('اعطيه وقت باش يقول «إيه» ولا «لا»','Laissez-lui le temps de dire oui ou non'),L('كون وفي: الصاحب هذا يتذكر كل حاجة','Soyez fidèle : cet ami se souvient de tout')],
     avoid:L('تحرجو قدام الجماعة ولا تضغط عليه باش يقرر طول.','Le mettre mal à l’aise devant le groupe ou le presser de décider.')},
  C:{talk:[L('كي تنصحو، جيبلو معلومات موش آراء','Pour le conseiller, apportez des infos plutôt que des avis'),L('ثبّت الموعد والتفاصيل بالكتابة','Confirmez le rendez-vous et les détails par écrit'),L('احترم كي يحب يبقى وحدو شوية','Respectez son besoin d’être seul parfois')],
     avoid:L('التأخير من غير ما تعلمو، والمبالغة في الحكاية.','Être en retard sans prévenir, et exagérer les histoires.')}
 }
};

/* Ready phrases by relation and type (6 each) */
var PH = {
 child:{
  D:[L('إنت تختار: الحساب ولا العربي الأول؟','Tu choisis : maths ou français d’abord ?'),L('نشوفو تكمّل قبل ما تكمّل الأغنية','Voyons si tu finis avant la fin de la chanson'),L('إنت الكبير اليوم، نعوّل عليك','C’est toi le grand aujourd’hui, je compte sur toi'),L('عندك 5 دقايق، من بعد نمشيو','Tu as 5 minutes, ensuite on y va'),L('إنت مسؤول على الطاولة الليلة','Ce soir, tu es responsable de la table'),L('برافو، عملتها وحدك!','Bravo, tu l’as fait tout seul !')],
  I:[L('تعال نعملوها لعبة!','Viens, on en fait un jeu !'),L('شكون يوصل الأول للدوش؟','Qui arrive le premier à la douche ?'),L('احكيلي، شنوة أحسن حاجة صارتلك اليوم؟','Raconte-moi le meilleur moment de ta journée'),L('كي تكمّل، نوريو بابا اللي عملتو','Quand tu as fini, on montre à papa'),L('نحبك برشا، وكي تعاونّي نفرح برشا','Je t’aime fort, et quand tu m’aides ça me rend très heureux'),L('ياخي إنت نجم الدار!','Mais tu es la star de la maison !')],
  S:[L('ما تخافش، أنا حذاك','N’aie pas peur, je suis à côté de toi'),L('كيما كل ليلة: دوش، حكاية، ونرقدو','Comme chaque soir : douche, histoire, dodo'),L('غدوة باش نمشيو لدار جدّك، نحكيلك من توا','Demain on va chez papi, je te le dis dès maintenant'),L('خوذ وقتك، ما فماش استعجال','Prends ton temps, rien ne presse'),L('شنوة يقلقك؟ نسمعك','Qu’est-ce qui t’embête ? Je t’écoute'),L('إنت في قلبي ديما','Tu es toujours dans mon cœur')],
  C:[L('نفسّرلك علاش: ...','Je t’explique pourquoi : ...'),L('أولا الدوش، ثانيا البيجاما، ثالثا الحكاية','D’abord la douche, ensuite le pyjama, puis l’histoire'),L('سؤالك باهي، الجواب هو...','Bonne question, la réponse c’est...'),L('القاعدة هي: الشاشة ساعة في النهار','La règle : une heure d’écran par jour'),L('نحسبو مع بعضنا قداش بقالك','On compte ensemble combien il te reste'),L('خدمتك مرتّبة برشا، يعطيك الصحة','Ton travail est très soigné, bravo')]
 },
 spouse:{
  D:[L('باختصار: نحب نتفقو على حاجة وحدة','En bref : je voudrais qu’on se mette d’accord sur une chose'),L('شنوة نقررو للسبت؟ إنت تختار','On décide quoi pour samedi ? Tu choisis'),L('نقسمو: إنت الصغار وأنا الماكلة الليلة','On partage : toi les enfants, moi le dîner ce soir'),L('عندي اقتراح يربحنا وقت الصباح','J’ai une idée pour gagner du temps le matin'),L('قلّي بالصراحة، شنوة يقلقك؟','Dis-moi franchement ce qui te gêne'),L('ثقتي فيك، القرار هذا عندك','Je te fais confiance, cette décision est à toi')],
  I:[L('تفكرتك اليوم وابتسمت','J’ai pensé à toi aujourd’hui et j’ai souri'),L('يلا نخرجو الليلة، أنا وإنت برك','Sortons ce soir, juste toi et moi'),L('فكرتك عجبتني برشا','J’adore ton idée'),L('الناس الكل يحبوك، وأنا أكثر','Tout le monde t’aime, et moi encore plus'),L('احكيلي نهارك، نحب نسمعك','Raconte-moi ta journée, j’ai envie de t’écouter'),L('نعملوها مع بعضنا؟','On le fait ensemble ?')],
  S:[L('ما فماش استعجال، نحكيو كي تحب','Rien ne presse, on en parle quand tu veux'),L('إحنا مع بعضنا في هذي','On est ensemble là-dessus'),L('شكرا على كل شي تعملو في الدار','Merci pour tout ce que tu fais à la maison'),L('شنوة رأيك إنت؟ نحب نعرف','Et toi, qu’en penses-tu ? Ça compte pour moi'),L('نعلمك من توا باش ما تتفاجأش','Je te préviens dès maintenant pour ne pas te surprendre'),L('ارتاح، اليوم نتكفل أنا','Repose-toi, aujourd’hui je m’en occupe')],
  C:[L('حسبت المصروف متاع الشهر، تحب نراجعوه؟','J’ai fait le budget du mois, on le revoit ?'),L('نهار الثلاث صار كذا، نحب نفهمو','Mardi il s’est passé ceci, j’aimerais comprendre'),L('خوذ وقتك ونحكيو غدوة','Prends ton temps, on en reparle demain'),L('هاو الخيارين بالسوم متاع كل واحد','Voici les deux options, avec le prix de chacune'),L('عندك الحق في النقطة هذي','Tu as raison sur ce point'),L('نكتبو البرنامج متاع الجمعة مع بعضنا؟','On écrit ensemble le programme de la semaine ?')]
 },
 friend:{
  D:[L('بالصراحة ومن غير لفّ: ...','Franchement, sans détour : ...'),L('السبت 4، القهوة الفلانية، تجي؟','Samedi 16 h, tel café, tu viens ?'),L('إنت تقرر وين نمشيو','Tu choisis où on va'),L('نحتاج رأيك الصريح','J’ai besoin de ton avis franc'),L('قلّي «إيه» ولا «لا»، عادي','Dis-moi oui ou non, aucun souci'),L('برافو عليك، عملتها!','Bravo, tu l’as fait !')],
  I:[L('توحشتك! وقتاش نتلاقاو؟','Tu m’as manqué ! On se voit quand ?'),L('عاملين لمة السبت، ما تنجمش ما تجيش','On se retrouve samedi, impossible sans toi'),L('احكيلي آخر الأخبار!','Raconte-moi les dernières nouvelles !'),L('شفت هالفيديو وتفكرتك','J’ai vu cette vidéo et j’ai pensé à toi'),L('إنت اللي تحيي الجو','C’est toi qui mets l’ambiance'),L('يلا نجرّبو حاجة جديدة مع بعضنا','Allez, on essaie un truc nouveau ensemble')],
  S:[L('شنوة أحوالك؟ تفكرتك','Comment tu vas ? Je pensais à toi'),L('وقت ما تحب، أنا موجود','Quand tu veux, je suis là'),L('ما فماش ضغط، خوذ وقتك','Pas de pression, prends ton temps'),L('شكرا على وقفتك معايا','Merci d’avoir été là pour moi'),L('نتلاقاو في بلاصتنا كيما ديما؟','On se retrouve à notre endroit habituel ?'),L('كان تحب تحكي، نسمعك','Si tu veux parler, je t’écoute')],
  C:[L('لقيت معلومة تنجم تعاونك: ...','J’ai trouvé une info qui peut t’aider : ...'),L('نثبّتو: السبت 4 بالضبط؟','On confirme : samedi 16 h pile ?'),L('سؤالك في بلاصتو، نشوفو مع بعضنا','Bonne question, regardons ensemble'),L('ما تقلقش، خوذ وقتك باش تقرر','Pas de souci, prends le temps de décider'),L('نبعثلك العنوان والتفاصيل','Je t’envoie l’adresse et les détails'),L('عندك الحق، ما فكرتش فيها','Tu as raison, je n’y avais pas pensé')]
 }
};

/* First sentence by relation and the other's type (replaces the work-flavoured FLEX opener outside pro) */
var OPEN = {
 child:{D:L('عندي مهمة صعيبة، وحتى حد ما يقدّها كان إنت. تحب؟','J’ai une mission difficile, et toi seul peux la réussir. Tu veux ?'),I:L('تعال نعملو لعبة، أما فيها حاجة نحتاجك فيها!','Viens, on fait un jeu, et j’ai besoin de toi dedans !'),S:L('تعال حذايا، نحب نحكيلك على حاجة على راحتنا.','Viens près de moi, j’ai quelque chose à te dire tranquillement.'),C:L('نحب نفسّرلك علاش نطلب منك هذا، وإنت تسألني اللي تحب.','Je veux t’expliquer pourquoi je te demande ça, et tu poses toutes tes questions.')},
 spouse:{D:L('نحب نتفقو على حاجة وحدة الليلة، في خمسة دقايق.','J’aimerais qu’on se mette d’accord sur une seule chose ce soir, en cinq minutes.'),I:L('توحشت نحكيو أنا وإنت. نشربو قهوة الليلة؟','Nos discussions me manquent. Un café ce soir, toi et moi ?'),S:L('ما فماش استعجال، أما نحب نسمع رأيك في حاجة.','Rien ne presse, mais j’aimerais ton avis sur quelque chose.'),C:L('حضّرت الأرقام، تحب نراجعوهم مع بعضنا غدوة؟','J’ai préparé les chiffres, on les regarde ensemble demain ?')},
 friend:{D:L('نحتاج رأيك الصريح، في دقيقتين.','J’ai besoin de ton avis franc, deux minutes.'),I:L('توحشتك! عندي خبر لازم تسمعو.','Tu m’as manqué ! J’ai une nouvelle à te raconter.'),S:L('شنوة أحوالك؟ تفكرتك اليوم.','Comment tu vas ? J’ai pensé à toi aujourd’hui.'),C:L('لقيت معلومة تهمك، نبعثهالك؟','J’ai trouvé une info qui t’intéresse, je te l’envoie ?')}
};

/* Meta-program phrases by relation (2 per pole) */
var MPP = {
 child:{
  dir:{a:[L('كي تكمّل، نمشيو للجنينة','Quand tu as fini, on va au parc'),L('تخيّل قداش باش تفرح كي تنجح!','Imagine comme tu seras content quand tu réussiras !')],b:[L('باش ما تتعطّلش غدوة الصباح','Pour ne pas être en retard demain matin'),L('باش ما يوجعكش كرشك الليل','Pour ne pas avoir mal au ventre cette nuit')]},
  scope:{a:[L('اليوم هدفنا: بيت مرتّبة','Aujourd’hui, objectif : une chambre rangée'),L('بالعموم، خدمت باهي','Dans l’ensemble, tu as bien travaillé')],b:[L('أولا الكتب، ثانيا اللعب، ثالثا الحوايج','D’abord les livres, puis les jouets, puis les vêtements'),L('التمرين الثالث، السطر الثاني: شوف معايا','Exercice 3, ligne 2 : regarde avec moi')]},
  ref:{a:[L('إنت شنوة تحس؟','Toi, tu en penses quoi ?'),L('إنت تعرف كيفاش تعملها','Tu sais comment faire')],b:[L('المعلمة قالت إنك ولّيت تقرا خير','La maîtresse dit que tu lis de mieux en mieux'),L('شوف، بابا فرح برشا بيك','Regarde, papa est très fier de toi')]},
  proc:{a:[L('تحب تعملها بطريقتك؟','Tu veux le faire à ta façon ?'),L('عندك زوز طرق، اختار','Il y a deux façons, choisis')],b:[L('نعملوها خطوة بخطوة كيما البارح','On le fait étape par étape comme hier'),L('هاو الترتيب: ...','Voici l’ordre : ...')]},
  same:{a:[L('كيما ديما','Comme d’habitude'),L('نفس اللعبة اللي تحبها','Le même jeu que tu aimes')],b:[L('اليوم نجربو حاجة جديدة!','Aujourd’hui on essaie un truc nouveau !'),L('عندي مفاجأة صغيرة','J’ai une petite surprise')]},
  act:{a:[L('يلا نبداو توا!','Allez, on commence maintenant !'),L('إنت اللي تبدا','C’est toi qui commences')],b:[L('خوذ دقيقة وفكّر قبل','Prends une minute pour réfléchir'),L('نتفرجو قبل كيفاش يعملوها','On regarde d’abord comment on fait')]}
 },
 spouse:{
  dir:{a:[L('تخيّل الصيف الجاي كي نسافرو','Imagine l’été prochain quand on voyagera'),L('هكا نربحو وقت مع بعضنا','Comme ça on gagne du temps ensemble')],b:[L('هكا ما نتقلقوش آخر الشهر','Comme ça on ne stresse pas en fin de mois'),L('باش ما نعاودوش نفس المشكل','Pour ne pas refaire la même dispute')]},
  scope:{a:[L('الفكرة: نرتاحو أكثر في الويكاند','L’idée : se reposer plus le week-end'),L('بالعموم، نحب نعيشو خير','En gros, je veux qu’on vive mieux')],b:[L('السبت الصباح السوق، العشية دار أمك','Samedi matin le marché, l’après-midi chez ta mère'),L('هاو الحساب بالضبط','Voici le calcul exact')]},
  ref:{a:[L('إنت شنوة تحس إنو صحيح؟','Toi, qu’est-ce qui te semble juste ?'),L('نثق في اختيارك','Je fais confiance à ton choix')],b:[L('صحابنا جربوها وفرحو','Nos amis l’ont essayé et sont contents'),L('قريت تعاليق باهية عليها','J’ai lu de bons avis dessus')]},
  proc:{a:[L('عندنا برشا خيارات للعطلة','On a plein d’options pour les vacances'),L('اختار إنت كيفاش نقسمو الخدمة','Choisis comment on se partage les tâches')],b:[L('نعملو برنامج للجمعة ونتبعوه','On fait un planning de la semaine et on s’y tient'),L('كل نهار شكون يعمل شنوة','Chaque jour, qui fait quoi')]},
  same:{a:[L('كيما عملنا العام اللي فات','Comme on a fait l’an dernier'),L('نرجعو لعادتنا الباهية','On retrouve nos bonnes habitudes')],b:[L('نبدلو شوية الجو هالمرة','Changeons un peu d’air cette fois'),L('حاجة عمرنا ما عملناها','Un truc qu’on n’a jamais fait')]},
  act:{a:[L('يلا نقرروها الليلة','Allez, on décide ce soir'),L('نبداو من غدوة','On commence dès demain')],b:[L('نفكرو فيها يومين','Réfléchissons-y deux jours'),L('نشوفو كل شي قبل ما نقررو','On regarde tout avant de décider')]}
 },
 friend:{
  dir:{a:[L('باش نتمتعو بالنهار','Pour profiter de la journée'),L('تخيّل الصور اللي باش نصوروها!','Imagine les photos qu’on va prendre !')],b:[L('باش ما تبقاش وحدك الويكاند','Pour que tu ne restes pas seul ce week-end'),L('بلاش زحمة، نمشيو بكري','Sans la foule, on part tôt')]},
  scope:{a:[L('الفكرة: نهار في البحر','L’idée : une journée à la mer'),L('بالعموم كانت باهية','Globalement c’était super')],b:[L('نتلاقاو 9 قدام الدار، والكرهبة متاعي','On se retrouve à 9 h devant chez moi, avec ma voiture'),L('هاو التفاصيل: ...','Voici les détails : ...')]},
  ref:{a:[L('إنت تعرف شنوة يناسبك','Tu sais ce qui te convient'),L('شنوة يقلّك إحساسك؟','Que te dit ton intuition ?')],b:[L('صحابنا الكل قالو باهية','Tous nos amis ont dit que c’était bien'),L('قريت عليها تعاليق باهية','J’ai lu de bons avis')]},
  proc:{a:[L('عندنا 3 بلايص، اختار','On a trois endroits, choisis'),L('كيفاش تحب نعملوها؟','Comment veux-tu qu’on fasse ?')],b:[L('البرنامج: قهوة، ماكلة، ونروّحو 6','Le programme : café, repas, retour à 18 h'),L('نتبعو نفس الطريق متاع المرة اللي فاتت','On suit le même chemin que la dernière fois')]},
  same:{a:[L('في بلاصتنا كيما ديما','À notre endroit habituel'),L('نفس الجماعة متاع ديما','La même bande que d’habitude')],b:[L('بلاصة جديدة، تحل الشهية','Un nouvel endroit, ça donne envie'),L('نجرّبو حاجة عمرنا ما عملناها','On tente un truc jamais fait')]},
  act:{a:[L('يلا توا!','Allez, maintenant !'),L('أنا نحجز، إنت جيب روحك','Je réserve, toi tu viens')],b:[L('فكّر وقلّي غدوة','Réfléchis et dis-moi demain'),L('نشوفو الطقس قبل','On regarde la météo d’abord')]}
 }
};

/* Daily-life family situations, tagged by relation */
function SCR(){var o=SC.apply(null,arguments);o.rel=arguments[9];return o;}
var SCEN_FAM2 = [
 SCR('family',L('الصباح قبل القراية','Le matin avant l’école'),L('الوقت ضيق، والصغير ما لبسش وما فطرش.','Le temps presse, l’enfant n’est ni habillé ni prêt.'),
  [L('اعطيه سباق مع الساعة وخيار صغير.','Une course contre la montre et un petit choix.'),L('تلبس قبل ما يوفى الأذان؟ والقميص الأزرق ولا الأبيض؟','Tu t’habilles avant la fin de la chanson ? Le t-shirt bleu ou le blanc ?')],
  [L('ردّها لعبة وموسيقى.','Faites-en un jeu en musique.'),L('شكون يلبس صبابطو الأول؟ يلا!','Qui met ses chaussures en premier ? Go !')],
  [L('حضّرو من الليلة، ونفس الترتيب كل صباح.','Préparez la veille, même ordre chaque matin.'),L('كيما ديما: نلبسو، نفطرو، ونمشيو.','Comme d’habitude : on s’habille, on déjeune, on part.')],
  [L('ورقة صغيرة فيها الخطوات بالصور.','Une petite feuille avec les étapes en images.'),L('شوف الورقة: وصلنا للخطوة الثالثة.','Regarde la feuille : on est à l’étape 3.')],
  L('الصياح من الصباح والتهديد بالعقاب.','Crier dès le matin et menacer de punir.'),
  L('اللي يجري للهدف: «باش نوصلو بكري ونلعبو شوية». اللي يتفادى المشاكل: «باش ما نتعطلوش».','Vise le but : « pour arriver tôt et jouer un peu ». Évite les problèmes : « pour ne pas être en retard ».'),'child'),
 SCR('family',L('وقت الشاشة','Le temps d’écran'),L('الصغير ما يحبش يسكّر التابلات ولا التليفون.','L’enfant refuse de lâcher la tablette ou le téléphone.'),
  [L('اعطيه هو يحدد الوقت في حدود.','Laissez-le fixer l’heure, dans une limite.'),L('عندك نص ساعة: تحبها توا ولا بعد العشاء؟','Tu as une demi-heure : maintenant ou après le dîner ?')],
  [L('اقترح حاجة أخرى فيها متعة ومعاك.','Proposez une autre activité amusante avec vous.'),L('نسكّرو ونلعبو مع بعضنا الكارطة؟','On éteint et on fait une partie de cartes ?')],
  [L('علمو قبل بـ 5 دقايق، ما تقطعش فجأة.','Prévenez 5 minutes avant, ne coupez pas d’un coup.'),L('بقاتلك 5 دقايق، كمّل الفيديو وسكّر.','Il te reste 5 minutes, finis ta vidéo et éteins.')],
  [L('قاعدة واضحة ومكتوبة، ومؤقت.','Une règle claire, écrite, avec un minuteur.'),L('القاعدة: ساعة في النهار. المؤقت باش يرنّ.','La règle : une heure par jour. Le minuteur va sonner.')],
  L('تاخذلو التليفون من يدو قدام خوتو.','Lui arracher le téléphone devant ses frères et sœurs.'),
  L('اللي يحب المعروف: نفس الوقت كل نهار. اللي يحب الجديد: بدّل النشاط اللي بعد الشاشة.','Aime le connu : même horaire chaque jour. Aime la nouveauté : variez l’activité d’après.'),'child'),
 SCR('family',L('وقت الرقاد','L’heure du coucher'),L('الصغير يقول «مازلت ما نعستش» ويطوّل.','L’enfant dit « je n’ai pas sommeil » et fait traîner.'),
  [L('خلّيه يختار حاجة صغيرة في الروتين.','Laissez-le choisir un détail du rituel.'),L('إنت تختار الحكاية الليلة.','Ce soir c’est toi qui choisis l’histoire.')],
  [L('حكاية فيها هو البطل.','Une histoire dont il est le héros.'),L('الليلة نحكيلك على بطل اسمو... إنت!','Ce soir je te raconte l’histoire d’un héros qui s’appelle... toi !')],
  [L('نفس الروتين بالضبط، وصوت هادي.','Exactement le même rituel, voix douce.'),L('دوش، بيجاما، حكاية، بوسة، ونرقدو.','Douche, pyjama, histoire, bisou, dodo.')],
  [L('فسّرلو علاش الرقاد مهم.','Expliquez pourquoi le sommeil compte.'),L('الدماغ يكبر كي نرقدو، باش غدوة تكون فايق.','Le cerveau grandit quand on dort, pour être en forme demain.')],
  L('التليفون في الفراش، والتهديد.','Le téléphone au lit, et les menaces.'),
  L('اللي يتفادى المشاكل: «باش ما تكونش تعبان غدوة». اللي يجري للهدف: «باش تكون أقوى في الماتش».','Évite les problèmes : « pour ne pas être fatigué demain ». Vise le but : « pour être au top au match ».'),'child'),
 SCR('family',L('خوتو يتعاركو','Les frères et sœurs se disputent'),L('زوز صغار يتعاركو على لعبة ولا على التلفزة.','Deux enfants se disputent un jouet ou la télé.'),
  [L('اعطيه دور الحَكَم ولا المسؤول على الحل.','Donnez-lui le rôle d’arbitre ou de chargé de solution.'),L('إنت الكبير، اقترح حل يرضي الزوز.','Tu es le grand, propose une solution juste pour les deux.')],
  [L('خلّيه يحكي إحساسو، وبعد ردّها لعبة جماعية.','Laissez-le dire ce qu’il ressent, puis proposez un jeu à deux.'),L('نلعبو الزوز مع بعضكم، وأنا نحكم!','Vous jouez ensemble, et c’est moi l’arbitre !')],
  [L('طمّنو، يحس بالظلم بالسكات.','Rassurez-le, il ressent l’injustice en silence.'),L('نعرف إنك زعفان، تعال احكيلي.','Je sais que tu es fâché, viens me raconter.')],
  [L('قاعدة عادلة وواضحة للزوز.','Une règle juste et claire pour les deux.'),L('كل واحد 20 دقيقة، والمؤقت يحكم.','Chacun 20 minutes, le minuteur décide.')],
  L('«إنت الكبير، اسكت» ولا المقارنة.','« Tu es le grand, tais-toi » ou les comparaisons.'),
  L('اللي يحب الخيارات: «شنوة الحلول؟». اللي يحب طريقة واضحة: «القاعدة هي...».','Aime les options : « quelles solutions ? ». Aime une méthode claire : « la règle est... ».'),'child'),
 SCR('family',L('الماكلة على الطاولة','Le repas à table'),L('الصغير ما يحبش ياكل اللي في الصحن.','L’enfant refuse de manger ce qu’il y a dans l’assiette.'),
  [L('اعطيه خيار بين زوز خضرة.','Un choix entre deux légumes.'),L('تحب الجلبانة ولا السلطة؟ إنت تقرر.','Petits pois ou salade ? C’est toi qui décides.')],
  [L('خلّيه يعاون في الطياب.','Faites-le participer à la cuisine.'),L('تعاونّي نحضّرو السلطة؟ باش نقولو للكل إنت اللي عملتها!','Tu m’aides pour la salade ? On dira à tout le monde que c’est toi !')],
  [L('ما تجبرهوش، قدّملو كمية صغيرة وكرّر.','Ne forcez pas : petite quantité, et recommencez.'),L('ذوق كان مغرفة وحدة، عادي كان ما عجبتكش.','Goûte juste une cuillère, ce n’est pas grave si tu n’aimes pas.')],
  [L('فسّرلو شنوة يعطي كل ماكلة.','Expliquez ce que chaque aliment apporte.'),L('الجزر يقوّي العينين، والحليب يقوّي العظام.','Les carottes aident les yeux, le lait renforce les os.')],
  L('«ما تقومش حتى تكمّل الصحن».','« Tu ne te lèves pas tant que l’assiette n’est pas vide. »'),
  L('اللي يحب المعروف: حط حاجة يعرفها حذا الجديدة.','Aime le connu : mettez un aliment connu à côté du nouveau.'),'child'),
 SCR('family',L('خدمة الدار بين الزوز','Partager les tâches à la maison'),L('واحد يحس إنو يعمل كل شي وحدو.','L’un des deux a l’impression de tout faire seul.'),
  [L('اقترح تقسيم واضح، وكل واحد يقرر في جهتو.','Proposez un partage clair, chacun décide dans son domaine.'),L('إنت الصغار والقراية، وأنا الماكلة والقضية. يمشي؟','Toi les enfants et l’école, moi les repas et les courses. Ça marche ?')],
  [L('ردّها مشروع مشترك ومتعة.','Faites-en un projet commun et agréable.'),L('نعملو مع بعضنا السبت ساعة، ومن بعد نخرجو!','On fait une heure ensemble samedi, et après on sort !')],
  [L('اشكرو على اللي يعمل قبل ما تطلب.','Remerciez ce qu’il fait déjà avant de demander.'),L('نعرف إنك تتعب برشا. ننجم نعاونك في الماعون؟','Je sais que tu te fatigues beaucoup. Je peux t’aider pour la vaisselle ?')],
  [L('قائمة مكتوبة شكون يعمل شنوة.','Une liste écrite de qui fait quoi.'),L('نكتبو القائمة ونعلّقوها على الفريجيدار؟','On écrit la liste et on l’affiche sur le frigo ?')],
  L('«إنت ما تعمل شي» و«ديما أنا».','« Tu ne fais rien » et « c’est toujours moi ».'),
  L('اللي يحب طريقة واضحة: جدول. اللي يحب الخيارات: كل واحد يختار مهامو.','Aime une méthode claire : un tableau. Aime les options : chacun choisit ses tâches.'),'spouse'),
 SCR('family',L('مصروف ولا شرية كبيرة','Budget ou gros achat'),L('واحد يحب يشري حاجة غالية، والآخر موش مقتنع.','L’un veut un achat coûteux, l’autre n’est pas convaincu.'),
  [L('الخلاصة: قداش، وشنوة نربحو.','L’essentiel : combien, et ce qu’on y gagne.'),L('تكلف كذا، وتربحنا ساعة كل يوم. نقررو السبت؟','Ça coûte tant, et ça nous fait gagner une heure par jour. On décide samedi ?')],
  [L('احكي على المتعة والذكريات.','Parlez du plaisir et des souvenirs.'),L('تخيّل الصغار فرحانين بيها!','Imagine les enfants tout contents !')],
  [L('طمّنو على الأمان ومافماش مخاطرة.','Rassurez sur la sécurité, sans risque.'),L('حسبتها، وما باش تأثر على المصروف متاع الشهر.','J’ai fait le calcul, ça ne touche pas le budget du mois.')],
  [L('قارن الخيارات بالأرقام.','Comparez les options chiffres à l’appui.'),L('هاو 3 خيارات بالسوم والضمان، اختار معايا.','Voici trois options avec prix et garantie, choisissons ensemble.')],
  L('تشري من غير ما تحكي، ولا تقول «فلوسي أنا».','Acheter sans en parler, ou dire « c’est mon argent ».'),
  L('اللي يتفادى المشاكل: «باش ما نتقلقوش آخر الشهر». اللي يجري للهدف: «باش نرتاحو».','Évite les problèmes : « pour ne pas stresser en fin de mois ». Vise le but : « pour être plus à l’aise ».'),'spouse'),
 SCR('family',L('يروّح تعبان ومتقلق','Il rentre fatigué et tendu'),L('شريكك روّح من الخدمة، ساكت ولا عصبي.','Votre conjoint rentre du travail, silencieux ou irritable.'),
  [L('ما تسألوش برشا، اعطيه 15 دقيقة وحدو.','Ne le questionnez pas, laissez-lui 15 minutes.'),L('خوذ راحتك، العشاء على 8.','Prends ton temps, on dîne à 20 h.')],
  [L('اسمعو، خلّيه يحكي ويفرّغ.','Écoutez, laissez-le vider son sac.'),L('احكيلي، شنوة صار؟','Raconte-moi, il s’est passé quoi ?')],
  [L('جو هادي، قهوة، من غير أسئلة.','Ambiance calme, un café, sans questions.'),L('عملتلك قهوة. وقت ما تحب نحكيو.','Je t’ai fait un café. On parle quand tu veux.')],
  [L('اعطيه وقت يرتّب أفكارو، وبعد اسأل بالدقة.','Laissez-le remettre ses idées en ordre, puis demandez précisément.'),L('تحب نحكيو على اللي صار، ولا نستناو لغدوة؟','Tu veux qu’on en parle, ou on attend demain ?')],
  L('تحط عليه طلبات ومشاكل الدار في اللحظة هذي.','Lui balancer les demandes et soucis de la maison à ce moment-là.'),
  L('اللي يتحرك طول: يحب يلقى حل. اللي يستنى: يحب وقت.','Agit vite : veut une solution. Observe d’abord : veut du temps.'),'spouse'),
 SCR('family',L('نخططو للويكاند ولا العطلة','Organiser le week-end ou les vacances'),L('كل واحد عندو فكرة، والقرار ما يجيش.','Chacun a son idée, la décision ne vient pas.'),
  [L('زوز خيارات ونقررو توا.','Deux options, on décide maintenant.'),L('البحر ولا الجبل؟ نقررو قبل العشاء.','Mer ou montagne ? On décide avant le dîner.')],
  [L('ابدا بالحلم والمتعة.','Commencez par le rêve et le plaisir.'),L('تخيّل الصغار في البحر وإحنا نشربو قهوة!','Imagine les enfants à la mer et nous avec un café !')],
  [L('اختار بلاصة معروفة ومريحة.','Choisissez un endroit connu et confortable.'),L('نرجعو للبلاصة متاع العام اللي فات، عجبتنا.','On retourne à l’endroit de l’an dernier, on avait aimé.')],
  [L('برنامج مكتوب وميزانية.','Un programme écrit et un budget.'),L('هاو البرنامج نهار بنهار، والميزانية.','Voici le programme jour par jour, et le budget.')],
  L('تقرر وحدك وتعلمو في آخر لحظة.','Décider seul et le prévenir au dernier moment.'),
  L('اللي يحب المعروف: نفس البلاصة. اللي يحب الجديد: بلاصة عمركم ما مشيتولها.','Aime le connu : le même endroit. Aime la nouveauté : un lieu jamais visité.'),'spouse'),
 SCR('family',L('نسى حاجة مهمة','Il a oublié quelque chose d’important'),L('نسى موعد، طلبية، ولا مناسبة.','Il a oublié un rendez-vous, une course ou une date importante.'),
  [L('قول اللي يقلقك في جملة، واقترح الحل.','Dites ce qui vous gêne en une phrase et proposez la solution.'),L('قلّقتني. المرة الجاية نحطوها في الكالندرييه متاعنا الزوز.','Ça m’a contrarié. La prochaine fois, on la met dans notre agenda commun.')],
  [L('قول إحساسك من غير دراما.','Dites ce que vous ressentez, sans drame.'),L('كانت مهمة عندي، وحسيت روحي وحدي.','C’était important pour moi, je me suis senti seul.')],
  [L('احكي بهدوء على الإحساس، وطمّن.','Parlez calmement du ressenti et rassurez.'),L('ما نيش زعفان برشا، أما حبيت نقلك إنها مهمة عندي.','Je ne suis pas très fâché, mais je voulais te dire que ça compte pour moi.')],
  [L('الوقائع بالضبط، من غير تعميم.','Les faits précis, sans généraliser.'),L('موعد الطبيب كان اليوم 10. نلقاو طريقة باش ما تتعاودش؟','Le rendez-vous chez le médecin était aujourd’hui à 10 h. On trouve un moyen pour que ça ne se répète pas ?')],
  L('«إنت ديما تنسى» و«ما تهمكش».','« Tu oublies toujours » et « tu t’en fiches ».'),
  L('اللي يحتاج رأي الناس: قلّو كيفاش تحس إنت بالضبط. اللي يثق في إحساسو: اسألو هو شنوة الحل.','A besoin d’avis : dites-lui précisément ce que vous ressentez. Se fie à lui-même : demandez-lui la solution.'),'spouse')
];
/* tag existing family situations by relation */
(function(){ var tags={'الصغير ما يحبش يقرا':'child','المراهق يرفض ويعاند':'child','خلاف مع الشريك':'spouse','تحضّر الصغير لتبديل كبير':'child'};
  SCEN.forEach(function(s){ if(s.ctx==='family' && tags[s.t.ar]) s.rel=tags[s.t.ar]; });
})();
SCEN = SCEN.concat(SCEN_FAM2);
