/* Lot 4 : responsable (boss) — « Pourquoi ça marche » */
var WHY_TN = window.WHY_TN || {};
WHY_TN.boss = [
 [ /* 0 messages le soir */
  L('حد واضح مع حل للطوارئ: يحترم اللي يحط قواعدو ويخلّيلو مخرج.','Une limite claire avec une solution pour l’urgent : il respecte qui pose ses règles tout en lui laissant une issue.'),
  L('نربطو الطلب بالطاقة والأداء: يقبل كي يشوف الجانب الإيجابي.','Lier la demande à l’énergie et à la performance : il accepte en voyant le côté positif.'),
  L('نطمّنو على الالتزام قبل الطلب: ما يخافش يخسر الحضور متاعك.','Rassurer sur l’engagement avant de demander : il ne craint pas de perdre ta disponibilité.'),
  L('ملخّص يومي ثابت: نظام يجاوب على حاجتو قبل ما يسال.','Un résumé quotidien fixe : un système qui répond à son besoin avant qu’il demande.')
 ],
 [ /* 1 congé */
  L('طلب واضح وحل جاهز وسؤال «موافق؟»: يقرّر بسرعة بلا ما يتعب.','Une demande claire, une solution prête et « d’accord ? » : il décide vite, sans effort.'),
  L('القصة والإحساس: يتأثّر باللمّة والفرحة ويحب يكون جزء منها.','L’histoire et l’émotion : il est touché par la réunion familiale et veut y contribuer.'),
  L('«ما تقلقش، كل شي منظّم»: الطمأنة هي اللي يستنّاها.','« Ne vous inquiétez pas, tout est organisé » : c’est exactement la réassurance qu’il attend.'),
  L('التواريخ والملفات والمسؤول: كل المعلومات باش يوافق.','Dates, dossiers et responsable : toutes les infos pour valider.')
 ],
 [ /* 2 travail en plus */
  L('نقبلو ونرجّعولو الاختيار: هو يقرّر الأولوية ويتحمّل.','Accepter et lui rendre le choix : c’est lui qui fixe la priorité et assume.'),
  L('حماس للجديد مع طلب الجودة: نحافظو على الجو ونحمو الخدمة.','L’enthousiasme pour le nouveau, avec l’exigence de qualité : on garde l’ambiance et on protège le travail.'),
  L('نحكيو على الخوف من الخدمة الناقصة: يفهم بلا ما يحس بالرفض.','Parler de la peur de mal faire : il comprend sans se sentir rejeté.'),
  L('الحساب بالسوايع: الأرقام تورّي المشكل بلا نقاش.','Le calcul des heures : les chiffres montrent le problème sans débat.')
 ],
 [ /* 3 rester tard */
  L('«لا» واضحة مع بديل ملموس: يحترم الحزم والحل.','Un « non » clair avec une alternative concrète : il respecte la fermeté et la solution.'),
  L('«ديما معاك» وحل مرن: الولاء يطمّنو.','« Toujours avec vous » et une solution souple : la loyauté le rassure.'),
  L('نحكيو على الصغار ونقلّبو على حل مشترك: يتفهّم كي يحس بالصدق.','Parler des enfants et chercher une solution commune : il comprend quand il sent la sincérité.'),
  L('نفرّقو بين المستعجل والباقي: يحب التنظيم المنطقي للوقت.','Séparer l’urgent du reste : il aime une organisation logique du temps.')
 ],
 [ /* 4 vol d’idée */
  L('نسمّيو الحقيقة بهدوء ونطلبو حاجة محدّدة: يحترم اللي يدافع على روحو.','Nommer les faits calmement et demander quelque chose de précis : il respecte qui se défend.'),
  L('نفرحو بالنجاح ونقترحو نقدّمو مع بعضنا: نرجّعو بلاصتنا بلا مواجهة.','Se réjouir du succès et proposer de présenter ensemble : on reprend sa place sans confrontation.'),
  L('نحكيو على الإحساس ونسالو كيفاش نخدمو: يحافظ على العلاقة.','Parler de son ressenti et demander comment on travaille : la relation est préservée.'),
  L('مايل قبل الاجتماع: أثر مكتوب يحمي الفكرة بطريقة مهنية.','Un mail avant la réunion : une trace écrite protège l’idée, professionnellement.')
 ],
 [ /* 5 critique en public */
  L('نقبلو الملاحظة ونطلبو الخصوصية: ما نتحدّاوش سلطتو قدّام الناس.','Accepter la remarque et demander le privé : on ne défie pas son autorité en public.'),
  L('نسالو على الإيجابي: نرجّعو التوازن والجو الباهي.','Demander aussi le positif : on rééquilibre et on garde la bonne ambiance.'),
  L('نحكيو على الأثر بهدوء: يفهم بلا ما يحس بالهجوم.','Parler de l’impact calmement : il comprend sans se sentir attaqué.'),
  L('نطلبو مثال دقيق: نحوّلو النقد لمعلومة نخدمو بيها.','Demander un exemple précis : la critique devient une info exploitable.')
 ],
 [ /* 6 change d’avis */
  L('تأكيد قصير للأولوية: نخلّيوه يقرّر في ثانية.','Une confirmation courte de la priorité : il tranche en une seconde.'),
  L('نسالو على الهدف الكبير: نعرفو الرؤية ونتصرّفو بحرية.','Demander le grand objectif : on comprend la vision et on agit librement.'),
  L('نورّيو الأثر على الفريق ونقترحو ثبات: الاستقرار يطمّن الكل.','Montrer l’effet sur l’équipe et proposer de figer : la stabilité rassure tout le monde.'),
  L('أولويات مكتوبة قابلة للتعديل: نظام واضح وهو يبقى يتحكّم.','Des priorités écrites et modifiables : un système clair où il garde la main.')
 ],
 [ /* 7 pas d’objectifs clairs */
  L('سؤالين مباشرين: النتيجة والوقت، هذا اللي يعرف يجاوب عليه.','Deux questions directes, résultat et délai : il sait y répondre.'),
  L('نقترحو فكرة ونخلّيوه يعدّل: أسهل عليه يتفاعل من اللي يخطّط.','Proposer une idée qu’il ajuste : réagir lui est plus facile que planifier.'),
  L('نطلبو وقت باش نفهمو: يحترم اللي يحب يعمل الخدمة صحيحة.','Demander du temps pour comprendre : il respecte qui veut bien faire.'),
  L('نعاودو الطلب بالتفصيل ونسالو «صحيح؟»: نثبّتو الفهم بدقّة.','Reformuler en détail et demander « correct ? » : on verrouille la compréhension.')
 ],
 [ /* 8 formation */
  L('الربح بالأرقام: يوافق على الاستثمار اللي يجيب نتيجة.','Le gain chiffré : il valide un investissement qui rapporte.'),
  L('الفايدة للفريق كامل: يتحمّس للأفكار والمشاركة.','Le bénéfice pour toute l’équipe : il s’enthousiasme pour les idées et le partage.'),
  L('الخدمة ما تتأثّرش: ينحّي الخوف من الاضطراب.','Le travail n’est pas touché : on enlève la peur de la perturbation.'),
  L('مقارنة العروض: يقرّر بالمعطيات.','La comparaison des offres : il décide sur des données.')
 ],
 [ /* 9 changer de service */
  L('قرار وتاريخ وحل للتعويض: يحترم الوضوح والمسؤولية.','Une décision, une date et un remplaçant : il respecte la clarté et la responsabilité.'),
  L('الشغف بالحرفاء: يفهم الدافع ويتحمّس معاك.','La passion pour les clients : il comprend la motivation et s’enthousiasme avec toi.'),
  L('الامتنان وحماية المصلحة: يطمّن على الاستقرار والعلاقة.','La gratitude et la protection du service : il est rassuré sur la stabilité et la relation.'),
  L('خطة تسليم مفصّلة: يشوف اللي ما فماش مخاطرة.','Un plan de passation détaillé : il voit qu’il n’y a pas de risque.')
 ],
 [ /* 10 nouveau responsable */
  L('النتائج في دقيقة: يحب يعرف شكون يجيب الحاجة بسرعة.','Les résultats en une minute : il veut vite savoir qui apporte quoi.'),
  L('التعارف على قهوة: يبني العلاقة قبل الخدمة.','Faire connaissance autour d’un café : il construit la relation avant le travail.'),
  L('نسالوه كيفاش يحب نخدمو: يحس بالاحترام والأمان.','Lui demander comment il veut travailler : il se sent respecté et en confiance.'),
  L('ملف كامل بالمخاطر: يعجبو اللي محضّر ودقيق.','Un dossier complet avec les risques : il apprécie qui est préparé et précis.')
 ],
 [ /* 11 contre les procédures */
  L('«لا» مع حل سريع: نحميو القاعدة ونحافظو على النتيجة.','Un « non » avec une solution rapide : on protège la règle et le résultat.'),
  L('«نحميو بعضنا»: نحوّلو الرفض لروح فريق.','« Protégeons-nous » : le refus devient un esprit d’équipe.'),
  L('نقولو الخوف بصدق: يفهم اللي المسألة ثقة موش عناد.','Dire sa peur honnêtement : il comprend que c’est une question de confiance, pas d’entêtement.'),
  L('النص القانوني: الحجّة المكتوبة تنهي النقاش.','Le texte de la procédure : l’argument écrit clôt le débat.')
 ],
 [ /* 12 évaluation décevante */
  L('«شنوة نعمل بالضبط؟»: نحوّلو الخيبة لهدف واضح.','« Que dois-je faire exactement ? » : la déception devient un objectif clair.'),
  L('نفكّروه بنجاح مشترك: الذكرى الباهية تبدّل نظرتو.','Lui rappeler un succès commun : le bon souvenir change son regard.'),
  L('نطلبو وقت للتفكير: نتجنّبو ردّة الفعل ونحكيو بهدوء.','Demander du temps : on évite la réaction à chaud et on reparle calmement.'),
  L('النتائج مقارنة بالأهداف: الوقائع تتكلّم.','Les résultats face aux objectifs : les faits parlent.')
 ],
 [ /* 13 télétravail */
  L('تجربة شهر وتقييم: قرار سريع وقابل للرجوع.','Un test d’un mois et une évaluation : une décision rapide et réversible.'),
  L('الوقت المربوح في الخدمة: يشوف الإيجابي فورًا.','Le temps gagné investi dans le travail : il voit tout de suite le positif.'),
  L('متوفّر طول النهار: ينحّي الخوف من الغياب.','Joignable toute la journée : on enlève la peur de l’absence.'),
  L('تقرير أسبوعي: متابعة دقيقة تعطيه الثقة.','Un rapport hebdomadaire : un suivi précis qui lui donne confiance.')
 ],
 [ /* 14 pressé, n’écoute pas */
  L('30 ثانية: نحكيو باللغة متاعو، مختصر ومباشر.','30 secondes : on parle sa langue, court et direct.'),
  L('قهوة وفضول: نشدّو انتباهو بالحماس.','Un café et de la curiosité : on capte son attention par l’enthousiasme.'),
  L('وقت محجوز مسبقًا: نحكيو بلا ضغط ولا مقاطعة.','Un créneau réservé à l’avance : on parle sans pression ni interruption.'),
  L('مايل بخيارات وجواب برقم: نسهّلو القرار بنظام واضح.','Un mail avec options et réponse par un chiffre : un système clair facilite la décision.')
 ],
 [ /* 15 idée nouvelle */
  L('الفايدة في جملة وسؤال «نورّيك؟»: يدخل كي يشوف الربح.','Le bénéfice en une phrase et « je vous montre ? » : il s’intéresse dès qu’il voit le gain.'),
  L('صورة النجاح الكبير: الحلم يحمّسو.','L’image d’un grand succès : le rêve l’enthousiasme.'),
  L('تجربة صغيرة ورجوع ممكن: التغيير بلا خطر يطمّنو.','Un petit test réversible : un changement sans risque le rassure.'),
  L('ورقتين بالتكلفة والربح والمخاطر: يقرّر بالتحليل.','Deux pages coût, gain, risques : il décide par l’analyse.')
 ],
 [ /* 16 le représenter */
  L('الهدف وحدود الصلاحية: يحب يعرف اللي يمثّلو يقرّر في إطار واضح.','L’objectif et les limites : il veut que son représentant décide dans un cadre clair.'),
  L('الشكر والحماس: يحس اللي ثقتو في محلها.','Le merci et l’enthousiasme : il sent que sa confiance est bien placée.'),
  L('تحضير مع بعضنا: يرتاح كي يعرف اللي كل شي متّفق عليه.','Préparer ensemble : il est serein quand tout est convenu.'),
  L('نقاط محضّرة وتقرير سريع: الدقّة والمتابعة يطمّنوه.','Des points préparés et un compte rendu rapide : la précision et le suivi le rassurent.')
 ],
 [ /* 17 démission */
  L('قرار واضح وتاريخ وتسليم: يحترم الصراحة والاحترافية.','Une décision claire, une date et la passation : il respecte la franchise et le professionnalisme.'),
  L('الامتنان والعلاقة: نخرجو والرابط باهي.','La gratitude et le lien : on part en gardant une bonne relation.'),
  L('ما نخلّيوش الفريق في مشكل: يطمّن على الاستمرارية.','Ne pas laisser l’équipe en difficulté : il est rassuré sur la continuité.'),
  L('رسالة رسمية وخطة أسبوعية: كل شي مكتوب ومنظّم.','Lettre officielle et plan semaine par semaine : tout est écrit et organisé.')
 ],
 [ /* 18 salaire en retard */
  L('سؤال مباشر على التاريخ والسبب: يجاوب كي يكون الطلب واضح.','Une question directe sur la date, avec la raison : il répond quand la demande est nette.'),
  L('نفهمو صعوبة الشركة قبل السؤال: يحكي بأريحية.','Comprendre la difficulté de la société avant de demander : il s’ouvre plus facilement.'),
  L('نحكيو على الأثر في الدار بهدوء: يتأثّر بالجانب الإنساني.','Parler calmement de l’impact à la maison : il est sensible au côté humain.'),
  L('العقد وتأكيد مكتوب: الحق بالنص.','Le contrat et une confirmation écrite : le droit, texte à l’appui.')
 ],
 [ /* 19 urgence familiale */
  L('الخبر والحل في جملة: يقبل فورًا كي الخدمة مضمونة.','La nouvelle et la solution en une phrase : il accepte tout de suite si le travail est assuré.'),
  L('نطلبو التفهّم بإحساس: يتعاطف ويحب يعاون.','Demander sa compréhension avec émotion : il compatit et veut aider.'),
  L('نعرضو نكمّلو من بعيد ونعتذرو: يحس بالمسؤولية متاعك.','Proposer de finir à distance et s’excuser : il sent ton sens des responsabilités.'),
  L('رسالة بكل التفاصيل: يعرف وين كل ملف.','Un message avec tous les détails : il sait où en est chaque dossier.')
 ],
 [ /* 20 mission hors attributions */
  L('نقبلو ونطلبو الصلاحية: يحب اللي ياخو المسؤولية بالوسائل.','Accepter en demandant la marge : il aime qui prend la responsabilité avec les moyens.'),
  L('حماس للتحدّي مع طلب الحدود: نوفّقو بين الطاقة والإطار.','L’enthousiasme pour le défi, avec des limites : on concilie énergie et cadre.'),
  L('نطلبو يرافقنا في الأول: نتعلّمو بأمان.','Lui demander de venir au premier rendez-vous : on apprend en sécurité.'),
  L('تفويض مكتوب: الوضوح يحمي الكل.','Une délégation écrite : la clarté protège tout le monde.')
 ]
];
window.WHY_TN = WHY_TN;
(function(){ if(typeof SCEN_TN==='undefined') return; var rel='boss', list=SCEN_TN.filter(function(x){ return x.rel===rel; });
  WHY_TN[rel].forEach(function(w,i){ if(list[i]&&w) list[i].why={D:w[0],I:w[1],S:w[2],C:w[3]}; }); })();
