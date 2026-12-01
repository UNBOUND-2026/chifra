/* شفرة الناس 2 (v5): three doors — couple, child, work (my team / my boss).
   New content for "with my boss"; observation questions per door; the short "me" test definition. */

/* ---------- With my boss: how to talk, by the boss's type ---------- */
TALK.boss = {
 D:{talk:[L('ابدا بالنتيجة ولا الطلب في جملة، والتفاصيل كان يسألك','Commencez par le résultat ou la demande en une phrase, les détails s’il les demande'),L('جيبلو حل جاهز ولا زوز خيارات، موش مشكل برك','Apportez une solution ou deux options, pas seulement un problème'),L('وفّي بالمواعيد اللي تعطيها، هو يحكم بالنتائج','Tenez les délais promis : il juge sur les résultats')],
    avoid:L('تطوّل، تبرّر برشا، ولا تجيه بالشكوى من غير حل.','Faire long, trop vous justifier, ou venir vous plaindre sans solution.')},
 I:{talk:[L('ابدا بكلمة طيبة ولا خبر باهي قبل الموضوع','Ouvrez par un mot sympa ou une bonne nouvelle avant le sujet'),L('اعترف بأفكارو، وربط طلبك بالصورة والنجاح متاع الفريق','Valorisez ses idées et reliez votre demande au succès de l’équipe'),L('بعد الحديث، ابعثلو ميساج قصير فيه شنوة اتفقتو','Après l’échange, envoyez un court message qui résume l’accord')],
    avoid:L('تجيه بالأرقام الباردة برك، ولا تنتقدو قدام الناس.','Arriver seulement avec des chiffres froids, ou le critiquer devant les autres.')},
 S:{talk:[L('علمو بكري بأي تبديل ولا مشكل، ما تفاجئوش','Prévenez-le tôt de tout changement ou souci, sans le surprendre'),L('احكي بهدوء، وورّي كيفاش الحل يحافظ على استقرار الفريق','Parlez calmement et montrez comment la solution garde l’équipe stable'),L('اعطيه وقت يفكّر قبل ما يجاوب','Laissez-lui le temps de réfléchir avant de répondre')],
    avoid:L('تضغط عليه باش يقرر في بلاصتو، ولا تجيه متقلق وعالي الصوت.','Le presser de décider sur-le-champ, ou arriver énervé et bruyant.')},
 C:{talk:[L('حضّر: أرقام، مصادر، ومراحل مكتوبة','Préparez : chiffres, sources et étapes écrites'),L('اعترف بالمخاطر من روحك، وقلّو كيفاش باش تتحكم فيها','Nommez vous-même les risques et comment vous les maîtrisez'),L('ابعثلو الطلب مكتوب قبل الاجتماع','Envoyez la demande par écrit avant la réunion')],
    avoid:L('تعطيه وعود من غير دليل، ولا تقول «ما تقلقش» من غير تفاصيل.','Promettre sans preuve, ou dire « ne vous inquiétez pas » sans détails.')}
};
PH.boss = {
 D:[L('باختصار: عندي طلب واحد، وهاو الحل اللي نقترحو.','En bref : j’ai une demande, et voici la solution que je propose.'),L('عندك زوز خيارات، وأنا ننصح بالأول على خاطر يربحنا وقت.','Deux options ; je recommande la première, elle fait gagner du temps.'),L('النتيجة لتوا: كمّلنا 80%، والباقي يوفى الخميس.','Où on en est : 80 % fait, le reste jeudi.'),L('نحتاج منك قرار واحد اليوم باش نكمّل.','J’ai besoin d’une seule décision de votre part aujourd’hui.')],
 I:[L('عندي فكرة باش الفريق يلمع، نحب رأيك فيها.','J’ai une idée pour faire briller l’équipe, j’aimerais votre avis.'),L('الفكرة متاعك الجمعة اللي فاتت خدمت، وهاو شنوة صار.','Votre idée de la semaine dernière a marché, voici ce qui s’est passé.'),L('تخيّل الكليانات كي يشوفو هذا!','Imaginez la réaction des clients !'),L('نبعثلك ملخص صغير باش ما ننساو حتى حاجة.','Je vous envoie un petit résumé pour ne rien oublier.')],
 S:[L('حبيت نعلمك بكري باش نحضّرو مع بعضنا.','Je voulais vous prévenir tôt pour qu’on se prépare ensemble.'),L('الحل هذا ما يبدّلش برشا في خدمة الفريق.','Cette solution change peu de choses pour l’équipe.'),L('خوذ وقتك، نرجعلك غدوة نشوفو شنوة قررت.','Prenez votre temps, je reviens demain voir ce que vous décidez.'),L('الفريق مرتاح، ونحب نحافظو على هذا.','L’équipe est sereine, je veux préserver ça.')],
 C:[L('حضّرتلك الأرقام والمراحل في ورقة وحدة.','J’ai préparé les chiffres et les étapes sur une page.'),L('هاو المخاطر اللي شفتها، وكيفاش باش نتفاداوها.','Voici les risques identifiés et comment les éviter.'),L('نبعثلك الطلب مكتوب اليوم، ونتحكيو فيه غدوة؟','Je vous envoie la demande par écrit aujourd’hui, on en parle demain ?'),L('المصدر متاع الرقم هذا هو...','La source de ce chiffre est...')]
};
OPEN.boss = {
 D:L('عندي دقيقتين؟ نحب نعطيك النتيجة وطلب واحد.','Vous avez deux minutes ? Un résultat et une demande.'),
 I:L('عندي خبر باهي وفكرة نحب نسمع رأيك فيها.','J’ai une bonne nouvelle et une idée dont j’aimerais vous parler.'),
 S:L('حبيت نحضّرو مع بعضنا لحاجة جاية، وقتاش يناسبك؟','J’aimerais préparer avec vous un point à venir, quand cela vous convient-il ?'),
 C:L('حضّرت ورقة فيها الأرقام والخطوات، نبعثهالك قبل ما نتحكيو؟','J’ai préparé une page avec chiffres et étapes, je vous l’envoie avant d’en parler ?')
};
MPP.boss = {
 dir:{a:[L('هكا نوصلو للهدف متاع الشهر قبل الوقت.','Comme ça on atteint l’objectif du mois en avance.'),L('هذا يزيد في نتائج الفريق.','Cela améliore les résultats de l’équipe.')],b:[L('هكا نتفاداو التأخير اللي صار المرة اللي فاتت.','Comme ça on évite le retard de la dernière fois.'),L('هذا يحمينا من مشكل مع الكليان.','Cela nous protège d’un problème avec le client.')]},
 scope:{a:[L('الفكرة العامة في جملة: ...','L’idée générale en une phrase : ...'),L('الصورة الكبيرة هي ...، والتفاصيل نبعثهملك.','La vue d’ensemble : ..., je vous envoie les détails.')],b:[L('هاو المراحل وحدة وحدة، بالتاريخ والمسؤول.','Voici les étapes une par une, avec dates et responsables.'),L('التفاصيل كاملة في الورقة، صفحة 2.','Tous les détails sont dans le document, page 2.')]},
 ref:{a:[L('إنت تعرف الوضعية خير من حد، شنوة تحس؟','Vous connaissez la situation mieux que personne, qu’en pensez-vous ?'),L('القرار عندك، هاو المعطيات.','La décision est à vous, voici les éléments.')],b:[L('الكليانات قالو...، وفريق آخر جرّبها ونجحت.','Les clients ont dit..., et une autre équipe l’a testé avec succès.'),L('سألت زوز من الفريق ووافقو.','J’ai demandé à deux collègues, ils sont d’accord.')]}
};

