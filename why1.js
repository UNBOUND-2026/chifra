/* شفرة الناس — «علاش تنجح الجملة هاذي؟» / « Pourquoi ça marche » — Lot 1 : couple (spouse).
   WHY_TN[rel][index dans exList(rel)] = [D, I, S, C] */
var WHY_TN = window.WHY_TN || {};
WHY_TN.spouse = [
 [ /* 0 salaire fini */
  L('رقم واضح وحل جاهز: يحس اللي المشكل تحت السيطرة، وما يتعدّاش وقت في اللوم.','Un chiffre net et une solution prête : il sent que le problème est sous contrôle, sans perdre de temps en reproches.'),
  L('التحدّي والجائزة يبدّلو الحرمان للعبة، وهو يتحرّك بالمتعة موش بالقيود.','Le défi et la récompense transforment la privation en jeu : il avance par le plaisir, pas par la contrainte.'),
  L('يطمّنو قبل الأرقام: كي يحس بالأمان ينجم يسمع ويعاون.','On le rassure avant les chiffres : une fois en sécurité, il peut écouter et participer.'),
  L('الأرقام المكتوبة تعطيه الصورة كاملة، والسؤال يخلّيه يحلّل ويقترح بروحو.','Les chiffres écrits lui donnent la vue complète, et la question le laisse analyser et proposer lui-même.')
 ],
 [ /* 1 mouton */
  L('زوز اختيارات وهو يقرّر: يحافظ على السيطرة وما يحسش اللي حد فرض عليه.','Deux options, et c’est lui qui tranche : il garde le contrôle et ne se sent pas imposé.'),
  L('نبداو بالفرحة والصغار: هذا اللي يحرّكو، والفلوس تجي بعد بسهولة.','On commence par la joie et les enfants : c’est ce qui le motive, et l’argent passe ensuite plus facilement.'),
  L('الوقت المبكّر ينحّي الضغط: هو يحتاج وقت باش يتهيّأ للتغيير.','En parler tôt enlève la pression : il a besoin de temps pour se préparer.'),
  L('مقارنة بالأرقام والنسب: يقرّر بالمنطق موش بالإحساس.','Une comparaison chiffrée : il décide avec la logique, pas avec l’émotion.')
 ],
 [ /* 2 week-end familles */
  L('قاعدة ثابتة تسكّر النقاش مرة وحدة: يكره نفس الجدال كل جمعة.','Une règle fixe clôt le débat une fois pour toutes : il déteste rediscuter la même chose chaque semaine.'),
  L('الكاتو يبدّل الواجب لفرحة ولمّة: يحب الجو الباهي.','Le gâteau transforme l’obligation en moment de fête : il aime la bonne ambiance.'),
  L('احترام العايلتين والسؤال «كيفاش تحب؟» يعطيوه الأمان وصوت في القرار.','Respecter les deux familles et demander « comment tu veux ? » lui donne sécurité et une voix dans la décision.'),
  L('بلانينغ واضح فيه حتى المناسبات: ما يحبش المفاجآت ولا الغموض.','Un planning clair, fêtes comprises : il n’aime ni les surprises ni le flou.')
 ],
 [ /* 3 Ramadan */
  L('كل واحد ومهامو بالضبط: يحب الوضوح والنجاعة.','Chacun ses tâches, précisément : il aime la clarté et l’efficacité.'),
  L('الطبخ مع بعضنا بالموسيقى يولّي سهرة: يتحرّك كي يكون فما ناس وجو.','Cuisiner ensemble en musique devient une soirée : il s’active quand il y a du monde et de l’ambiance.'),
  L('«يعيشك» والاعتراف بالتعب قبل الطلب: يحس اللي مجهودو مرئي.','Le « merci » et la fatigue reconnue avant de demander : il sent que ses efforts sont vus.'),
  L('ليستة كاملة من الأول: يرتاح كي يكون كل شي محسوب ومنظّم.','Une liste complète dès le début : il est serein quand tout est prévu et organisé.')
 ],
 [ /* 4 téléphone à table */
  L('جملة وحدة مباشرة ومدة محدّدة: يحترم الصراحة ويكره التلميح.','Une phrase directe et une durée précise : il respecte la franchise et déteste les sous-entendus.'),
  L('لعبة وضحك في بلاصة المنع: نعطيوه حاجة أحلى من التلفون.','Un jeu et des rires plutôt qu’une interdiction : on lui offre mieux que le téléphone.'),
  L('نحكيو على الإحساس بهدوء: يتأثّر بالعلاقة أكثر من الأوامر.','Parler de ce qu’on ressent, calmement : la relation le touche plus que les ordres.'),
  L('قاعدة دقيقة بالاستثناء متاعها: يقبلها خاتر منطقية وعادلة.','Une règle précise avec son exception : il l’accepte parce qu’elle est logique et juste.')
 ],
 [ /* 5 voiture ou construction */
  L('هدف، مدة وقرار في نفس الجلسة: يحب يحسم وما يحبش النقاش اللي ما يوفاش.','Objectif, délai et décision dans la même discussion : il aime trancher, pas les débats sans fin.'),
  L('نحكيو على الحياة اللي نحلمو بيها: الحلم يحرّكو أكثر من الكريدي.','On parle de la vie dont on rêve : le rêve le motive plus que le crédit.'),
  L('الأمان والخطوة بخطوة: الديون تخوّفو، والتدرّج يطمّنو.','La sécurité et le pas à pas : les dettes l’inquiètent, la progression le rassure.'),
  L('أرقام الكريدي والدوفي قدّامو: يقرّر بالمقارنة الواضحة.','Crédit et devis sous les yeux : il décide sur une comparaison claire.')
 ],
 [ /* 6 été */
  L('اقتراح جاهز بالسوم والتاريخ: ما يقعدش يدوّر، يقول «إيه» ولا «لا» وكمّلنا.','Une proposition prête, prix et dates : pas de recherche, il dit oui ou non et c’est réglé.'),
  L('الذكريات والتصاور ومشاركة الصغار: يتحمّس بالإحساس واللمّة.','Les souvenirs, les photos et les enfants impliqués : il s’enthousiasme par l’émotion et le partage.'),
  L('حاجة بسيطة ومضمونة: يرتاح كي ما فماش مفاجآت ولا ضغط.','Quelque chose de simple et sûr : il est à l’aise sans surprise ni pression.'),
  L('التكلفة الكاملة لكل اختيار: يحب يقارن قبل ما يقرّر.','Le coût complet de chaque option : il aime comparer avant de décider.')
 ],
 [ /* 7 match et café */
  L('نقبلو الخرجة ونتّفقو على وقت دقيق: يحافظ على حريّتو والقاعدة واضحة.','On accepte la sortie avec une heure précise : il garde sa liberté et la règle est claire.'),
  L('اللمّة في الدار تجمع الكل: هو يحب الناس، كان الناس جاو لعندو أحسن.','Recevoir à la maison réunit tout le monde : il aime le monde, et chez soi c’est encore mieux.'),
  L('نحكيو على الوحدة موش على القهوة: يفهم الإحساس وما يحسّش بالهجوم.','On parle de solitude, pas du café : il comprend le ressenti sans se sentir attaqué.'),
  L('تقسيم عادل ومحسوب للسهريات: يقبلو خاتر منطقي ومتوازن.','Un partage des soirées juste et calculé : il l’accepte parce que c’est logique et équilibré.')
 ],
 [ /* 8 tâches */
  L('مهمة محدّدة في بلاصة «عاوني»: يعرف شنوة مطلوب ويعملو.','Une tâche précise au lieu d’« aide-moi » : il sait exactement quoi faire, et il le fait.'),
  L('الموسيقى والتحدّي يبدّلو الخدمة لوقت باهي.','La musique et le défi transforment la corvée en bon moment.'),
  L('نقولو التعب بلا اتهام: يحب يعاون كي ما يحسش اللي هو متّهم.','Dire sa fatigue sans accuser : il aide volontiers quand il ne se sent pas mis en cause.'),
  L('جدول مكتوب وسؤال «نزيدو ولا ننقصو؟»: نظام واضح وهو يشارك في تعديلو.','Un tableau écrit et « on ajoute ou on enlève ? » : un système clair qu’il peut ajuster.')
 ],
 [ /* 9 mariage */
  L('ميزانية كاملة من الأول: إطار واضح ويقرّر بسرعة وين نقصّو.','Un budget total dès le départ : un cadre clair, et il décide vite où couper.'),
  L('نحكيو على الفرحة وعلى اللي يبان مزيان: هذا اللي يهمّو، والتوفير يجي معاه.','On parle de la fête et de bien paraître : c’est ce qui compte pour lui, et l’économie suit.'),
  L('نعترفو بقيمة العايلة عندو قبل الحدود: يحس اللي هو مفهوم.','Reconnaître ce que la famille représente avant de parler limites : il se sent compris.'),
  L('ليستة بالأسوام: يشوف بعينيه وين تمشي الفلوس.','Une liste avec les prix : il voit de ses yeux où part l’argent.')
 ],
 [ /* 10 belle-mère */
  L('موقف موحّد ودور واضح: يحب الحلول الحاسمة ويعرف شكون يحكي مع شكون.','Une position commune et des rôles clairs : il aime les solutions nettes.'),
  L('نعطيو للأم دور يفرّحها: الاعتراف ينحّي التوتّر.','On donne à sa mère un rôle valorisant : la reconnaissance désamorce la tension.'),
  L('نحكيو على إحساسي موش على أمّو: ما يحسّش اللي لازمو يدافع عليها.','Parler de mon ressenti, pas de sa mère : il ne se sent pas obligé de la défendre.'),
  L('قواعد مكتوبة تنطبّق على الكل: العدل والوضوح يقنعوه.','Des règles écrites, valables pour tous : l’équité et la clarté le convainquent.')
 ],
 [ /* 11 loyer augmente */
  L('قرار بتاريخ محدّد: يكره التردّد ويحب يتقدّم.','Une décision avec une date limite : il déteste hésiter et veut avancer.'),
  L('نتخيّلو الدار الجديدة والجنينة: الحلم يحمّسو للتغيير.','Imaginer la nouvelle maison et le jardin : le rêve l’enthousiasme pour le changement.'),
  L('شرط استقرار الصغار: الأمان قبل كل شي عندو.','La stabilité des enfants comme condition : pour lui, la sécurité passe d’abord.'),
  L('مقارنة الكراء والطريق والوقت: يقرّر بالمعطيات.','Comparer loyer, trajet et temps : il décide sur des données.')
 ],
 [ /* 12 partir à l’étranger */
  L('إيجابيات، مخاطر وتاريخ القرار: إطار واضح وهو يقرّر معانا.','Avantages, risques et date de décision : un cadre clair où il décide avec nous.'),
  L('المغامرة مع بعضنا: يتحمّس للحلم وللرابط بيناتنا.','L’aventure à deux : il vibre pour le rêve et pour le lien.'),
  L('نعترفو بالخوف متاعو بلا ضغط: يحتاج يحس بالأمان باش يتحرّك.','Reconnaître sa peur sans pression : il doit se sentir en sécurité pour bouger.'),
  L('الحساب الكامل: ما يقبلش قرار كبير بلا معلومات.','Le calcul complet : il n’accepte pas une grande décision sans informations.')
 ],
 [ /* 13 compte commun */
  L('نظام بسيط من الشهر الجاي: حل عملي يطبّقو فورًا.','Un système simple dès le mois prochain : une solution pratique, appliquée tout de suite.'),
  L('الفلوس في خدمة مشروع يحلمو بيه: التوفير يولّي هدف يفرّح.','L’argent au service d’un projet rêvé : épargner devient un objectif joyeux.'),
  L('«موش مسألة ثقة»: نطمّنوه قبل ما يحس بالشك.','« Ce n’est pas une question de confiance » : on le rassure avant qu’il se sente soupçonné.'),
  L('جدول المصاريف ومراجعة كل 3 شهور: نظام دقيق وقابل للمتابعة.','Le tableau des charges et une révision tous les 3 mois : un système précis et suivi.')
 ],
 [ /* 14 refuse le médecin */
  L('الرنديفو محجوز والقرار واضح: ما نعطيوهش فرصة يأجّل.','Le rendez-vous est pris, la décision est claire : on ne lui laisse pas l’occasion de reporter.'),
  L('الضحكة والحنان «نحتاجك»: يتحرّك كي يحس اللي هو مهم للناس.','L’humour et la tendresse « j’ai besoin de toi » : il bouge quand il se sent important.'),
  L('نحكيو على خوفنا بهدوء: يتأثّر بالقلق متاع اللي يحبهم.','Parler calmement de notre inquiétude : il est touché par l’angoisse de ceux qu’il aime.'),
  L('معلومة طبّية منطقية: يقتنع بالأسباب موش بالإلحاح.','Une info médicale logique : il est convaincu par les raisons, pas par l’insistance.')
 ],
 [ /* 15 anniversaire oublié */
  L('جملة وحدة وطلب محدّد: يفهم الغلطة ويعرف كيفاش يصلّحها.','Une phrase et une demande précise : il comprend l’erreur et sait comment la réparer.'),
  L('نبدّلو الغلطة لفرصة مفاجأة: يحب يفرّح وما يحبش الجدال.','On transforme l’oubli en occasion de surprise : il aime faire plaisir, pas se disputer.'),
  L('حزن بلا لوم طويل: يسمع خير كي ما يحسش اللي هو في محاكمة.','La tristesse sans long reproche : il écoute mieux quand il ne se sent pas jugé.'),
  L('نظام ضد النسيان: يحب الحلول اللي تمنع المشكل يرجع.','Un système anti-oubli : il aime les solutions qui empêchent le problème de revenir.')
 ],
 [ /* 16 invités surprise */
  L('تقسيم في دقيقة: يحب التنظيم السريع في وقت الضغط.','Une répartition en une minute : il aime l’organisation rapide sous pression.'),
  L('الضحكة تنحّي الحرج: هو يحب يستقبل بفرحة.','Le rire efface la gêne : il aime accueillir dans la bonne humeur.'),
  L('نحكيو بعد ما يمشيو، بهدوء: ما يحبش المواجهة قدّام الناس.','En parler après, calmement : il n’aime pas la confrontation devant les autres.'),
  L('مخزون دائم للضيوف: حل مسبّق يمنع الفوضى.','Une réserve permanente : une solution anticipée qui évite le désordre.')
 ],
 [ /* 17 série ou match */
  L('تقسيم واضح: الكل يربح والقرار يتّاخذ بسرعة.','Un partage clair : tout le monde gagne et la décision est rapide.'),
  L('سهرة مشتركة بمقايضة ظريفة: يحب يكون مع الناس، موش وحدو.','Une soirée partagée avec un échange sympa : il préfère être avec quelqu’un que seul.'),
  L('ما نخلّيوش السهرة تولّي مشكلة: يفضّل الهدوء على الربح.','Ne pas laisser la soirée tourner au conflit : il préfère la paix à la victoire.'),
  L('بلانينغ الجمعة: ينحّي النقاش كل ليلة.','Un planning de la semaine : plus besoin d’en débattre chaque soir.')
 ],
 [ /* 18 perte d’emploi */
  L('هدف صغير كل نهار: يرجّعلو الإحساس بالسيطرة والفعل.','Un petit objectif par jour : il retrouve le sentiment d’agir et de contrôler.'),
  L('نفكّروه بنجاحاتو: يرجعلو الحماس كي يحس بقيمتو.','Lui rappeler ses réussites : l’élan revient quand il se sent reconnu.'),
  L('حضور بلا ضغط وطمأنة على الدار: يحتاج الأمان باش يرجع يتحرّك.','Une présence sans pression, la maison rassurée : il a besoin de sécurité pour repartir.'),
  L('خطة وميزانية واضحة: الأرقام تهدّي القلق متاعو.','Un plan et un budget clairs : les chiffres calment son inquiétude.')
 ],
 [ /* 19 deuxième enfant */
  L('تاريخ محدّد للقرار: ما يحبش الموضوع يقعد معلّق.','Une date fixée pour décider : il n’aime pas qu’un sujet reste en suspens.'),
  L('صورة عايلة أكبر وفرحانة: الإحساس هو اللي يحرّكو.','L’image d’une famille plus grande et joyeuse : c’est l’émotion qui le porte.'),
  L('نسالوه وما نضغطوش: يحتاج يحس اللي خوفو مسموع.','On lui demande sans le presser : il a besoin de sentir que sa peur est entendue.'),
  L('الأرقام والتنظيم: يقرّر كي يشوف الصورة كاملة.','Les chiffres et l’organisation : il décide quand il voit le tableau complet.')
 ],
 [ /* 20 ménage de l’Aïd */
  L('برنامج مقسوم بالأيام: يحب الخطة الواضحة والنتيجة.','Un programme découpé par jour : il aime un plan clair et un résultat.'),
  L('الموسيقى والسباق يبدّلو الخدمة لفرحة.','La musique et la course transforment le ménage en fête.'),
  L('«موش لازم يكون كل شي كامل»: نحّينا الضغط، يخدم بارتياح.','« Pas besoin que tout soit parfait » : sans pression, il travaille sereinement.'),
  L('ليستة يشطّب عليها: يحب يشوف التقدّم خطوة بخطوة.','Une liste à cocher : il aime voir l’avancement étape par étape.')
 ],
 [ /* 21 appels famille */
  L('وقت محدّد وسؤال «موافق؟»: طلب واضح ويقرّر هو.','Un horaire précis et « d’accord ? » : une demande claire, et c’est lui qui valide.'),
  L('نسلّمو على العايلة بضحكة: نطلبو بلا ما نخسرو الجو.','Saluer la famille avec humour : on demande sans casser l’ambiance.'),
  L('نحكيو على الوحشة موش على الغيرة: يفهم الحاجة ويتجاوب بلا دفاع.','Parler du manque, pas de jalousie : il comprend le besoin sans se défendre.'),
  L('وقت ثابت للتليفون: قاعدة منطقية ساهل يتبّعها.','Un créneau fixe : une règle logique, facile à suivre.')
 ],
 [ /* 22 aide à sa famille */
  L('مبلغ ثابت متّفق عليه: يقطع النقاش ويعطي إطار واضح.','Un montant fixe convenu : ça clôt le débat et pose un cadre clair.'),
  L('نبداو بالمحبة لعايلتو: كي يحس بالقبول، يتقبّل التنظيم.','Commencer par l’affection pour sa famille : accepté, il accepte l’organisation.'),
  L('بلا ما نحسّسوه بالذنب: يحمي عايلتو، والضغط يخلّيه ينغلق.','Sans culpabiliser : il protège sa famille, et la pression le fermerait.'),
  L('الميزانية كاملة قدّامو: يشوف بالأرقام شنوة يبقى.','Le budget complet sous les yeux : il voit en chiffres ce qui reste.')
 ],
 [ /* 23 bouchons */
  L('طلب مباشر بعد الوصول: صريح، وفي وقت ما هوش متوتّر.','Une demande directe une fois arrivés : franche, et au moment où il n’est plus tendu.'),
  L('نبدّلو الجو بالموسيقى: الإحساس الباهي ينحّي العصبية.','Changer l’ambiance en musique : la bonne humeur chasse l’énervement.'),
  L('نحكيو على الأمان موش على السياقة: ما يحسّش اللي هو منتقد.','Parler de sécurité, pas de sa conduite : il ne se sent pas critiqué.'),
  L('حل منطقي بالأرقام: يقتنع بالحساب موش بالنصيحة.','Une solution logique, chiffrée : il est convaincu par le calcul, pas par le conseil.')
 ],
 [ /* 24 jalousie messages */
  L('صراحة وشفافية فورية: يحترم اللي ما يخبّيش.','Franchise et transparence immédiates : il respecte qui ne cache rien.'),
  L('الحنان والحضور: يطمّن بالإحساس أكثر من الشرح.','La tendresse et la présence : l’émotion le rassure plus que les explications.'),
  L('نحكيو على الإحساس بلا اتهام: يحكي بارتياح كي ما يحسش بالهجوم.','Parler de son ressenti sans accuser : il s’ouvre quand il ne se sent pas attaqué.'),
  L('قاعدة واضحة للخدمة بالليل: تنحّي الشك بحدود دقيقة.','Une règle claire pour le travail le soir : des limites précises qui dissipent le doute.')
 ],
 [ /* 25 enfants dans la chambre */
  L('قاعدة واحدة تبدا الليلة: يحب القرار والتطبيق الفوري.','Une règle qui démarre ce soir : il aime décider et appliquer tout de suite.'),
  L('نخلّيو بيتو بلاصة يحبّها: المتعة تقنع أكثر من المنع.','Rendre sa chambre attirante : le plaisir convainc plus que l’interdiction.'),
  L('بالشوية بالشوية: التغيير المتدرّج يطمّن وما يخوّفش.','Petit à petit : le changement progressif rassure au lieu d’effrayer.'),
  L('جدول نجوم ومكافأة واضحة: نظام قابل للقيس يحفّز.','Un tableau d’étoiles et une récompense claire : un système mesurable qui motive.')
 ]
];
window.WHY_TN = WHY_TN;
(function(){ if(typeof SCEN_TN==='undefined') return;
  Object.keys(WHY_TN).forEach(function(rel){ var list=SCEN_TN.filter(function(x){ return x.rel===rel; });
    (WHY_TN[rel]||[]).forEach(function(w,i){ if(list[i]&&w) list[i].why={D:w[0],I:w[1],S:w[2],C:w[3]}; }); }); })();
