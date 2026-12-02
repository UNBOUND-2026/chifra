/* v5.13 «الدفتر / Carnet» part 2: encyclopedia (30 fiches) + the carnet screens.
   Fiche: id, c (category), ic, t, k (search keywords), def, why, how[3], ex, err[2], see[]. No ARVEA content. */
var ENC_CAT = [
 {id:'base', ic:'🧭', t:_m('الأساس','Les bases')},
 {id:'codes', ic:'🎭', t:_m('الشفرات الأربعة','Les 4 codes')},
 {id:'read', ic:'🔎', t:_m('نقرا ونحكي','Lire et parler')},
 {id:'mp', ic:'🔑', t:_m('المفاتيح','Les clés')},
 {id:'rel', ic:'👪', t:_m('العلاقات','Les relations')},
 {id:'hard', ic:'🩹', t:_m('الصعيب','Les moments durs')}
];
var ENC = [
 {id:'f_disc', c:'base', ic:'🧭', t:_m('نموذج DISC','Le modèle DISC'), k:'disc modele modèle profil نموذج شفرة',
  def:_m('طريقة بسيطة باش نفهمو السلوك: جوج أسئلة (سريع ولا هادي؟ خدمة ولا ناس؟) تعطي أربعة شفرات.','Une grille simple pour comprendre les comportements : deux questions (rapide ou posé ? tâche ou personnes ?) donnent quatre codes.'),
  why:_m('كي تعرف شفرة الشخص، تعرف كيفاش تحكي معاه باش يسمعك.','Connaître le code de quelqu’un, c’est savoir comment lui parler pour qu’il vous entende.'),
  how:[_m('إبدا بروحك: اعمل التست.','Commencez par vous : faites le test.'),_m('من بعد لاحظ اللي حولك بالجوج أسئلة.','Puis observez votre entourage avec les deux questions.'),_m('بدّل طريقة كلامك، موش شخصيتك.','Adaptez votre façon de parler, pas votre personnalité.')],
  ex:_m('خوك يقصّلك الكلام ويحب النتيجة: أغلب الظن مهيمن. أعطيه الخلاصة في جملة.','Votre frère vous coupe et veut le résultat : sans doute Dominant. Donnez-lui la conclusion en une phrase.'),
  err:[_m('نحسبو الشفرة حكم نهائي على الشخص.','Prendre le code pour un verdict définitif.'),_m('نستعملوها باش نلصقو تيكيات للناس.','S’en servir pour coller des étiquettes.')], see:['f_d','f_i','f_s','f_c','f_mix']},
 {id:'f_d', c:'codes', ic:'🔴', t:_m('المهيمن','Le Dominant'), k:'dominant d rapide tache tâche chef مهيمن سريع',
  def:_m('سريع ويركّز على الخدمة. يحب النتيجة، التحدّي والقرار.','Rapide et tourné vers la tâche. Il aime le résultat, le défi et la décision.'),
  why:_m('كي تفهمو، ما تاخذش قسوتو على روحك: هو مستعجل موش ضدّك.','Le comprendre évite de prendre sa dureté pour soi : il est pressé, pas contre vous.'),
  how:[_m('إبدا بالخلاصة، من بعد التفاصيل كان طلبها.','Commencez par la conclusion, les détails seulement s’il les demande.'),_m('أعطيه اختيارات موش أوامر.','Donnez-lui des choix, pas des ordres.'),_m('احكي على النتيجة والوقت.','Parlez résultat et délai.')],
  ex:_m('«عندنا جوج حلول، الأول أسرع بنهار. شنوّة تختار؟»','« On a deux solutions, la première fait gagner un jour. Laquelle tu prends ? »'),
  err:[_m('تحكيلو حكاية طويلة قبل ما توصل للموضوع.','Lui raconter une longue histoire avant d’arriver au sujet.'),_m('تتحدّاه قدّام الناس.','Le défier en public.')], see:['f_overuse','f_flex','f_power']},
 {id:'f_i', c:'codes', ic:'🟡', t:_m('المؤثّر','L’Influent'), k:'influent i rapide personnes fete fête enthousiasme مؤثر ناس',
  def:_m('سريع ويركّز على الناس. يحب الحماس، العلاقات والاعتراف.','Rapide et tourné vers les personnes. Il aime l’enthousiasme, le lien et la reconnaissance.'),
  why:_m('يجيب الطاقة للمجموعة، أما يحتاج إطار باش يكمّل.','Il donne de l’énergie au groupe, mais a besoin d’un cadre pour finir.'),
  how:[_m('إبدا بكلمة طيّبة وابتسامة.','Commencez par un mot chaleureux et un sourire.'),_m('احكيلو على الناس اللي باش يفرحو.','Parlez-lui des gens que ça rendra heureux.'),_m('اكتبلو الخطوات بعد الحديث.','Écrivez-lui les étapes après la discussion.')],
  ex:_m('«الفكرة متاعك عجبت الفريق الكل! نحطّوها في 3 خطوات؟»','« Ton idée a plu à toute l’équipe ! On la met en 3 étapes ? »'),
  err:[_m('تبدا بالأرقام والجداول.','Commencer par les chiffres et les tableaux.'),_m('تنقدو قدّام الناس.','Le critiquer devant les autres.')], see:['f_overuse','f_flex','f_motiv']},
 {id:'f_s', c:'codes', ic:'🟢', t:_m('الثابت','Le Stable'), k:'stable s pose posé calme personnes ecoute écoute ثابت هادي',
  def:_m('هادي ويركّز على الناس. يحب الأمان، الثقة والعادات.','Posé et tourné vers les personnes. Il aime la sécurité, la confiance et les habitudes.'),
  why:_m('هو صمغ المجموعة. أما يسكت كي يتقلّق، والمشكل يكبر بالشوية.','C’est le ciment du groupe. Mais il se tait quand ça ne va pas, et le problème grossit en silence.'),
  how:[_m('عطيه الوقت قبل ما يقرّر.','Laissez-lui le temps avant de décider.'),_m('فسّرلو التبديل من قبل وعلاش.','Annoncez le changement à l’avance, avec le pourquoi.'),_m('سألو بلطف: «وانت شنوّة رأيك؟»','Demandez-lui doucement : « Et toi, tu en penses quoi ? »')],
  ex:_m('«من الشهر الجاي باش نبدّلو البرنامج. نحب نسمع رأيك قبل.»','« Le mois prochain on change le planning. Je veux ton avis avant. »'),
  err:[_m('تفاجئو بتبديل كبير في آخر لحظة.','Le surprendre avec un gros changement au dernier moment.'),_m('تحسب سكوتو موافقة.','Prendre son silence pour un accord.')], see:['f_overuse','f_listen','f_stress']},
 {id:'f_c', c:'codes', ic:'🔵', t:_m('الملتزم','Le Conforme'), k:'conforme c precis précis detail détail qualite qualité ملتزم دقيق',
  def:_m('هادي ويركّز على الخدمة. يحب الدقّة، القواعد والخدمة النظيفة.','Posé et tourné vers la tâche. Il aime la précision, les règles et le travail bien fait.'),
  why:_m('هو اللي يشدّ الغلطة قبل ما تصير. أما ينجم يتعطّل وهو يلوّج على الكمال.','C’est lui qui attrape l’erreur avant qu’elle arrive. Mais il peut bloquer en cherchant la perfection.'),
  how:[_m('جيبلو وقائع ومصادر.','Apportez des faits et des sources.'),_m('اعطيه الوقت باش يثبّت.','Laissez-lui le temps de vérifier.'),_m('قلّو «يكفي هكا» بحدّ واضح.','Fixez-lui une limite claire de « c’est suffisant ».')],
  ex:_m('«هاو الأرقام متاع الثلاثة أشهر. عندك حتى للخميس باش تثبّت.»','« Voici les chiffres des trois mois. Tu as jusqu’à jeudi pour vérifier. »'),
  err:[_m('تقلّو «ثق فيّ» بلا دليل.','Lui dire « fais-moi confiance » sans preuve.'),_m('تستعجلو وتبدّل القواعد كل مرّة.','Le presser et changer les règles sans arrêt.')], see:['f_overuse','f_decide','f_stress']},
 {id:'f_mix', c:'base', ic:'🎨', t:_m('الشفرة الثانية','Le code secondaire'), k:'mixte melange mélange secondaire deux codes خليط ثانية',
  def:_m('ما فماش شخص 100% شفرة وحدة. أغلب الناس عندهم شفرة قوية وشفرة ثانية تلوّنها.','Personne n’est à 100 % d’un seul code. La plupart ont un code fort et un second qui le colore.'),
  why:_m('تفسّر علاش جوج مهيمنين ما يتشابهوش: واحد ثاني شفرتو مؤثّر، والآخر ملتزم.','Elle explique pourquoi deux Dominants ne se ressemblent pas : l’un est teinté d’Influent, l’autre de Conforme.'),
  how:[_m('شوف الأعمدة في نتيجتك، موش الإسم برك.','Regardez les barres de votre résultat, pas seulement le nom.'),_m('الشفرة الثانية تبان أكثر كي تكون مرتاح.','Le second code se voit surtout quand on est détendu.'),_m('استعمل الإثنين في كلامك مع الشخص.','Utilisez les deux pour parler à la personne.')],
  ex:_m('مهيمن + ملتزم: يحب النتيجة، أما بخطة مكتوبة ومحسوبة.','Dominant + Conforme : veut le résultat, mais avec un plan écrit et chiffré.'),
  err:[_m('نتجاهلو الأعمدة الصغيرة.','Ignorer les petites barres.'),_m('نحسبو الخليط «نتيجة غالطة».','Croire qu’un profil mixte est un « résultat raté ».')], see:['f_disc','f_self']},
 {id:'f_self', c:'base', ic:'🪞', t:_m('نعرف روحي','Se connaître'), k:'moi soi test resultat résultat connaitre connaître روحي نفسي',
  def:_m('أوّل خطوة: تعرف شفرتك، قوّتك ونقطة ضعفك.','Première étape : connaître son code, ses forces et son angle mort.'),
  why:_m('أغلب المشاكل مع الناس تبدا من طريقتنا احنا، موش منهم.','La plupart des frictions commencent par notre propre façon de faire, pas par l’autre.'),
  how:[_m('اقرا نتيجتك واختار جملة وحدة تشبهلك برشا.','Lisez votre résultat et retenez une phrase qui vous ressemble.'),_m('سأل شخص قريب: «هاذي أنا؟»','Demandez à un proche : « c’est moi, ça ? »'),_m('اعمل تست الخدمة باش تشوف الفرق.','Faites le test travail pour voir l’écart.')],
  ex:_m('ملتزم يكتشف إنو يقول «لا» بالأول لكل فكرة جديدة، وولّى يقول «خليني نخمّم».','Un Conforme découvre qu’il dit « non » d’abord à chaque nouvelle idée, et apprend à dire « laisse-moi réfléchir ».'),
  err:[_m('نقراو النتيجة ونسكّرو.','Lire le résultat et fermer l’app.'),_m('نختارو الأجوبة «اللي لازم» موش اللي صحيح.','Répondre ce qu’il « faudrait » au lieu de ce qui est vrai.')], see:['f_overuse','f_work','f_mix']},
 {id:'f_overuse', c:'base', ic:'⚖️', t:_m('القوّة كي تزيد','La force poussée trop loin'), k:'exces excès defaut défaut faiblesse trop قوة زايد',
  def:_m('كل قوّة كي نزيدو فيها تولّي عيب: السرعة تولّي تسرّع، والدقّة تولّي تعطيل.','Toute force poussée trop loin devient un défaut : la rapidité devient précipitation, la précision devient blocage.'),
  why:_m('العيب متاعك أغلب الوقت هو قوّتك في بلاصة غالطة.','Votre défaut est souvent votre force au mauvais endroit.'),
  how:[_m('سمّي قوّتك وعيبها في جملة.','Nommez votre force et son excès en une phrase.'),_m('لاحظ وقتاش تزيد: التعب، الضغط، الاستعجال.','Repérez quand ça déborde : fatigue, pression, urgence.'),_m('حط إشارة صغيرة توقّفك.','Mettez-vous un petit signal d’arrêt.')],
  ex:_m('مؤثّر يحب الناس، أما يوعد الكل وما يوفيش. الحل: ما يوعدش في نفس اللحظة.','Un Influent aime les gens, mais promet à tout le monde et ne tient pas. Solution : ne jamais promettre sur le moment.'),
  err:[_m('نحاولو نقتلو القوّة بالكل.','Vouloir supprimer la force entièrement.'),_m('نشوفو العيب عند الآخرين برك.','Ne voir l’excès que chez les autres.')], see:['f_self','f_stress']},
 {id:'f_work', c:'base', ic:'💼', t:_m('في الخدمة وفي الدار','Au travail et ailleurs'), k:'travail ecart écart adapte adapté masque fatigue خدمة فرق',
  def:_m('ساعات نتصرّفو في الخدمة بطريقة موش طبيعية فينا. الفرق بين الجوج يتقاس بتست الخدمة.','On agit parfois au travail d’une façon qui n’est pas naturelle. Le test travail mesure cet écart.'),
  why:_m('كي الفرق كبير، تعيش ضد طبيعتك ساعات كل نهار، وهذا يتعب.','Quand l’écart est grand, on vit des heures par jour contre sa nature, et ça épuise.'),
  how:[_m('اعمل تست الخدمة في «أنا».','Faites le test travail dans « Moi ».'),_m('كان الفرق فوق 30%، لوّج على مهام تشبهلك.','Au-delà de 30 % d’écart, cherchez des missions qui vous ressemblent.'),_m('خطّط وقت راحة بعد المهام اللي تتعبك.','Prévoyez un temps de récupération après les tâches qui vous coûtent.')],
  ex:_m('ثابت يخدم في البيع بالتلفون: يولّي «مهيمن» 8 ساعات، ويروّح فارغ.','Un Stable au télémarketing devient « Dominant » 8 heures par jour, et rentre vidé.'),
  err:[_m('نحسبو الفرق عيب.','Prendre l’écart pour un défaut.'),_m('ما نسمعوش للتعب حتى نطيحو.','Ignorer la fatigue jusqu’à craquer.')], see:['f_stress','f_self']},
 {id:'f_stress', c:'hard', ic:'🌪️', t:_m('تحت الضغط','Sous pression'), k:'stress pression colere colère fatigue ضغط قلق',
  def:_m('تحت الضغط كل شفرة تتصرّف بطريقة: المهيمن يهجم، المؤثّر يحكي برشا، الثابت يسكت، الملتزم ينتقد.','Sous pression chaque code réagit à sa façon : le Dominant attaque, l’Influent s’agite, le Stable se tait, le Conforme critique.'),
  why:_m('كي تعرف ردّة الفعل، ما تزيدش تشعّل.','Connaître la réaction évite de jeter de l’huile sur le feu.'),
  how:[_m('المهيمن: اعطيه حل، موش لوم.','Dominant : donnez une solution, pas un reproche.'),_m('المؤثّر والثابت: اسمع قبل كل شي.','Influent et Stable : écoutez d’abord.'),_m('الملتزم: اعطيه وقائع ووقت.','Conforme : donnez des faits et du temps.')],
  ex:_m('مرتك ثابتة سكتت نهارين: موش «لاباس»، هي تستنّى تسألها.','Votre épouse Stable se tait depuis deux jours : ce n’est pas « ça va », elle attend que vous demandiez.'),
  err:[_m('نجاوبو الهجوم بالهجوم.','Répondre à l’attaque par l’attaque.'),_m('نحسبو السكوت هدوء.','Prendre le silence pour du calme.')], see:['f_conflict','f_listen','f_overuse']},
 {id:'f_read', c:'read', ic:'⚡', t:_m('نقرا شخص في 30 ثانية','Lire un profil en 30 s'), k:'lire reperer repérer observer deviner 30 secondes نقرا نعرف',
  def:_m('جوج أسئلة برك: يمشي بسرعة ولا بالشوية؟ يركّز على الخدمة ولا على الناس؟','Deux questions seulement : il va vite ou il prend son temps ? Il pense d’abord à la tâche ou aux personnes ?'),
  why:_m('ما تنجمش تعطي تست لكل واحد. أما تنجم تلاحظ.','Vous ne pouvez pas faire passer un test à tout le monde. Mais vous pouvez observer.'),
  how:[_m('اسمع الصوت والسرعة.','Écoutez la voix et le rythme.'),_m('اسمع على شنوّة يحكي: أرقام ولا ناس.','Écoutez de quoi il parle : chiffres ou gens.'),_m('ثبّت بعلامة ثالثة قبل ما تقرّر.','Confirmez avec un troisième signe avant de conclure.')],
  ex:_m('حريف يدخل ويقول «قدّاش وقتاش؟»: سريع + خدمة = مهيمن.','Un client entre et dit « combien et quand ? » : rapide + tâche = Dominant.'),
  err:[_m('نحكمو من أوّل كلمة.','Juger dès le premier mot.'),_m('ننساو إنو المكان يبدّل السلوك.','Oublier que le contexte change le comportement.')], see:['f_cues','f_context']},
 {id:'f_cues', c:'read', ic:'👀', t:_m('العلامات','Les signes'), k:'signes voix mots corps indices علامات صوت',
  def:_m('الصوت، الكلمات والحركة يعطيوك الشفرة. كل شفرة عندها علامات معروفة.','La voix, les mots et le corps trahissent le code. Chaque code a ses signes.'),
  why:_m('العلامة وحدها ما تكفيش، أما ثلاثة مع بعضهم يعطيوك صورة صحيحة.','Un signe seul ne suffit pas, mais trois ensemble donnent une image fiable.'),
  how:[_m('الصوت: قوي، متحمّس، هادي ولا دقيق؟','La voix : forte, enthousiaste, douce ou précise ?'),_m('الكلمات: «توّا»، «تخيّل»، «كيف تحب»، «بالضبط».','Les mots : « maintenant », « imagine », « comme tu veux », « exactement ».'),_m('الحركة: مستعجل، قريب، مرتاح ولا متحفّظ.','Le corps : pressé, proche, posé ou réservé.')],
  ex:_m('زميل يسأل «شنوّة المصدر؟» ويكتب كل شي: علامات الملتزم.','Un collègue demande « quelle source ? » et note tout : signes du Conforme.'),
  err:[_m('نعتمدو على اللبسة والشكل.','Se fier aux vêtements ou à l’apparence.'),_m('نخلطو بين المزاج متاع نهار والشفرة.','Confondre l’humeur du jour et le code.')], see:['f_read','f_context']},
 {id:'f_context', c:'read', ic:'🏠', t:_m('المكان يبدّل','Le contexte change tout'), k:'contexte lieu situation famille travail مكان دار',
  def:_m('نفس الشخص ينجم يكون مهيمن في الخدمة وثابت في الدار. نلاحظو في أكثر من مكان.','La même personne peut être Dominante au travail et Stable à la maison. Observez dans plusieurs lieux.'),
  why:_m('كان تقراه في بلاصة وحدة، تغلط في الشفرة.','Le lire dans un seul lieu, c’est risquer de se tromper de code.'),
  how:[_m('اسأل روحك: وين شفتو؟','Demandez-vous : où l’ai-je vu ?'),_m('الطبيعة تبان كي يكون مرتاح.','La nature se voit quand il est détendu.'),_m('في العلاقة، احكي مع الشفرة اللي تبان في هاك البلاصة.','Dans une relation, parlez au code qui se montre dans ce lieu-là.')],
  ex:_m('مديرك صارم في الاجتماع، أما في القهوة يضحك ويحكي: ينجم يكون مؤثّر في الأصل.','Votre chef est strict en réunion, mais au café il rit et raconte : il est peut-être Influent au fond.'),
  err:[_m('نحكمو من الخدمة برك.','Juger uniquement depuis le travail.'),_m('نحسبو الشخص «يمثّل».','Croire que la personne « joue un rôle ».')], see:['f_work','f_read']},
 {id:'f_flex', c:'read', ic:'💬', t:_m('نحكي بلغتو','Parler sa langue'), k:'adapter parler communication flexibilite flexibilité نحكي لغة',
  def:_m('تبدّل الطريقة (السرعة، الترتيب، الكلمات) باش الرسالة توصل. الفكرة تبقى نفسها.','Changer la forme (rythme, ordre, mots) pour que le message passe. Le fond reste le même.'),
  why:_m('الناس يسمعو اللي يشبهلهم. نفس الطلب ينجم يتقبل ولا يترفض حسب الطريقة.','On écoute ce qui nous ressemble. La même demande peut être acceptée ou refusée selon la forme.'),
  how:[_m('المهيمن: قصير ونتيجة.','Dominant : court et résultat.'),_m('المؤثّر: حماس وناس. الثابت: هدوء وأمان.','Influent : enthousiasme et gens. Stable : calme et sécurité.'),_m('الملتزم: وقائع وترتيب.','Conforme : faits et ordre.')],
  ex:_m('نفس الطلب «نبدّلو الدار»: للملتزم جدول مقارنة، للمؤثّر صورة الصالون الجديد.','Même demande « on déménage » : au Conforme un tableau comparatif, à l’Influent la photo du nouveau salon.'),
  err:[_m('نحسبو التأقلم كذب.','Croire que s’adapter c’est mentir.'),_m('نبدّلو الفكرة موش الطريقة.','Changer le fond au lieu de la forme.')], see:['f_d','f_i','f_s','f_c']},
 {id:'f_listen', c:'read', ic:'👂', t:_m('نسمع بالحق','Écouter vraiment'), k:'ecoute écoute question silence comprendre نسمع',
  def:_m('تسمع باش تفهم، موش باش تجاوب. تعاود بكلامك اللي فهمتو.','Écouter pour comprendre, pas pour répondre. Reformuler ce qu’on a compris.'),
  why:_m('الثابت والمؤثّر يحتاجو يحسّو إنهم مسموعين قبل ما يقبلو أي حل.','Le Stable et l’Influent ont besoin de se sentir entendus avant d’accepter une solution.'),
  how:[_m('سكّر التلفون وشوف في عينيه.','Posez le téléphone et regardez-le.'),_m('قول: «كان فهمتك صحيح، …»','Dites : « Si je comprends bien, … »'),_m('ما تعطيش حل قبل ما يكمّل.','Ne proposez pas de solution avant qu’il ait fini.')],
  ex:_m('ولدك يقلّك «المعلّمة ما تحبنيش». قبل ما تدافع على المعلّمة: «حسّيت روحك مظلوم؟»','Votre fils dit « la maîtresse ne m’aime pas ». Avant de défendre la maîtresse : « Tu t’es senti injustement traité ? »'),
  err:[_m('نحضّرو الجواب وهو يحكي.','Préparer sa réponse pendant qu’il parle.'),_m('نصغّرو الإحساس: «موش حاجة».','Minimiser : « c’est rien ».')], see:['f_stress','f_conflict']},
 {id:'f_mp', c:'mp', ic:'🔑', t:_m('المفاتيح (الميتا-برامج)','Les clés (méta-programmes)'), k:'meta programmes cles clés filtre motivation مفاتيح ميتا',
  def:_m('فلاتر صغيرة في الراس تقول كيفاش الشخص يتحرّك: لقدّام ولا باش يهرب، الصورة الكبيرة ولا التفاصيل، يثق في روحو ولا في الآخرين.','De petits filtres qui disent comment une personne se motive : vers un but ou loin d’un problème, vue d’ensemble ou détails, avis intérieur ou extérieur.'),
  why:_m('الشفرة تقول كيفاش يتصرّف، والمفتاح يقول شنوّة يحرّكو. الجوج مع بعضهم أقوى.','Le code dit comment il agit, la clé dit ce qui le fait bouger. Ensemble c’est plus fort.'),
  how:[_m('اسمع الكلمات اللي يعاودها.','Écoutez les mots qu’il répète.'),_m('اختار مفتاح واحد في المرة.','Travaillez une clé à la fois.'),_m('استعمل الجمل الجاهزة في صفحة الشخص.','Utilisez les phrases prêtes dans la fiche de la personne.')],
  ex:_m('«ما نحبش نتعب كيما بابا» = يهرب من مشكل. «نحب نولّي مدير» = يمشي لهدف.','« Je ne veux pas finir épuisé comme mon père » = fuit un problème. « Je veux devenir directeur » = va vers un but.'),
  err:[_m('نخلطو بين المفتاح والشفرة.','Confondre la clé et le code.'),_m('نحسبو مفتاح «خير» من مفتاح.','Croire qu’une clé vaut mieux que l’autre.')], see:['f_dir','f_scope','f_ref']},
 {id:'f_dir', c:'mp', ic:'🎯', t:_m('هدف ولا هروب','Vers ou loin de'), k:'direction but probleme problème eviter éviter motivation هدف هروب',
  def:_m('فما اللي يتحرّك باش يوصل لحاجة، وفما اللي يتحرّك باش يتجنّب مشكل.','Certains bougent pour atteindre quelque chose, d’autres pour éviter un problème.'),
  why:_m('كي تحكي «هدف» لواحد «هروب»، ما يحسّش بالخطر وما يتحرّكش.','Parler « but » à quelqu’un qui fonctionne « loin de » ne le fait pas bouger.'),
  how:[_m('اسأل: «علاش هذا مهم ليك؟» واسمع.','Demandez « pourquoi c’est important pour toi ? » et écoutez.'),_m('هدف: «تخيّل كي توصل…»','But : « Imagine quand tu y seras… »'),_m('هروب: «هكا ما يصيرش…»','Loin de : « Comme ça, plus de… »')],
  ex:_m('للولد «هروب»: «كان تراجع توّا، ما تتقلقش نهار الامتحان».','Pour un enfant « loin de » : « Si tu révises maintenant, pas de stress le jour de l’examen. »'),
  err:[_m('نستعملو كان الطريقة اللي تحرّكنا احنا.','N’utiliser que ce qui nous motive nous.'),_m('نحسبو «الهروب» سلبي.','Croire que « loin de » est négatif.')], see:['f_mp','f_motiv']},
 {id:'f_scope', c:'mp', ic:'🔭', t:_m('الصورة الكبيرة ولا التفاصيل','Global ou détail'), k:'global detail détail vue ensemble precis précis صورة تفاصيل',
  def:_m('فما اللي يحب يشوف الفكرة الكبيرة، وفما اللي يحب الخطوات بالواحدة.','Certains veulent l’idée générale, d’autres les étapes une par une.'),
  why:_m('التفاصيل لواحد «عام» تقلّقو، والفكرة العامة لواحد «تفاصيل» تخوّفو.','Des détails à un « global » l’ennuient, une idée vague à un « détail » l’inquiète.'),
  how:[_m('عام: جملة وحدة على الهدف.','Global : une phrase sur l’objectif.'),_m('تفاصيل: خطوات مرقّمة.','Détail : des étapes numérotées.'),_m('ما تعرفش؟ إبدا عام ومن بعد اسأل «نزيد التفاصيل؟»','Vous ne savez pas ? Commencez global puis demandez « je détaille ? »')],
  ex:_m('«الويكاند هذا نرتاحو» لمرتك «عام». و«السبت الصباح السوق، العشية البحر» لراجلك «تفاصيل».','« Ce week-end on se repose » pour l’épouse « global ». « Samedi matin marché, après-midi plage » pour le mari « détail ».'),
  err:[_m('نغرقو الشخص «العام» في التفاصيل.','Noyer le « global » sous les détails.'),_m('نعطيو «للتفاصيل» فكرة بلا خطة.','Donner au « détail » une idée sans plan.')], see:['f_mp','f_c']},
 {id:'f_ref', c:'mp', ic:'🧲', t:_m('رأيو ولا رأي الناس','Avis intérieur ou extérieur'), k:'reference référence interne externe avis confiance رأي ناس',
  def:_m('فما اللي يعرف وحدو إذا خدم باهي، وفما اللي يحتاج رأي الآخرين باش يتأكّد.','Certains savent seuls s’ils ont bien fait, d’autres ont besoin de l’avis des autres.'),
  why:_m('المدح ما يحرّكش «الداخلي»، والصمت يقتل «الخارجي».','Les compliments ne motivent pas un « intérieur », le silence éteint un « extérieur ».'),
  how:[_m('داخلي: «إنت شنوّة تحس؟»','Intérieur : « Toi, tu en penses quoi ? »'),_m('خارجي: «الحريف قال إنو…»','Extérieur : « Le client a dit que… »'),_m('للخارجي، قول الباهي بالكلمة، موش في راسك.','Pour l’extérieur, dites le positif à voix haute.')],
  ex:_m('موظف «خارجي» خدم مليح وما سمعش حتى كلمة: الشهر الجاي يطيح المستوى.','Un employé « extérieur » a bien travaillé sans un mot de retour : le mois suivant il décroche.'),
  err:[_m('نفرضو رأينا على «الداخلي».','Imposer son avis à un « intérieur ».'),_m('نحسبو «الخارجي» ضعيف.','Croire que l’« extérieur » est faible.')], see:['f_mp','f_feedback']},
 {id:'f_motiv', c:'mp', ic:'🔥', t:_m('شنوّة يحرّكو؟','Ce qui le motive'), k:'motivation envie encourager pousser تحفيز يحرك',
  def:_m('كل شفرة يحرّكها حاجة: المهيمن التحدّي، المؤثّر الاعتراف، الثابت الأمان، الملتزم الجودة.','Chaque code a son moteur : le Dominant le défi, l’Influent la reconnaissance, le Stable la sécurité, le Conforme la qualité.'),
  why:_m('كي تعطي الشخص الحاجة اللي يستنّاها، يعطيك أكثر بلا ما تطلب.','Donner à quelqu’un ce qu’il attend, c’est obtenir plus sans demander.'),
  how:[_m('المهيمن: هدف صعيب وحرّية.','Dominant : un objectif ambitieux et de la liberté.'),_m('المؤثّر: شكر قدّام الناس. الثابت: استقرار ووعد واضح.','Influent : un merci en public. Stable : stabilité et promesse claire.'),_m('الملتزم: وقت ومعايير واضحة.','Conforme : du temps et des critères clairs.')],
  ex:_m('ثابت في الفريق ما يحبش «تحدّي الشهر». يحب يعرف إنو بلاصتو مضمونة.','Un Stable dans l’équipe n’aime pas le « défi du mois ». Il veut savoir que sa place est sûre.'),
  err:[_m('نحفّزو الكل بنفس الطريقة.','Motiver tout le monde pareil.'),_m('نحسبو الفلوس هي كل شي.','Croire que l’argent fait tout.')], see:['f_dir','f_ref','f_team']},
 {id:'f_couple', c:'rel', ic:'💞', t:_m('في الزوج','En couple'), k:'couple mari femme epoux époux epouse épouse مرا راجل زوج',
  def:_m('أغلب الخلافات في الزوج موش على الموضوع، على الطريقة: واحد سريع وواحد هادي، واحد خدمة وواحد ناس.','La plupart des disputes de couple ne portent pas sur le sujet, mais sur la façon : l’un rapide l’autre posé, l’un tâche l’autre personnes.'),
  why:_m('كي تفهم الفرق، تولّي تشوفو تكامل موش هجوم.','Comprendre la différence la transforme en complémentarité, pas en attaque.'),
  how:[_m('سمّيو الفرق مع بعضكم: «انت سريع وأنا هادي».','Nommez la différence ensemble : « toi rapide, moi posé ».'),_m('قسمو الأدوار حسب القوّة.','Répartissez les rôles selon les forces.'),_m('استعمل «كيفاش نبدّل» في صفحة الشريك.','Utilisez « Comment bonifier » dans sa fiche.')],
  ex:_m('هي مؤثّرة تحب تخرج، هو ملتزم يحب يخطّط: يخرجو، أما بموعد مقرّر من قبل.','Elle, Influente, aime sortir ; lui, Conforme, aime planifier : ils sortent, mais à une date fixée à l’avance.'),
  err:[_m('نحاولو نبدّلو الشريك.','Vouloir changer son partenaire.'),_m('نحلّو المشاكل الكبار في وقت التعب.','Régler les gros sujets quand on est fatigué.')], see:['f_conflict','f_bonif','f_listen']},
 {id:'f_child', c:'rel', ic:'🧸', t:_m('مع الصغار','Avec les enfants'), k:'enfant enfants fils fille education éducation صغير ولد بنت',
  def:_m('الصغير عندو شفرة من بكري. الطريقة اللي تنجح مع خوه ما تنجحش معاه بالضرورة.','L’enfant a un code dès tôt. Ce qui marche avec son frère ne marche pas forcément avec lui.'),
  why:_m('كي نربّيو الكل بنفس الطريقة، واحد يرتاح والآخر يتعب.','Élever tous les enfants pareil, c’est en épanouir un et en épuiser un autre.'),
  how:[_m('الصغير المهيمن: اختيارات وتحدّيات.','Enfant Dominant : des choix et des défis.'),_m('المؤثّر: لعب وتشجيع. الثابت: روتين وحنان.','Influent : du jeu et des encouragements. Stable : routine et tendresse.'),_m('الملتزم: قواعد واضحة وأجوبة على «علاش».','Conforme : des règles claires et des réponses aux « pourquoi ».')],
  ex:_m('«شنوّة تحب: تعمل الواجب قبل العشاء ولا بعدو؟» يخدم مع الصغير المهيمن خير من «أمشي اعمل الواجب».','« Tu préfères faire tes devoirs avant ou après le dîner ? » marche mieux avec l’enfant Dominant que « va faire tes devoirs ».'),
  err:[_m('نقارنو بين الأخوة.','Comparer les frères et sœurs.'),_m('نحسبو الطبيعة «قلّة تربية».','Prendre sa nature pour de la mauvaise éducation.')], see:['f_power','f_bonif','f_listen']},
 {id:'f_team', c:'rel', ic:'👥', t:_m('في الفريق','En équipe'), k:'equipe équipe collegue collègue groupe فريق زملاء',
  def:_m('الفريق الباهي فيه الشفرات الكل. كان ينقص وحدة، تبان نقطة عمياء.','Une bonne équipe a tous les codes. S’il en manque un, un angle mort apparaît.'),
  why:_m('فريق كلو مهيمنين يتعارك، وكلو ثابتين ما يتحرّكش.','Une équipe de Dominants se dispute, une équipe de Stables n’avance pas.'),
  how:[_m('شوف خريطة الفريق في باب الخدمة.','Regardez la carte de l’équipe dans la porte Travail.'),_m('عطي لكل واحد دور يشبهلو.','Donnez à chacun un rôle qui lui ressemble.'),_m('الشفرة الناقصة: خذ دورها بوعي ولا جيب شخص.','Le code manquant : jouez-le consciemment ou recrutez-le.')],
  ex:_m('فريق بلا ملتزم: أفكار برشا وأخطاء برشا. الحل: واحد يثبّت قبل كل تسليم.','Équipe sans Conforme : plein d’idées, plein d’erreurs. Solution : quelqu’un vérifie avant chaque livraison.'),
  err:[_m('نوظّفو ناس يشبهولنا برك.','Recruter seulement des gens qui nous ressemblent.'),_m('نحطّو الثابت في دور صدامي.','Mettre le Stable dans un rôle conflictuel.')], see:['f_motiv','f_boss','f_feedback']},
 {id:'f_boss', c:'rel', ic:'🧑‍💼', t:_m('مع المدير','Avec son chef'), k:'chef patron manager superieur supérieur directeur مدير شاف',
  def:_m('ما تنجمش تبدّل مديرك، أما تنجم تبدّل كيفاش تحكي معاه.','Vous ne changerez pas votre chef, mais vous pouvez changer votre façon de lui parler.'),
  why:_m('نفس الاقتراح يتقبل ولا يترفض حسب الطريقة اللي توصّلو بيها.','La même proposition est acceptée ou refusée selon la façon de la présenter.'),
  how:[_m('اعرف شفرتو من الاجتماعات والميساجات.','Repérez son code dans les réunions et les messages.'),_m('حضّر طلبك بلغتو (نتيجة، ناس، أمان، أرقام).','Préparez votre demande dans sa langue (résultat, gens, sécurité, chiffres).'),_m('اختار الوقت: موش وهو مضغوط.','Choisissez le moment : pas quand il est sous pression.')],
  ex:_m('مدير ملتزم: ما تقلّوش «عندي فكرة باهية». جيب ورقة فيها الكلفة والمخاطر.','Chef Conforme : ne dites pas « j’ai une super idée ». Apportez une page avec coût et risques.'),
  err:[_m('نحكيو معاه كيما نحبو نسمعو احنا.','Lui parler comme on aimerait qu’on nous parle.'),_m('نشكيو منو للزملاء بلاصة ما نحكيو معاه.','Se plaindre aux collègues au lieu de lui parler.')], see:['f_power','f_flex','f_feedback']},
 {id:'f_feedback', c:'rel', ic:'📝', t:_m('نقولو الملاحظة','Faire un retour'), k:'feedback retour critique remarque reproche ملاحظة نقد',
  def:_m('ملاحظة باهية تحكي على فعل واضح، موش على الشخص، وتنتهي بخطوة.','Un bon retour parle d’un fait précis, pas de la personne, et finit par une action.'),
  why:_m('الملاحظة الغالطة تجرح وما تبدّل شي. الصحيحة تبدّل في دقيقة.','Un retour mal fait blesse sans rien changer. Un bon retour change les choses en une minute.'),
  how:[_m('الفعل: «البارح الرابور جا مأخّر».','Le fait : « Hier le rapport est arrivé en retard. »'),_m('الأثر: «الحريف استنّى».','L’effet : « Le client a attendu. »'),_m('الخطوة: «المرّة الجاية قلّي قبل».','L’action : « La prochaine fois, préviens-moi avant. »')],
  ex:_m('للمؤثّر: إبدا بحاجة باهية. للمهيمن: مباشرة. للثابت: في السر. للملتزم: بالوقائع.','À l’Influent : commencez par un point positif. Au Dominant : direct. Au Stable : en privé. Au Conforme : avec les faits.'),
  err:[_m('«انت ديما…» و«انت عمرك ما…»','« Tu es toujours… » et « tu ne fais jamais… »'),_m('نقولوها قدّام الناس.','Le faire devant les autres.')], see:['f_ref','f_conflict','f_team']},
 {id:'f_decide', c:'rel', ic:'🗳️', t:_m('نقرّرو مع بعض','Décider ensemble'), k:'decision décision choisir choix قرار نختار',
  def:_m('كل شفرة تقرّر بسرعة مختلفة: المهيمن في دقيقة، الملتزم بعد ما يثبّت، الثابت كي يرتاح، المؤثّر كي يحس.','Chaque code décide à sa vitesse : le Dominant en une minute, le Conforme après vérification, le Stable une fois rassuré, l’Influent au ressenti.'),
  why:_m('كي تستعجل واحد هادي، يقول «إيه» ومن بعد ما يعملش.','Presser un posé, c’est obtenir un « oui » qui ne sera pas suivi.'),
  how:[_m('قول من الأوّل وقتاش لازم القرار.','Annoncez dès le départ quand la décision doit tomber.'),_m('للهاديين: ابعث المعلومة قبل.','Aux posés : envoyez l’info à l’avance.'),_m('للسريعين: جوج اختيارات واضحة.','Aux rapides : deux options claires.')],
  ex:_m('«نختارو المدرسة يوم الأحد. هاو الثلاثة اختيارات، خوذ وقتك حتى السبت.»','« On choisit l’école dimanche. Voici les trois options, prends ton temps jusqu’à samedi. »'),
  err:[_m('نطلبو القرار في نفس الجلسة اللي نعطيو فيها المعلومة.','Exiger la décision dans la même réunion que l’info.'),_m('نحسبو السكوت «إيه».','Prendre le silence pour un oui.')], see:['f_c','f_s','f_team']},
 {id:'f_power', c:'hard', ic:'⬆️', t:_m('الفوق والتحت','Le rapport de place'), k:'pouvoir hierarchie hiérarchie parent chef subordonne subordonné فوق تحت سلطة',
  def:_m('الكلام يتبدّل حسب البلاصة: مع مديرك، مع اللي يخدم تحتك، مع صغيرك، مع شريكك.','On ne parle pas pareil selon la place : à son chef, à son subordonné, à son enfant, à son partenaire.'),
  why:_m('اللي فوق عندو المسؤولية يبدا هو بالتأقلم، خاطر الآخر ما يتجرّاش.','Celui qui a l’autorité doit s’adapter le premier, parce que l’autre n’ose pas.'),
  how:[_m('كي تكون فوق: إبدا بالسمع وقلّل الأوامر.','En position haute : écoutez d’abord, donnez moins d’ordres.'),_m('كي تكون تحت: جيب حل موش مشكل.','En position basse : arrivez avec une solution, pas un problème.'),_m('مع الشريك: ما فماش فوق ولا تحت.','Avec le partenaire : il n’y a ni haut ni bas.')],
  ex:_m('مع موظّف ثابت: ما يقلّكش «لا» حتى كان مقلّق. سألو انت.','Avec un employé Stable : il ne vous dira pas « non » même s’il n’est pas d’accord. C’est à vous de demander.'),
  err:[_m('نستعملو البلاصة باش نسكّتو الآخر.','Utiliser sa position pour faire taire l’autre.'),_m('نحسبو الطاعة موافقة.','Prendre l’obéissance pour de l’adhésion.')], see:['f_boss','f_child','f_conflict']},
 {id:'f_conflict', c:'hard', ic:'⚡', t:_m('الخلاف','Le conflit'), k:'conflit dispute probleme problème tension clash خلاف مشكل',
  def:_m('أغلب الخلافات بين شفرات مختلفة: سريع ضد هادي، خدمة ضد ناس. كل واحد يحسب الآخر غالط.','La plupart des conflits opposent des codes différents : rapide contre posé, tâche contre personnes. Chacun croit que l’autre a tort.'),
  why:_m('كي تسمّي الفرق، الخلاف يولّي على الطريقة موش على الشخص.','Nommer la différence déplace le conflit de la personne vers la façon de faire.'),
  how:[_m('برّد قبل: ما تحكيش في السخانة.','Refroidissez : ne parlez pas à chaud.'),_m('قول اللي تحس بلا لوم: «أنا تقلّقت كي…»','Dites ce que vous ressentez sans accuser : « Je me suis senti… quand… »'),_m('اختار خطوة وحدة صغيرة للجوج.','Choisissez une seule petite action pour les deux.')],
  ex:_m('مهيمن ضد ثابت في الدار: هو يقرّر وحدو، هي تسكت. الحل: يسألها قبل كل قرار كبير.','Dominant contre Stable à la maison : il décide seul, elle se tait. Solution : il lui demande avant chaque grosse décision.'),
  err:[_m('نربحو الحجّة ونخسرو العلاقة.','Gagner la discussion et perdre la relation.'),_m('نجيبو مشاكل قديمة في نفس الوقت.','Ressortir tous les vieux griefs en même temps.')], see:['f_bonif','f_stress','f_listen']},
 {id:'f_bonif', c:'hard', ic:'🌱', t:_m('كيفاش نبدّل العلاقة','Bonifier une relation'), k:'bonifier ameliorer améliorer relation rituel reparer réparer نبدل نحسن',
  def:_m('العلاقة تتحسّن بخطوات صغيرة متكرّرة، موش بحديث كبير مرّة وحدة.','Une relation s’améliore par de petits gestes répétés, pas par une grande discussion unique.'),
  why:_m('الشفرة تقولك أنهو خطوة صغيرة توصل أكثر للشخص هذا بالذات.','Le code vous dit quel petit geste touche le plus cette personne-là.'),
  how:[_m('افتح صفحة الشخص واضغط «كيفاش نبدّل».','Ouvrez la fiche de la personne et appuyez sur « Comment bonifier ».'),_m('كان فما مشكل، اختار «عندي مشكل معاه».','En cas de problème, choisissez « J’ai un problème avec lui ».'),_m('اختار خطوة وحدة وعاودها أسبوعين.','Choisissez un geste et répétez-le deux semaines.')],
  ex:_m('مع شريك ملتزم: كل خميس عشرة دقايق على الحسابات بالهدوء. بعد شهر، الخلافات على الفلوس نقصت.','Avec un partenaire Conforme : dix minutes de comptes au calme chaque jeudi. Un mois après, moins de disputes d’argent.'),
  err:[_m('نبدّلو عشرة حاجات مع بعض.','Changer dix choses à la fois.'),_m('نستنّاو النتيجة من أوّل نهار.','Attendre un résultat dès le premier jour.')], see:['f_conflict','f_couple','f_child']},
 {id:'f_limits', c:'base', ic:'🧩', t:_m('حدود النموذج','Les limites du modèle'), k:'limites ethique éthique etiquette étiquette respect حدود',
  def:_m('DISC يوصف السلوك، موش القيمة ولا الذكاء ولا الأخلاق. وما يعوّضش الطبيب ولا المختص.','Le DISC décrit le comportement, pas la valeur, l’intelligence ou la morale. Il ne remplace ni un médecin ni un spécialiste.'),
  why:_m('كي نستعملوه باش نحكمو على الناس، نخسرو ثقتهم.','S’en servir pour juger les gens, c’est perdre leur confiance.'),
  how:[_m('قول «يتصرّف كيما…» موش «هو…»','Dites « il agit comme… » plutôt que « il est… ».'),_m('ما تفرضش النتيجة على حد.','N’imposez le résultat à personne.'),_m('كي تشك، اسأل الشخص بروحو.','En cas de doute, demandez à la personne elle-même.')],
  ex:_m('«انت ملتزم، يعني ممل»: غلطة. «تحب الدقّة، نحتاجك في الحسابات»: صحيح.','« Tu es Conforme, donc ennuyeux » : faux. « Tu aimes la précision, on a besoin de toi pour les comptes » : juste.'),
  err:[_m('نستعملو الشفرة كعذر: «أنا هكا».','Utiliser son code comme excuse : « je suis comme ça ».'),_m('نشخّصو مشاكل نفسية بالتست.','Diagnostiquer des troubles avec le test.')], see:['f_disc','f_mix']}
];
function encById(id){ for(var i=0;i<ENC.length;i++) if(ENC[i].id===id) return ENC[i]; return null; }