/* ---------- With my boss: everyday work situations ---------- */
var SCEN_BOSS = [
 SC('pro',L('تطلب زيادة ولا ترقية','Demander une augmentation ou une promotion'),L('تحس إنك تستاهل أكثر، والموعد مع المسؤول قريب.','Vous estimez mériter plus, et l’entretien approche.'),
  [L('ابدا بالطلب والنتائج اللي جبتها، في دقيقة.','Commencez par la demande et vos résultats, en une minute.'),L('نحب نتحكيو على راتبي: هاو 3 نتائج جبتهم هالعام.','J’aimerais parler de ma rémunération : voici trois résultats de cette année.')],
  [L('حكيلو على المشاريع اللي نجحت والناس اللي فرحو.','Racontez les projets réussis et les gens satisfaits.'),L('تفكّر المشروع اللي عملناه؟ نحب نكبر أكثر معاكم.','Vous vous souvenez du projet ? J’aimerais grandir davantage avec vous.')],
  [L('حضّرو بكري، وأعطيه وقت يفكّر.','Préparez-le tôt et laissez-lui le temps de réfléchir.'),L('حبيت نحكيلك من توا على حاجة، ونرجعو فيها بعد جمعة.','Je voulais vous en parler dès maintenant, on y revient dans une semaine.')],
  [L('جيب أرقام ومقارنة بالسوق، مكتوبين.','Apportez chiffres et comparaison au marché, par écrit.'),L('هاو ورقة فيها نتائجي والأجور في نفس الخطة.','Voici une page avec mes résultats et les salaires du marché.')],
  L('تهدّد بالخروج ولا تقارن روحك بزميل بالاسم.','Menacer de partir ou vous comparer à un collègue nommé.'),
  L('اللي يجري للهدف: احكي على اللي باش تجيبو. اللي يتفادى المشاكل: احكي على الاستقرار وما تخسروش عنصر.','Vise le but : parlez de ce que vous apporterez. Évite les problèmes : parlez de stabilité, de ne pas perdre un élément.')),
 SC('pro',L('تعلمو بمشكل ولا غلطة','Annoncer un problème ou une erreur'),L('صار غلط في خدمة ولا تأخير، ولازم يعرف.','Une erreur ou un retard est arrivé, il doit le savoir.'),
  [L('قول المشكل في جملة والحل في جملة.','Le problème en une phrase, la solution en une phrase.'),L('صار تأخير يومين. الحل: نزيدو واحد في الفريق وتوفى الجمعة.','Deux jours de retard. Solution : un renfort, livraison vendredi.')],
  [L('احكي بإيجابية، وقلّو شنوة تعلمت.','Restez positif et dites ce que vous avez appris.'),L('صار مشكل، أما لقينا طريقة خير باش نخدمو.','Un souci est arrivé, mais on a trouvé une meilleure façon de faire.')],
  [L('علمو بكري، بهدوء، وطمّنو على الفريق.','Prévenez tôt, calmement, et rassurez sur l’équipe.'),L('حبيت نعلمك قبل ما يكبر. الفريق متحكّم فيه.','Je voulais vous prévenir avant que ça grossisse. L’équipe gère.')],
  [L('الوقائع بالضبط: شنوة، وقتاش، علاش، وشنوة باش يتعمل.','Les faits exacts : quoi, quand, pourquoi, et la suite.'),L('هاو شنوة صار بالضبط، السبب، والخطوات باش ما يتعاودش.','Voici exactement ce qui s’est passé, la cause et les étapes pour éviter que ça recommence.')],
  L('تخبّي، تستنى يكتشفو وحدو، ولا ترمي الغلطة على غيرك.','Cacher, attendre qu’il le découvre, ou rejeter la faute.'),
  L('اللي يحب التفاصيل: الوقائع مرتبة. اللي يحب الصورة الكبيرة: الأثر والحل برك.','Aime les détails : faits ordonnés. Vue d’ensemble : l’impact et la solution seulement.')),
 SC('pro',L('تقلّو «لا» على خدمة زايدة','Dire non à une tâche de plus'),L('عندك برشا خدمة، وهو يزيدك حاجة جديدة.','Vous êtes débordé et il ajoute une tâche.'),
  [L('خيّرو بين الأولويات، هو يقرر.','Faites-le arbitrer entre les priorités.'),L('نجم نعملها، أما شنوة نأخّر: هذي ولا هذي؟','Je peux la faire, mais je décale laquelle : celle-ci ou celle-là ?')],
  [L('ورّي حماسك، وبعد احكي على الوقت.','Montrez votre envie, puis parlez du temps.'),L('الفكرة تعجبني! باش نعملها باهية، نحتاج نأخّر حاجة.','L’idée me plaît ! Pour bien la faire, je dois décaler autre chose.')],
  [L('قول بهدوء إنك تحب تعاون، واقترح موعد.','Dites calmement que vous voulez aider et proposez une date.'),L('نحب نعاون، ننجم نبدا فيها الاثنين؟','Je veux aider, je peux commencer lundi ?')],
  [L('ورّيه الشارج متاعك مكتوب.','Montrez votre charge par écrit.'),L('هاو الخدمة اللي عندي هالجمعة بالوقت متاع كل وحدة.','Voici ma charge de la semaine avec le temps de chaque tâche.')],
  L('تقبل وانت تعرف إنك ما تلحقش، ولا ترفض من غير بديل.','Accepter en sachant que vous ne tiendrez pas, ou refuser sans alternative.'),
  L('اللي يقرر وحدو: خلّيه يختار الأولوية. اللي يسمع الناس: قلّو شنوة يقولو الكليانات ولا الفريق.','Décide seul : laissez-le choisir la priorité. Écoute les autres : citez clients ou équipe.')),
 SC('pro',L('تقترح فكرة جديدة','Proposer une idée nouvelle'),L('عندك فكرة تحسّن الخدمة وتحب يقبلها.','Vous avez une idée d’amélioration et voulez la faire accepter.'),
  [L('الربح في جملة، والكلفة، والقرار.','Le gain en une phrase, le coût, la décision.'),L('الفكرة تربحنا 5 ساعات في الجمعة. نجرّبوها شهر؟','L’idée fait gagner cinq heures par semaine. On teste un mois ?')],
  [L('احكيها كقصة: كيفاش باش يولّي الحال.','Racontez-la comme une histoire : à quoi ça ressemblera.'),L('تخيّل الفريق يكمّل بكري والكليانات فرحانين.','Imaginez l’équipe qui finit plus tôt et des clients ravis.')],
  [L('قدّمها كتحسين صغير، خطوة بخطوة.','Présentez-la comme une petite amélioration, pas à pas.'),L('نبداو بتجربة صغيرة، من غير ما نبدّلو كل شي.','On commence par un petit essai, sans tout changer.')],
  [L('جيب الأرقام، المخاطر، وخطة التجربة.','Apportez chiffres, risques et plan de test.'),L('هاو المقارنة قبل وبعد، والمخاطر، وكيفاش نقيسو.','Voici l’avant-après, les risques et comment mesurer.')],
  L('تقدّمها قدام الناس من غير ما تحكيلو قبل.','La présenter en public sans lui en parler avant.'),
  L('اللي يحب المعروف: «تحسين على اللي عندنا». اللي يحب الجديد: «حاجة ما عملهاش حد».','Aime le connu : « une amélioration de l’existant ». Aime le nouveau : « personne ne l’a encore fait ».')),
 SC('pro',L('ياخذ عليك ملاحظة ولا نقد','Recevoir une critique'),L('المسؤول ما عجبتوش خدمة عملتها.','Votre responsable n’a pas aimé un travail.'),
  [L('اسمع، اعترف بسرعة، وقول شنوة باش تبدّل.','Écoutez, reconnaissez vite, dites ce que vous changez.'),L('مفهوم. المرة الجاية نعمل كذا، وتوفى الخميس.','Compris. La prochaine fois je fais ainsi, livré jeudi.')],
  [L('ما تاخذهاش على روحك، واسألو كيفاش يحبها.','Ne le prenez pas pour vous, demandez comment il la veut.'),L('مرسي على الصراحة. كيفاش تتخيلها إنت؟','Merci pour la franchise. Vous la voyez comment ?')],
  [L('قول إنك فهمت، واطلب مثال.','Dites que vous avez compris et demandez un exemple.'),L('فهمت. تنجم تعطيني مثال على اللي تحب؟','Compris. Vous pouvez me donner un exemple ?')],
  [L('اطلب النقاط بالضبط، وابعث خطة التصحيح.','Demandez les points précis, envoyez le plan de correction.'),L('أنهي نقاط بالضبط؟ نبعثلك التصحيح الليلة.','Quels points exactement ? Je vous envoie la correction ce soir.')],
  L('تدافع على روحك طول ولا تسكت وتتقلق في قلبك.','Vous défendre aussitôt ou vous taire en ruminant.'),
  L('اللي يثق في إحساسو: اسألو شنوة يحب هو. اللي يحتاج رأي الناس: قلّو شنوة قالو الكليانات.','Se fie à lui-même : demandez ce qu’il veut. A besoin d’avis : citez les clients.')),
 SC('pro',L('تطلب كونجي ولا مرونة في الوقت','Demander un congé ou des horaires souples'),L('تحتاج نهار، ولا تبدّل في الوقت لظرف شخصي.','Vous avez besoin d’un jour ou d’horaires adaptés.'),
  [L('الطلب والحل للخدمة في جملتين.','La demande et la solution pour le travail en deux phrases.'),L('نحتاج الخميس. فلان يعوّضني والخدمة مكمّلة الأربعاء.','J’ai besoin de jeudi. Untel me remplace, tout est fini mercredi.')],
  [L('احكي بلطف وعلاش يهمّك.','Demandez avec chaleur et dites pourquoi c’est important.'),L('عندي مناسبة عايلية تهمّني برشا، نجم ناخذ الخميس؟','J’ai un événement familial important, je peux prendre jeudi ?')],
  [L('اطلب بكري، وطمّنو إنو كل شي محضّر.','Demandez tôt, rassurez : tout est prêt.'),L('نطلب من توا باش تنظّم، وكل شي باش يكون محضّر.','Je demande dès maintenant pour l’organisation, tout sera prêt.')],
  [L('اكتب: التاريخ، شكون يعوّضك، وشنوة مكمّل.','Écrivez : date, remplaçant, ce qui est terminé.'),L('هاو التاريخ، شكون يعوّضني، والخدمة اللي توفى قبل.','Voici la date, mon remplaçant et ce qui sera fini avant.')],
  L('تطلب في آخر لحظة ولا تقول «لازم» من غير ما تحضّر.','Demander au dernier moment ou dire « il faut » sans préparer.'),
  L('اللي يتفادى المشاكل: ورّيه إنو ما فماش مخاطرة. اللي يجري للهدف: ورّيه إنك ترجع بطاقة أكثر.','Évite les problèmes : montrez qu’il n’y a aucun risque. Vise le but : vous reviendrez plus efficace.')),
 SC('pro',L('ما تتفاهمش معاه على الأولويات','Désaccord sur les priorités'),L('هو يحب حاجة، وإنت تشوف حاجة أخرى أهم.','Il veut une chose, vous pensez qu’une autre compte plus.'),
  [L('قول رأيك مرة وحدة بالواضح، وخلّيه يقرر.','Donnez votre avis une fois, clairement, puis laissez-le trancher.'),L('رأيي نبداو بهذي على خاطر كذا. القرار عندك.','Je commencerais par ceci, pour telle raison. C’est vous qui décidez.')],
  [L('ابدا بالهدف المشترك.','Partez de l’objectif commun.'),L('إحنا الزوز نحبو الفريق ينجح، تعال نشوفو أنهي طريق أسرع.','On veut tous deux la réussite de l’équipe, voyons la voie la plus rapide.')],
  [L('اسأل وفهم قبل ما تقول رأيك.','Questionnez et comprenez avant de donner votre avis.'),L('فهّمني علاش هذي أولوية، باش نخدمها كيما يلزم.','Expliquez-moi pourquoi c’est prioritaire, pour bien le faire.')],
  [L('قارن بالمعايير: الوقت، الكلفة، الأثر.','Comparez sur critères : temps, coût, impact.'),L('هاو جدول صغير: الزوز خيارات بالوقت والأثر.','Voici un petit tableau : les deux options avec temps et impact.')],
  L('تعارضو قدام الفريق ولا تعمل اللي في راسك من غير ما تقلّو.','Le contredire devant l’équipe ou faire à votre idée sans le dire.'),
  L('اللي يحب الخيارات: اعطيه زوز. اللي يحب الطريقة: اقترح خطوات واضحة.','Aime les options : donnez-en deux. Aime les procédures : proposez des étapes claires.'))
];

/* ---------- Doors and relations ---------- */
var REL5 = {
 spouse:{door:'couple', icon:'💞', name:L('شريكي','Mon conjoint'), who:L('شريكك','votre conjoint'), link:true},
 child:{door:'child', icon:'🧸', name:L('صغيري','Mon enfant'), who:L('صغيرك','votre enfant'), link:false},
 team:{door:'work', icon:'🧭', name:L('اللي نقودهم','Mon équipe'), who:L('واحد من فريقك','un membre de votre équipe'), link:true},
 boss:{door:'work', icon:'🏢', name:L('المسؤول متاعي','Mon responsable'), who:L('المسؤول متاعك','votre responsable'), link:true}
};
var TEAM_SCEN_FR = ['Recadrer un collaborateur','Déléguer une mission','Conflit entre deux collaborateurs','Remotiver un collaborateur démotivé','Annoncer un changement à l’équipe','Fixer un objectif avec un collaborateur','Un collaborateur souvent en retard','Reconnaître un bon travail','Une réunion d’équipe qui dérape'];

/* ---------- The short "me" test: one tap per question ---------- */
var ME_DISC = DISC_GEN.filter(function(q,i){ return i!==14; });           /* 15 items, the duplicate holiday item left out */
var ME_KEYS = [ ['dir',MP_BANK.dir[0]], ['dir',MP_BANK.dir[4]], ['scope',MP_BANK.scope[1]], ['scope',MP_BANK.scope[4]], ['ref',MP_BANK.ref[1]], ['ref',MP_BANK.ref[4]] ];
var KEYS5 = ['dir','scope','ref'];