/* ---- progress: sn5_learn = {done:{m1:score,...}} ---- */
function learnSt(){ var o=store.get('learn',null); if(!o||!o.done) o={done:{}}; return o; }
function learnSave(o){ store.set('learn',o); }
function modOpen(i){ return i===0 || learnSt().done[LEARN[i-1].id]!==undefined; }
function learnCount(){ var d=learnSt().done; return LEARN.filter(function(m){ return d[m.id]!==undefined; }).length; }
function lu(k){ return t(LEARN_UI[k]); }

function scrLearn(c){
  var tab=c.tab||'path', h='<div class="stack fade-up"><div class="cta lrn-hero">'+(S.me?'<span class="lrn-av avbox t-'+S.me.t+'">'+myAv()+'</span>':'')+'<h2>📒 '+lu('title')+'</h2><p>'+lu('sub')+'</p>'+
    '<div class="lbar"><i style="width:'+Math.round(learnCount()/LEARN.length*100)+'%"></i></div><span class="small" dir="ltr">'+learnCount()+' / '+LEARN.length+'</span></div>'+
    (tab==='path'?coachLearn():'')+'<div class="seg"><button class="'+(tab==='path'?'on':'')+'" data-act="ltab" data-v="path">🧭 '+lu('path')+'</button><button class="'+(tab==='enc'?'on':'')+'" data-act="ltab" data-v="enc">📚 '+lu('enc')+'</button></div>';
  if(tab==='path'){
    var d=learnSt().done;
    h+=LEARN.map(function(m,i){ var open=modOpen(i), done=d[m.id]!==undefined;
      return '<button class="lmod'+(open?'':' locked')+(done?' done':'')+'" data-act="'+(open?'lmod':'lnone')+'" data-v="'+i+'"><span class="ln">'+(done?'✓':open?m.icon:'🔒')+'</span><span class="tx"><b>'+(i+1)+'. '+t(m.t)+'</b><small>'+(open?t(m.goal):lu('lock').replace('🔒 ',''))+'</small></span>'+(open?svg('arr','flipx'):'')+'</button>'; }).join('');
    if(learnCount()===LEARN.length) h+=badgeCard();
  } else {
    h+='<div class="field"><input id="encq" type="search" autocomplete="off" placeholder="'+esc(lu('search'))+'" value="'+esc(S.encq||'')+'"></div><div id="encres">'+encList(S.encq||'')+'</div>';
  }
  return h+'</div>';
}
function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْ]/g,''); }
function encList(q){
  var nq=norm(q).trim(), rows=function(f){ return '<button class="mrow" data-act="fiche" data-v="'+f.id+'"><span class="em">'+f.ic+'</span><span class="tx"><b>'+t(f.t)+'</b><small>'+esc(t(f.def)).slice(0,70)+'…</small></span>'+svg('arr','flipx')+'</button>'; };
  if(nq){ var hit=ENC.filter(function(f){ return norm(f.k+' '+f.t.ar+' '+f.t.fr+' '+f.def.ar+' '+f.def.fr).indexOf(nq)>=0; });
    return hit.length?'<div class="card" style="gap:0">'+hit.map(rows).join('')+'</div>':'<p class="small muted">'+lu('none')+'</p>'; }
  return ENC_CAT.map(function(cat){ var fs=ENC.filter(function(f){ return f.c===cat.id; });
    return '<div class="q-title">'+cat.ic+' '+t(cat.t)+' <span class="small muted">'+fs.length+'</span></div><div class="card" style="gap:0">'+fs.map(rows).join('')+'</div>'; }).join('');
}
function scrFiche(c){ var f=encById(c.id); if(!f) return '';
  return '<div class="stack fade-up"><div class="card"><div class="sec-h"><span class="em">'+f.ic+'</span>'+t(f.t)+'</div><p><b>'+lu('def')+' :</b> '+t(f.def)+'</p></div>'+
   '<div class="card">'+secH('💡',lu('why'))+'<p>'+t(f.why)+'</p></div>'+
   '<div class="card">'+secH('🛠️',lu('how'))+'<ol class="lsteps">'+f.how.map(function(x){ return '<li>'+t(x)+'</li>'; }).join('')+'</ol></div>'+
   '<div class="note">🇹🇳 <b>'+lu('fex')+' :</b> '+t(f.ex)+'</div>'+
   '<div class="card">'+secH('⚠️',lu('err'))+list(f.err)+'</div>'+
   (f.see&&f.see.length?'<div class="q-title">'+lu('also')+'</div><div class="chips">'+f.see.map(function(id){ var g=encById(id); return g?'<button class="chipb" data-act="fiche" data-v="'+id+'">'+g.ic+' '+t(g.t)+'</button>':''; }).join('')+'</div>':'')+'</div>';
}
function scrMod(c){ var i=+c.i, m=LEARN[i], q=c.q||{}, d=learnSt().done;
  var quiz=m.quiz.map(function(z,qi){ var ch=q.a?q.a[qi]:undefined, chk=q.checked;
    return '<div class="lq"><p><b>'+(qi+1)+'.</b> '+t(z.q)+'</p><div class="lopts">'+z.o.map(function(o,oi){ var cls=''; if(ch===oi) cls=' on'; if(chk){ if(oi===z.a) cls=' ok'; else if(ch===oi) cls=' ko'; }
      return '<button class="lopt'+cls+'" data-act="lans" data-v="'+qi+':'+oi+'"'+(chk?' disabled':'')+'>'+t(o)+'</button>'; }).join('')+'</div>'+
      (chk?'<p class="small '+(ch===z.a?'lgood':'lbad')+'">'+(ch===z.a?lu('right'):lu('wrong'))+' '+t(z.e)+'</p>':'')+'</div>'; }).join('');
  var all=q.a&&m.quiz.every(function(z,qi){ return q.a[qi]!==undefined; }), score=q.checked?m.quiz.filter(function(z,qi){ return q.a[qi]===z.a; }).length:0;
  var res='';
  if(q.checked){ var pass=score>=2; res='<div class="gapbox '+(pass?'g-gap_lo':'g-gap_hi')+'"><b>'+score+' / 3</b><span>'+(pass?lu('pass'):lu('fail'))+'</span></div>'+
      (pass?(i<LEARN.length-1?'<button class="btn block gold" data-act="lmod" data-v="'+(i+1)+'">'+lu('next')+' →</button>':'<button class="btn block gold" data-act="lfin">'+lu('badge')+'</button>'):'<button class="btn block ghost" data-act="lretry">↻ '+lu('retry')+'</button>'); }
  else res='<button class="btn block" data-act="lcheck"'+(all?'':' disabled')+'>'+lu('check')+'</button>';
  return '<div class="stack fade-up"><div class="cta lrn-hero"><span class="small"><span dir="ltr">'+(i+1)+' / '+LEARN.length+'</span>'+(d[m.id]!==undefined?' · '+lu('done'):'')+'</span><h2>'+m.icon+' '+t(m.t)+'</h2><p><b>'+lu('goal')+'</b> '+t(m.goal)+'</p></div>'+
   '<div class="card">'+'<div class="sec-h">'+lu('idea')+'</div>'+m.idea.map(function(p){ return '<p>'+t(p)+'</p>'; }).join('')+'</div>'+
   '<div class="note">'+lu('ex')+'<br>'+t(m.ex)+'</div>'+
   '<div class="card">'+'<div class="sec-h">'+lu('quiz')+'</div>'+quiz+res+'</div>'+
   '<div class="card t-S">'+'<div class="sec-h">'+lu('step')+'</div>'+'<p>'+t(m.step)+'</p></div>'+
   '<div class="q-title">'+lu('see')+'</div><div class="chips">'+m.see.map(function(id){ var g=encById(id); return g?'<button class="chipb" data-act="fiche" data-v="'+id+'">'+g.ic+' '+t(g.t)+'</button>':''; }).join('')+'</div></div>';
}
function badgeCard(){ return '<div class="card lbadge"><div class="big">🏅</div><h3>'+lu('badge')+'</h3><p class="small muted">'+lu('badge_d')+'</p><button class="btn block wa" data-act="lwa">'+lu('wa')+'</button></div>'; }
function learnTitle(c){ return c.s==='learn'?lu('title'): c.s==='lmod'?t(LEARN[+c.i].t): c.s==='fiche'?(encById(c.id)?t(encById(c.id).t):''):''; }
/* returns true when handled (caller then renders) */
function learnAct(act,v,c){
  switch(act){
    case 'ltab': c.tab=v; return true;
    case 'lnone': toast(lu('lock')); return true;
    case 'lmod': if(c.s==='lmod'){ S.stack.pop(); } go('lmod',{i:+v,q:{a:{}}}); return 'nav';
    case 'fiche': go('fiche',{id:v}); return 'nav';
    case 'lans': if(c.q.checked) return true; var p=v.split(':'); c.q.a[+p[0]]=+p[1]; return true;
    case 'lcheck': { var m=LEARN[+c.i]; c.q.checked=true; var sc=m.quiz.filter(function(z,qi){ return c.q.a[qi]===z.a; }).length;
      if(sc>=2){ var o=learnSt(); o.done[m.id]=Math.max(sc,o.done[m.id]||0); learnSave(o); fb('ok'); } return true; }
    case 'lretry': c.q={a:{}}; return true;
    case 'lfin': S.stack=[{s:'home'},{s:'learn',tab:'path'}]; S.dir='fwd'; return true;
    case 'lwa': { var d=learnSt().done, ks=Object.keys(d), avg=ks.length?Math.round(ks.reduce(function(s,k){ return s+d[k]; },0)/(ks.length*3)*100):0;
      var msg=lu('wa_msg').replace('%n',ks.length).replace('%s',avg).replace('%t',S.me?tn(S.me.t).replace(/<[^>]+>/g,''):'—');
      window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank'); return 'nav'; }
  }
  return false;
}
document.addEventListener('input',function(e){ if(e.target&&e.target.id==='encq'){ S.encq=e.target.value; var r=document.getElementById('encres'); if(r) r.innerHTML=encList(S.encq); } });