/* ---------- Observation questions (answer about the other person) ---------- */
var OBS_ADULT = [
 {k:'pace',q:L('يحكي ويتحرك:','Il parle et bouge :'),o:[['fast',L('بسرعة، ومباشر','Vite, de façon directe')],['slow',L('بالشوية، وهادي','Lentement, calmement')]]},
 {k:'focus',q:L('يحكي أكثر على:','Il parle surtout de :'),o:[['task',L('الحاجات: الخدمة، النتائج، المشاكل','Les choses : travail, résultats, problèmes')],['people',L('الناس: المشاعر، العلاقات، الأخبار','Les gens : émotions, relations, nouvelles')]]},
 {k:'pace2',q:L('كي يلزمو يقرر:','Quand il doit décider :'),o:[['fast',L('يقرر بسرعة','Il décide vite')],['slow',L('ياخذ وقتو ويشاور','Il prend son temps et consulte')]]},
 {k:'focus2',q:L('وجهو وصوتو:','Son visage et sa voix :'),o:[['task',L('جدّي ومتحكّم في روحو','Sérieux, maîtrisé')],['people',L('معبّر ودافي','Expressif et chaleureux')]]},
 {k:'pace3',q:L('في جماعة:','En groupe :'),o:[['fast',L('ياخذ الكلمة ويبادر','Il prend la parole et lance')],['slow',L('يستنى دورو ويسمع','Il attend son tour et écoute')]]},
 {k:'focus3',q:L('كي تتلاقاو، يبدا بـ:','Quand vous vous voyez, il commence par :'),o:[['task',L('الموضوع طول','Le sujet directement')],['people',L('السلام والأحوال','Les salutations et les nouvelles')]]},
 {k:'dir',q:L('كي يحكي على حاجة يحبها، يقول أكثر:','Quand il parle de ce qu’il veut, il dit plutôt :'),o:[['a',L('«نحب نوصل لـ...»','« Je veux atteindre... »')],['b',L('«ما نحبش نبقى في...»','« Je ne veux plus... »')]]},
 {k:'scope',q:L('كي يحكي على نهارو:','Quand il raconte sa journée :'),o:[['a',L('في جملتين، بالعموم','En deux phrases, en gros')],['b',L('بالترتيب وبالتفاصيل','Dans l’ordre et en détail')]]},
 {k:'ref',q:L('كي يقرر:','Quand il décide :'),o:[['a',L('بروحو: «أنا نعرف»','Seul : « je sais »')],['b',L('يسأل: «الناس شنوة قالو؟»','Il demande : « les autres en disent quoi ? »')]]}
];
var OBS_CHILD = [
 {k:'pace',q:L('صغيرك عادة:','Votre enfant est plutôt :'),o:[['fast',L('ديما يتحرك، مستعجل، يحب يكون الأول','Toujours en mouvement, pressé, veut être premier')],['slow',L('هادي، ياخذ وقتو','Calme, il prend son temps')]]},
 {k:'focus',q:L('في اللعب، يحب أكثر:','En jouant, il aime surtout :'),o:[['task',L('يبني، يربح، يكمّل حاجة','Construire, gagner, finir quelque chose')],['people',L('يلعب مع صغار آخرين ويضحك','Jouer avec d’autres enfants et rire')]]},
 {k:'pace2',q:L('كي تطلب منو حاجة:','Quand vous lui demandez quelque chose :'),o:[['fast',L('يجاوب طول، مرات «لا!»','Il répond tout de suite, parfois « non ! »')],['slow',L('يسكت شوية وبعد يعمل','Il se tait un peu puis il fait')]]},
 {k:'focus2',q:L('كي يرجع من القراية يحكي على:','En rentrant de l’école, il parle de :'),o:[['task',L('شنوة عمل، العدد، اللعبة','Ce qu’il a fait, sa note, le jeu')],['people',L('صحابو، شكون قال شنوة','Ses copains, qui a dit quoi')]]},
 {k:'pace3',q:L('قدام حاجة جديدة:','Face à quelque chose de nouveau :'),o:[['fast',L('يجري يجرّب طول','Il fonce essayer')],['slow',L('يتفرج قبل ويستنى','Il observe d’abord et attend')]]},
 {k:'focus3',q:L('كي يتقلق، يحتاج:','Quand il est contrarié, il a besoin :'),o:[['task',L('حل ولا تفسير','D’une solution ou d’une explication')],['people',L('حضن وكلمة حلوة','D’un câlin et d’un mot doux')]]},
 {k:'dir',q:L('باش يتحرك، يخدم معاه أكثر:','Pour le motiver, marche mieux :'),o:[['a',L('مكافأة: «كي تكمّل نمشيو للجنينة»','Une récompense : « quand tu as fini, on va au parc »')],['b',L('تفادي حاجة: «باش ما تتأخرش غدوة»','Éviter un souci : « pour ne pas être en retard demain »')]]},
 {k:'scope',q:L('كي يحكي على حاجة صارت:','Quand il raconte ce qui s’est passé :'),o:[['a',L('«كان باهي» وخلاص','« C’était bien » et c’est tout')],['b',L('يحكي كل شي بالترتيب','Il raconte tout dans l’ordre')]]},
 {k:'ref',q:L('بعد ما يعمل حاجة:','Après avoir fait quelque chose :'),o:[['a',L('يعرف وحدو إنها باهية','Il sait seul que c’est bien')],['b',L('يجري يسألك «باهية؟»','Il court vous demander « c’est bien ? »')]]}
];
