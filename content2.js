/* شفرة الناس v3: adaptation matrix, pro situations (sales + team lead), message templates. */

/* FLEX[me][other]: what I change in myself, where we clash, a first sentence. */
var FLEX = {
 D:{
  D:{adapt:L('اختار معاه المعارك. قسّمو المسؤوليات بالوضوح: كل واحد يقرر في جهتو.','Choisissez vos combats. Partagez clairement les responsabilités : chacun décide dans son domaine.'),
     clash:L('زوز يحبو يقررو: الحديث يولّي صراع على شكون عندو الحق.','Deux décideurs : la discussion tourne au bras de fer.'),
     open:L('نحب نوصلو لنتيجة. شنوة اللي تقرر فيه إنت، وشنوة اللي نقرر فيه أنا؟','On veut un résultat. Qu’est-ce que tu décides, et qu’est-ce que je décide ?')},
  I:{adapt:L('خلّي وقت للحديث والضحك قبل ما تدخلو في الموضوع. اعطيه الكلمة واعترف بأفكارو قدام الناس.','Laissez du temps pour échanger avant d’attaquer. Donnez-lui la parole et reconnaissez ses idées en public.'),
     clash:L('إنت تحب تمشي ديراكت، هو يحب يحكي ويتحمّس. يحس إنك باردة وإنت تحس إنو يضيّع الوقت.','Vous allez droit au but, il veut échanger. Il vous trouve froid, vous le trouvez dispersé.'),
     open:L('عندي فكرة نحب نسمع رأيك فيها، إنت تعرف كيفاش تحمّس الناس.','J’ai une idée et je veux ton avis : tu sais embarquer les gens.')},
  S:{adapt:L('نقّص السرعة. اعلمو بكري بأي تبديل، واسألو رأيو واستنى الجواب، ما تجاوبش في بلاصتو.','Ralentissez. Prévenez tôt de tout changement, demandez son avis et attendez la réponse.'),
     clash:L('إنت تدفع، هو يحس بالضغط ويسكت. السكات موش موافقة.','Vous poussez, il se sent pressé et se tait. Son silence n’est pas un accord.'),
     open:L('عندي حاجة نحب نحكيو فيها على راحتنا. ما فماش استعجال، شنوة رأيك؟','J’ai un sujet à voir avec toi, sans urgence. Qu’en penses-tu ?')},
  C:{adapt:L('حضّر الأرقام والأدلة قبل. اعطيه وقت باش يراجع، وما تطلبش منو يقرر في الحين.','Préparez chiffres et preuves. Laissez-lui le temps de vérifier, ne lui demandez pas de trancher sur-le-champ.'),
     clash:L('إنت تحب تقرر طول، هو يحب يتثبت. تحسو بطيء، ويحسك متهوّر.','Vous voulez trancher vite, il veut vérifier. Il vous trouve impulsif, vous le trouvez lent.'),
     open:L('هاو الأرقام اللي عندي. تراجعهم وتقلّي غدوة شنوة اللي ناقص؟','Voici mes chiffres. Tu les regardes et tu me dis demain ce qui manque ?')}
 },
 I:{
  D:{adapt:L('ادخل في الموضوع طول. حضّر النتيجة والأرقام، وقصّر الحكايات.','Allez droit au but. Préparez le résultat et les chiffres, raccourcissez les anecdotes.'),
     clash:L('إنت تحكي وتتحمّس، هو يحب الخلاصة. يقطعك، وإنت تحس إنو ما يسمعكش.','Vous racontez, il veut la conclusion. Il vous coupe et vous vous sentez ignoré.'),
     open:L('باختصار: عندي فكرة تجيب نتيجة. نعطيك الخلاصة في دقيقة.','En bref : j’ai une idée qui rapporte. Je te donne l’essentiel en une minute.')},
  I:{adapt:L('الحماس موجود عند الزوز. كتبو شكون يعمل شنوة ووقتاش، باش الأفكار ما تطيحش.','L’enthousiasme est là des deux côtés. Écrivez qui fait quoi et quand, sinon les idées s’envolent.'),
     clash:L('برشا أفكار وما فماش متابعة. الزوز يحبو يكونو في الضو.','Beaucoup d’idées, peu de suivi. Vous voulez tous les deux la lumière.'),
     open:L('فكرتك باهية! نختارو وحدة ونقسمو الخدمة بيناتنا؟','Super idée ! On en choisit une et on se répartit le travail ?')},
  S:{adapt:L('اهدا شوية ووطّي الصوت. اسمع أكثر مما تحكي، ووفي بالوعود الصغار.','Baissez le rythme et le volume. Écoutez plus que vous ne parlez, tenez les petites promesses.'),
     clash:L('إنت تبدّل برشا وتوعد برشا، هو يحتاج الاستقرار. يتعب منك بالسكات.','Vous changez et promettez beaucoup, il a besoin de stabilité. Il s’épuise en silence.'),
     open:L('نحب نعرف كيفاش إنت تشوفها. خوذ وقتك.','J’aimerais savoir comment toi tu le vois. Prends ton temps.')},
  C:{adapt:L('حضّر التفاصيل وكتبها. حتى الحماس يجي بعد الأدلة موش قبلها.','Préparez et écrivez les détails. L’enthousiasme vient après les preuves, pas avant.'),
     clash:L('إنت تقول «باهي برشا!»، هو يسأل «قداش بالضبط؟». يحسك موش جدّي.','Vous dites « génial ! », il demande « combien exactement ? ». Il vous trouve peu sérieux.'),
     open:L('حضّرتلك ورقة فيها الأرقام والمراحل. نحب رأيك الدقيق.','Je t’ai préparé une fiche avec chiffres et étapes. J’ai besoin de ton avis précis.')}
 },
 S:{
  D:{adapt:L('قول رأيك بالوضوح وبكري. جاوب بجمل قصيرة، وكي ما توافقش قولها.','Dites votre avis clairement et tôt. Répondez court, et dites quand vous n’êtes pas d’accord.'),
     clash:L('هو يدفع، إنت تسكت باش ما يصيرش مشكل، والغضب يتجمّع في داخلك.','Il pousse, vous vous taisez pour éviter le conflit, et la frustration s’accumule.'),
     open:L('عندي ملاحظة وحدة مهمة قبل ما نقررو.','J’ai une remarque importante avant qu’on décide.')},
  I:{adapt:L('خلّيه يحكي، أما ارجعو بلطف للموضوع. اطلب منو مواعيد واضحة.','Laissez-le parler mais ramenez doucement au sujet. Demandez-lui des dates précises.'),
     clash:L('يبدّل رأيو وبرنامجو برشا، وإنت تحتاج تعرف شنوة باش يصير.','Il change souvent d’avis et de programme ; vous avez besoin de savoir à quoi vous attendre.'),
     open:L('عجبتني فكرتك. نثبتو مع بعضنا وقتاش وكيفاش؟','Ton idée me plaît. On fixe ensemble quand et comment ?')},
  S:{adapt:L('الجو مريح أما القرارات تتأخر. واحد فيكم لازم يقول «نقررو توا».','L’ambiance est douce mais les décisions traînent. L’un de vous doit dire « on décide maintenant ».'),
     clash:L('الزوز تستنّاو الآخر يبدا. المشاكل تتخبّى باش ما يتقلقش حد.','Chacun attend que l’autre commence. Les problèmes se cachent pour ne froisser personne.'),
     open:L('نحب نحكيو بصراحة، حتى كان فيها حاجة موش ساهلة.','Parlons franchement, même si ce n’est pas facile.')},
  C:{adapt:L('حضّر جوابك بالدقة. ما تخافش من أسئلتو: هي موش انتقاد ليك.','Préparez des réponses précises. Ne prenez pas ses questions comme une critique.'),
     clash:L('أسئلتو تحسها برودة ولا عدم ثقة.','Ses questions peuvent vous sembler froides ou méfiantes.'),
     open:L('حضّرت المعلومات اللي طلبتها. تحب نراجعوهم مع بعضنا؟','J’ai préparé les infos demandées. On les revoit ensemble ?')}
 },
 C:{
  D:{adapt:L('ابدا بالخلاصة والتوصية، والتفاصيل في الآخر كان يطلبها. حدد خيارين برك.','Commencez par la conclusion et votre recommandation ; les détails s’il les demande. Deux options maximum.'),
     clash:L('إنت تحب تكمّل التحليل، هو يحب قرار توا. يحسك تعطّل، وتحسو متهوّر.','Vous voulez finir l’analyse, il veut décider maintenant. Il vous trouve lent, vous le trouvez imprudent.'),
     open:L('توصيتي: الخيار الأول. السبب في جملة: ...','Ma recommandation : l’option 1. La raison en une phrase : ...')},
  I:{adapt:L('ابتسم وحكي على الناس موش على الأرقام برك. اعطيه الصورة الكبيرة وخبّي الجداول.','Souriez, parlez des gens et pas seulement des chiffres. Donnez la vue d’ensemble, gardez les tableaux.'),
     clash:L('هو يحب الحماس، إنت تحب الدقة. يحسك باردة، وتحسو مبالغ.','Il veut de l’enthousiasme, vous voulez de la précision. Il vous trouve froid, vous le trouvez excessif.'),
     open:L('عندي خبر باهي ليك، والتفاصيل نبعثهملك في ميساج.','J’ai une bonne nouvelle pour toi ; je t’envoie les détails par message.')},
  S:{adapt:L('زيد شوية دفء قبل الملاحظات. انتقد الفعل موش الشخص، واشكرو على المجهود.','Ajoutez de la chaleur avant les remarques. Critiquez ce qui a été fait, pas la personne, et remerciez l’effort.'),
     clash:L('ملاحظاتك الدقيقة يحسها نقد ليه.','Vos remarques précises peuvent le blesser.'),
     open:L('خدمتك مرتّبة وتعاون برشا. عندي ملاحظة صغيرة باش نكمّلوها مع بعضنا.','Ton travail est soigné et utile. J’ai une petite remarque pour qu’on le finalise ensemble.')},
  C:{adapt:L('ثبتو من بكري مستوى الدقة الكافي ووقت القرار، باش التحليل ما يطولش.','Fixez dès le départ le niveau de précision suffisant et la date de décision.'),
     clash:L('الزوز تحبو تتثبتو أكثر، والقرار يتأخر.','Vous voulez tous les deux vérifier encore, et la décision recule.'),
     open:L('نثبتو: شنوة الحد الأدنى من المعلومات اللي يلزمنا باش نقررو الجمعة؟','Fixons-le : de quoi avons-nous besoin au minimum pour décider vendredi ?')}
 }
};

/* Extra professional situations: sales and team lead. */
var SCEN_PRO2 = [
 SC('pro',L('اتصال بارد بحريف جديد','Appel à froid à un prospect'),L('تتصل بحد ما يعرفكش باش تطلب موعد.','Vous appelez quelqu’un qui ne vous connaît pas pour obtenir un rendez-vous.'),
  [L('في 20 ثانية: شكونك، النتيجة اللي تجيبهالو، والطلب.','En 20 secondes : qui vous êtes, le résultat apporté, la demande.'),L('نخلّيك ربح وقت: عندي حل يقصّلك المصاريف، نحب 15 دقيقة الثلاثاء ولا الخميس؟','Je vais droit au but : j’ai une solution qui réduit vos coûts. 15 minutes mardi ou jeudi ?')],
  [L('ابدا بحاجة مشتركة ولا اسم شخص يعرفو.','Commencez par un point commun ou une personne qu’il connaît.'),L('فلان حكالي عليك بالباهي، وقال لازم نتعرفو.','Untel m’a parlé de vous en bien, il m’a dit qu’on devait se rencontrer.')],
  [L('ما تدفعش. اطلب الإذن وطمّنو إنو ما فماش التزام.','Ne forcez pas. Demandez la permission et rassurez : aucun engagement.'),L('ما نحبش نقلقك. عندك دقيقتين نفسّرلك وإنت تقرر بعد؟','Je ne veux pas vous déranger. Vous avez deux minutes ? Vous déciderez ensuite.')],
  [L('اقترح تبعثلو معلومات مكتوبة قبل الموعد.','Proposez d’envoyer une information écrite avant le rendez-vous.'),L('نبعثلك فيش فيها الأرقام، وكان تلقاها مفيدة نتلاقاو.','Je vous envoie une fiche chiffrée ; si elle vous paraît utile, on se voit.')],
  L('تحكي 5 دقايق من غير ما تسأل، ولا تكذب على الوقت («دقيقة برك»).','Parler 5 minutes sans poser de question, ou mentir sur la durée (« juste une minute »).'),
  L('اللي يجري للهدف: احكي على الربح. اللي يتفادى المشاكل: احكي على المشكل اللي يتنحّى.','Vise le but : parlez du gain. Évite les problèmes : parlez du problème supprimé.')),
 SC('pro',L('الحريف يقول «نخمّم ونرجعلك»','Le client dit « je vais réfléchir »'),L('بعد العرض، ما قررش وطلب وقت.','Après la présentation, il ne décide pas et demande du temps.'),
  [L('اسألو مباشرة شنوة اللي ناقص باش يقرر.','Demandez directement ce qui manque pour décider.'),L('باهي. شنوة الحاجة الوحيدة اللي تخليك تقرر اليوم؟','D’accord. Qu’est-ce qui vous permettrait de décider aujourd’hui ?')],
  [L('ثبّت موعد قريب وخلّيه متحمّس.','Fixez un rendez-vous proche et entretenez l’envie.'),L('عادي! نحكيو الخميس؟ نحب نعرف شنوة قالو جماعتك.','Pas de souci ! On se rappelle jeudi ? Je veux savoir ce qu’en pensent vos proches.')],
  [L('اعطيه الوقت، واسألو إذا فما حد يحب يشاورو.','Donnez-lui du temps et demandez s’il veut consulter quelqu’un.'),L('خوذ وقتك. تحب نجي نفسّر لشكون باش تشاورو؟','Prenez votre temps. Voulez-vous que j’explique aussi à la personne que vous consultez ?')],
  [L('اسأل أنهو نقطة يحب يتثبت فيها، وابعثلو الدليل.','Demandez quel point il veut vérifier et envoyez la preuve.'),L('أنهو نقطة تحب تتثبت فيها؟ نبعثلك الوثيقة اليوم.','Quel point voulez-vous vérifier ? Je vous envoie le document aujourd’hui.')],
  L('تنقّص في السوم طول باش تقرّرو، ولا تسكت وما تثبتش موعد.','Baisser le prix tout de suite, ou repartir sans date de suivi.'),
  L('اللي يحتاج رأي الناس: اعطيه شهادات. اللي يثق في إحساسو: «إنت تعرف شنوة يناسبك».','A besoin d’avis : donnez des témoignages. Se fie à lui-même : « vous savez ce qui vous convient ».')),
 SC('pro',L('حريف سكت بعد العرض','Relancer un client silencieux'),L('عدّى أسبوع وما جاوبش على ميساجاتك.','Une semaine sans réponse à vos messages.'),
  [L('ميساج قصير فيه سؤال بـ«إيه» ولا «لا».','Message court avec une question fermée.'),L('نكمّلو ولا نسكّرو الملف؟ جاوبني بكلمة.','On continue ou je ferme le dossier ? Une réponse en un mot suffit.')],
  [L('ميساج دافي فيه خبر جديد ولا فيديو قصير.','Message chaleureux avec une nouveauté ou une courte vidéo.'),L('شفت هالفيديو وتفكرتك! تحب نحكيو هالجمعة؟','J’ai vu cette vidéo et j’ai pensé à toi ! On en parle cette semaine ?')],
  [L('ميساج من غير ضغط، يطمّنو إنو الباب مازال محلول.','Message sans pression : la porte reste ouverte.'),L('نعرف إنك مشغول. وقت ما تحب نكمّلو، أنا موجود.','Je sais que tu es occupé. Quand tu veux, je suis là.')],
  [L('ابعث معلومة مفيدة جديدة: رقم ولا مقارنة.','Envoyez une information utile : un chiffre, une comparaison.'),L('زدتلك مقارنة السوم مع البدائل. كان عندك سؤال أنا هنا.','Je vous ajoute la comparaison avec les alternatives. Je reste disponible.')],
  L('تبعث نفس الميساج «سلام، شنوة؟» كل يوم.','Envoyer le même « Salut, alors ? » tous les jours.'),
  L('اللي يتفادى المشاكل: «باش ما تخسرش العرض». اللي يجري للهدف: «باش تبدا تربح من الشهر هذا».','Évite les problèmes : « pour ne pas perdre l’offre ». Vise le but : « pour gagner dès ce mois-ci ».')),
 SC('pro',L('الحريف يطلب تخفيض','Le client demande une remise'),L('عجبو المنتج أما يحب سوم أقل.','Le produit lui plaît mais il veut un meilleur prix.'),
  [L('فاوض كيف الند للند: كل تنازل مقابلو حاجة.','Négociez d’égal à égal : chaque concession a une contrepartie.'),L('نجم ننقّص كان تاخذ الكمية الكبيرة ولا تخلّص الكل اليوم.','Je peux baisser si vous prenez le grand format ou payez aujourd’hui.')],
  [L('اعطيه إحساس إنو ربح، بهدية ولا امتياز موش بالسوم.','Faites-lui sentir qu’il a gagné, avec un bonus plutôt qu’une baisse.'),L('ما ننجمش في السوم، أما نزيدلك هدية خاصة بيك.','Le prix est fixe, mais j’ajoute un cadeau rien que pour vous.')],
  [L('طمّنو على القيمة والضمان والمتابعة.','Rassurez sur la valeur, la garantie et le suivi.'),L('السوم هذا فيه المتابعة معاك حتى تشوف النتيجة.','Ce prix inclut mon accompagnement jusqu’au résultat.')],
  [L('فسّر تركيبة السوم بالأرقام.','Expliquez la composition du prix, chiffres à l’appui.'),L('هاو التفصيل: قداش للمنتج، وقداش للخدمة. قارن بنفسك.','Voici le détail : la part produit, la part service. Comparez vous-même.')],
  L('تنقّص من غير مقابل: تعلّمو إنو السوم الأول ما كانش صحيح.','Baisser sans contrepartie : vous lui apprenez que le premier prix était faux.'),
  L('اللي يحب الخيارات: اعطيه 3 عروض. اللي يحب طريقة واضحة: عرض واحد بشروط واضحة.','Aime les options : trois offres. Aime une méthode claire : une offre, des conditions nettes.')),
 SC('pro',L('حريف زعفان بعد الشراء','Un client mécontent après l’achat'),L('المنتج ولا الخدمة ما عجبوش ويحكي بقلق.','Le produit ou le service l’a déçu et il est contrarié.'),
  [L('اعترف بسرعة واقترح حل واضح بموعد.','Reconnaissez vite et proposez une solution datée.'),L('عندك الحق. نبدّلهولك غدوة الصباح.','Vous avez raison. Je vous le remplace demain matin.')],
  [L('خلّيه يحكي، وورّيه إنك معاه موش ضدو.','Laissez-le s’exprimer, montrez que vous êtes de son côté.'),L('نفهمك، وأنا زادة كان نتقلق. نصلّحوها مع بعضنا.','Je vous comprends, j’aurais réagi pareil. On règle ça ensemble.')],
  [L('اعتذر بهدوء وطمّنو إنو العلاقة مازالت باهية.','Excusez-vous calmement, rassurez sur la relation.'),L('سامحني على هالإزعاج. إنت حريف عزيز علينا وباش نقعد معاك حتى تتصلّح.','Désolé pour ce désagrément. Vous comptez pour nous, je reste avec vous jusqu’à la solution.')],
  [L('اسأل على التفاصيل وكتب شنوة صار بالضبط.','Demandez les détails et notez exactement ce qui s’est passé.'),L('باش نصلحوها مليح: وقتاش صار، وشنوة لاحظت بالضبط؟','Pour bien corriger : quand est-ce arrivé, qu’avez-vous constaté exactement ?')],
  L('تدافع على روحك ولا تقول «موش غلطتي».','Vous défendre ou dire « ce n’est pas ma faute ».'),
  L('اللي يتفادى المشاكل: احكي على شنوة باش يتنحّى. اللي يحتاج رأي الناس: قلّو كيفاش صلّحتوها لحرفاء آخرين.','Évite les problèmes : dites ce qui sera supprimé. A besoin d’avis : racontez comment vous l’avez réglé pour d’autres.')),
 SC('pro',L('تطلب من حريف يعرّفك بناس','Demander une recommandation'),L('الحريف فرحان بالنتيجة وإنت تحب ناس جدد.','Le client est satisfait et vous cherchez de nouveaux contacts.'),
  [L('اطلبها كطلب واضح ومحدد.','Formulez une demande claire et précise.'),L('تعرف زوز ناس يلزمهم نفس الحل؟ اعطيني أساميهم.','Vous connaissez deux personnes qui auraient besoin de la même solution ?')],
  [L('خلّيه يحس إنو بطل القصة.','Faites-le se sentir héros de l’histoire.'),L('إنت أحسن إشهار عندي! شكون من صحابك يحب يجرّب؟','Vous êtes ma meilleure pub ! Qui parmi vos amis aimerait essayer ?')],
  [L('ما تحرجوش، وخلّيه يختار وقتاش.','Ne le mettez pas mal à l’aise, laissez-le choisir le moment.'),L('كان تتفكر حد ينجم يستفاد، قلّي وقت ما تحب. ما فماش ضغط.','Si vous pensez à quelqu’un, dites-le-moi quand vous voulez.')],
  [L('فسّرلو كيفاش باش تتصل بيهم بالضبط.','Expliquez exactement comment vous les contacterez.'),L('نبعثلهم ميساج واحد، نقول إنك إنت اللي عطيتني الرقم، وكان ما حبوش نسكّر.','Un seul message, en précisant que vous m’avez donné le numéro ; s’ils refusent, j’arrête.')],
  L('تطلب قبل ما يشوف النتيجة.','Demander avant qu’il ait vu le résultat.'),
  L('اللي يتحرك طول: اطلبها في نفس اللحظة. اللي يستنى ويحلل: ابعثلو ميساج بعد يومين.','Agit vite : demandez sur le moment. Observe d’abord : envoyez un message deux jours après.')),
 SC('pro',L('واحد من الفريق فقد الحماس','Remotiver un collaborateur démotivé'),L('كان يخدم مليح، وتوا يخدم الأدنى برك.','Il travaillait bien ; aujourd’hui il fait le minimum.'),
  [L('اعطيه تحدي جديد ومسؤولية.','Donnez-lui un nouveau défi et une responsabilité.'),L('نحب نعطيك ملف صعيب، نعرف إنك قدّو.','Je veux te confier un dossier difficile, je sais que tu en es capable.')],
  [L('اعترف بيه قدام الفريق، ورجّعلو المتعة.','Reconnaissez-le devant l’équipe, remettez du plaisir.'),L('الفريق يتفكّر الطاقة اللي جبتها في المشروع اللي فات. نحتاجوها.','L’équipe se souvient de l’énergie que tu as apportée. On en a besoin.')],
  [L('اسألو على روحو قبل الخدمة، في جلسة على راحتكم.','Demandez-lui comment il va, en tête à tête, sans pression.'),L('لاحظت إنك موش مرتاح هالمدة. تحب نحكيو؟','J’ai remarqué que tu sembles moins bien. On en parle ?')],
  [L('اسألو شنوة اللي ما عادش واضح ولا منطقي.','Demandez ce qui n’est plus clair ou cohérent pour lui.'),L('شنوة الحاجة في طريقة الخدمة اللي تحب تتصلّح؟','Qu’est-ce qui devrait être amélioré dans notre façon de travailler ?')],
  L('تهددو ولا تقارنو بزملاءه.','Le menacer ou le comparer aux collègues.'),
  L('اللي يجري للهدف: هدف جديد. اللي يتفادى المشاكل: نحّي العائق اللي يعطّلو.','Vise le but : un nouvel objectif. Évite les problèmes : retirez l’obstacle qui le freine.')),
 SC('pro',L('تعلن على تبديل كبير للفريق','Annoncer un changement à l’équipe'),L('طريقة جديدة، برنامج جديد، ولا تنظيم جديد.','Nouvelle méthode, nouvel outil ou nouvelle organisation.'),
  [L('قول النتيجة المنتظرة والمسؤوليات.','Annoncez le résultat attendu et les responsabilités.'),L('الهدف: نربحو 20% وقت. إنت مسؤول على الجزء هذا.','Objectif : gagner 20 % de temps. Tu pilotes cette partie.')],
  [L('قدّمها كفرصة وحماس، وخلّيهم يشاركو في الأفكار.','Présentez-le comme une opportunité, impliquez-les dans les idées.'),L('عندنا فرصة نعملو حاجة جديدة. شكون عندو أفكار؟','On a l’occasion de faire du neuf. Qui a des idées ?')],
  [L('اعلمهم بكري، فسّر علاش، وقول شنوة اللي ما باش يتبدّل.','Prévenez tôt, expliquez pourquoi, dites ce qui ne change pas.'),L('نعلمكم من توا باش يكون عندنا الوقت. الفريق والمهام الأساسية باقين كيف كيف.','Je vous préviens dès maintenant. L’équipe et vos missions principales restent les mêmes.')],
  [L('اعطيهم الخطة المكتوبة والمراحل.','Donnez le plan écrit et les étapes.'),L('هاو البرنامج مرحلة بمرحلة، والأسئلة نجاوبو عليها الكل الخميس.','Voici le planning étape par étape ; on répond à toutes les questions jeudi.')],
  L('تعلن التبديل نهار الجمعة في ميساج ومن غير تفسير.','Annoncer le changement un vendredi par message, sans explication.'),
  L('اللي يحب المعروف: «شنوة اللي باقي كيف كيف». اللي يحب الجديد: «شنوة الجديد».','Aime le connu : « ce qui reste pareil ». Aime la nouveauté : « ce qui est nouveau ».')),
 SC('pro',L('تثبّت هدف مع واحد من الفريق','Fixer un objectif avec un collaborateur'),L('جلسة فردية باش تحددو الهدف متاع الشهر.','Entretien individuel pour fixer l’objectif du mois.'),
  [L('هدف طموح ورقم واضح، وخلّيه يختار الطريقة.','Un objectif ambitieux et chiffré ; laissez-le choisir la méthode.'),L('الهدف 30 بيعة. كيفاش تحب توصلّها، إنت تقرر.','Objectif : 30 ventes. Comment y arriver, c’est toi qui décides.')],
  [L('ربط الهدف بالاعتراف والمكافأة.','Liez l’objectif à la reconnaissance et à la récompense.'),L('كي توصل، باش نحكيو عليك في الاجتماع الكبير.','Quand tu l’atteins, on le célèbre en grande réunion.')],
  [L('قسّم الهدف لمراحل صغار، وقول إنك معاه.','Découpez en petites étapes et dites que vous serez là.'),L('نبداو بـ 5 في الأسبوع، ونتلاقاو كل اثنين باش نشوفو.','On commence par 5 par semaine, on fait le point chaque lundi.')],
  [L('هدف قابل للقياس، بالمعايير والمصادر.','Objectif mesurable, avec critères et moyens.'),L('هاو الأرقام متاع الشهر اللي فات، والهدف المحسوب منهم.','Voici les chiffres du mois dernier et l’objectif calculé à partir d’eux.')],
  L('تعطي هدف من غير ما تسأل رأيو.','Imposer un objectif sans lui demander son avis.'),
  L('اللي يثق في إحساسو: اسألو هو قداش يشوف. اللي يحتاج رأي الناس: قارن بالفريق والنتائج.','Se fie à lui-même : demandez-lui son chiffre. A besoin d’avis : comparez à l’équipe et aux résultats.')),
 SC('pro',L('واحد يجي متأخر ديما','Un collaborateur souvent en retard'),L('الحكاية تعاودت وبدات تأثر على الفريق.','Les retards se répètent et pèsent sur l’équipe.'),
  [L('قول الوقائع والنتيجة بلا دوران.','Énoncez les faits et l’impact, sans détour.'),L('الجمعة هذي 3 مرات. هذا يعطّل الفريق. شنوة الحل متاعك؟','Trois retards cette semaine. Ça bloque l’équipe. Quelle est ta solution ?')],
  [L('احكي معاه وحدكم ومن غير تجريح، وخلّيه يلتزم بصوت عالي.','En privé, sans humilier ; faites-le s’engager à voix haute.'),L('نحبك معانا من الأول، إنت اللي تحمّس الصباح. شنوة تلتزم بيه؟','On a besoin de toi dès le début, c’est toi qui lances la journée. À quoi tu t’engages ?')],
  [L('ابدا بالسؤال: يمكن عندو ظرف.','Commencez par une question : il y a peut-être une raison.'),L('لاحظت التأخير هالمدة. صار عندك حاجة؟ نحب نعاونك.','J’ai remarqué des retards. Il se passe quelque chose ? Je veux t’aider.')],
  [L('القاعدة واضحة والأرقام مكتوبة.','Règle claire, faits notés.'),L('القاعدة: 8 و ربع. هاو التواريخ. شنوة نعملو باش ما تتعاودش؟','La règle : 8 h 15. Voici les dates. Que fait-on pour que ça ne se reproduise pas ?')],
  L('تعلّق قدام الناس ولا تسكت حتى تنفجر.','Le reprendre devant tout le monde, ou se taire jusqu’à l’explosion.'),
  L('اللي يتفادى المشاكل: النتيجة على الفريق. اللي يجري للهدف: شنوة يربح كي يجي في الوقت.','Évite les problèmes : l’impact sur l’équipe. Vise le but : ce qu’il gagne à être à l’heure.')),
 SC('pro',L('تشكر وتعترف بخدمة باهية','Reconnaître un bon travail'),L('واحد من الفريق عمل نتيجة باهية.','Un membre de l’équipe a obtenu un bon résultat.'),
  [L('اعترف بالنتيجة واعطيه تحدي أكبر.','Saluez le résultat et proposez un défi plus grand.'),L('نتيجة قوية. شنوة التحدي الجاي؟','Résultat solide. Quel est le prochain défi ?')],
  [L('قدام الناس، بحماس.','En public, avec enthousiasme.'),L('صفّقولو الكل! هذا اللي يعطي للفريق نفس.','Applaudissez-le ! C’est ça qui donne de l’élan à l’équipe.')],
  [L('بينكم، بصدق، على المجهود موش النتيجة برك.','En privé, sincèrement, sur l’effort et pas seulement le résultat.'),L('نحب نشكرك: لاحظت الصبر والمجهود اللي عملتهم.','Je veux te remercier : j’ai vu ta patience et ton effort.')],
  [L('شكر محدد وعلى التفاصيل.','Un remerciement précis, sur les détails.'),L('الملف متاعك ما فيه حتى غلطة، والجدول ساعدنا برشا.','Ton dossier était sans erreur, et ton tableau nous a beaucoup aidés.')],
  L('«برافو» عامة لكل الناس كيف كيف.','Un « bravo » générique, le même pour tous.'),
  L('اللي يحتاج رأي الناس: الاعتراف ضروري. اللي يثق في إحساسو: اسألو هو شنوة فخور بيه.','A besoin d’avis : la reconnaissance est vitale. Se fie à lui-même : demandez-lui ce dont il est fier.')),
 SC('pro',L('اجتماع الفريق يخرج من الموضوع','Une réunion d’équipe qui dérape'),L('الحديث يدور، والوقت يمشي، وما فماش قرار.','Ça tourne en rond, le temps passe, aucune décision.'),
  [L('اعطيه دور: يحسم القرار في الآخر.','Donnez-lui un rôle : trancher à la fin.'),L('في 5 دقايق نقررو. إنت تلخّص الخيارين؟','On décide dans 5 minutes. Tu résumes les deux options ?')],
  [L('اعترف بالفكرة واحطها في «parking» للمرة الجاية.','Valorisez l’idée et mettez-la en « parking » pour la prochaine fois.'),L('فكرة باهية! نكتبوها ونحكيو عليها في الاجتماع الجاي.','Bonne idée ! On la note et on en parle la prochaine fois.')],
  [L('اسألو مباشرة على رأيو، ساكت ما يعنيش موافق.','Demandez-lui son avis directement : silence ne veut pas dire accord.'),L('ما سمعناش رأيك. شنوة تشوف إنت؟','On n’a pas entendu ton avis. Qu’en penses-tu ?')],
  [L('رجّع للأجندة والوقت.','Revenez à l’ordre du jour et au temps.'),L('بقاتلنا 10 دقايق والنقطة 3. نرجعولها؟','Il reste 10 minutes et le point 3. On y revient ?')],
  L('تخلّي اللي يحكي أكثر يقرر للكل.','Laisser celui qui parle le plus décider pour tous.'),
  L('اللي يحب الصورة الكبيرة: لخّص الفكرة. اللي يحب التفاصيل: كتب القرارات وشكون يعمل شنوة.','Vue d’ensemble : résumez l’idée. Détails : écrivez les décisions et qui fait quoi.'))
];
SCEN = SCEN.concat(SCEN_PRO2);

/* Ready-to-send messages by the client's type. */
var MSG = {
 D:[
  {t:L('متابعة بعد موعد','Suivi après rendez-vous'),m:L('سلام {n}، كيما حكينا: الحل يجيبلك {x}. الخطوة الجاية: نبداو الاثنين ولا الأربعاء؟','Bonjour {n}, comme convenu : la solution vous apporte {x}. Prochaine étape : on démarre lundi ou mercredi ?')},
  {t:L('تذكير قصير','Relance courte'),m:L('سلام {n}، نكمّلو ولا نسكّرو الملف؟ كلمة وحدة تكفي.','Bonjour {n}, on continue ou je clôture ? Un mot suffit.')},
  {t:L('دعوة لموعد','Invitation à un rendez-vous'),m:L('سلام {n}، 15 دقيقة نوريك كيفاش تربح {x}. الثلاثاء 10 ولا الخميس 15؟','Bonjour {n}, 15 minutes pour vous montrer comment gagner {x}. Mardi 10 h ou jeudi 15 h ?')}
 ],
 I:[
  {t:L('متابعة بعد موعد','Suivi après rendez-vous'),m:L('سلام {n}! فرحت برشا بالحديث معاك 😊 تخيّل كيفاش باش يكون الحال بعد شهر. نحكيو هالجمعة؟','Salut {n} ! Ravi de notre échange 😊 Imagine où tu en seras dans un mois. On en reparle cette semaine ?')},
  {t:L('تذكير قصير','Relance courte'),m:L('سلام {n}، شفت حاجة جديدة وتفكرتك طول! عندك 5 دقايق نوريهالك؟','Salut {n}, j’ai vu une nouveauté et j’ai tout de suite pensé à toi ! 5 minutes pour te la montrer ?')},
  {t:L('دعوة لموعد','Invitation à un rendez-vous'),m:L('سلام {n}، عاملين لقاء صغير مع ناس باهيين، وحبيتك تكون معانا. السبت؟','Salut {n}, on organise une petite rencontre avec des gens sympas, j’aimerais que tu viennes. Samedi ?')}
 ],
 S:[
  {t:L('متابعة بعد موعد','Suivi après rendez-vous'),m:L('سلام {n}، شكرا على وقتك. خوذ راحتك في التفكير، وكان عندك أي سؤال أنا موجود.','Bonjour {n}, merci pour votre temps. Prenez le temps d’y réfléchir ; je reste disponible pour toute question.')},
  {t:L('تذكير قصير','Relance courte'),m:L('سلام {n}، نتمنى إنك لاباس. ما فماش استعجال، كان تحب نكمّلو الحديث قلّي وقت ما يناسبك.','Bonjour {n}, j’espère que vous allez bien. Rien d’urgent : si vous voulez poursuivre, dites-moi quand cela vous convient.')},
  {t:L('دعوة لموعد','Invitation à un rendez-vous'),m:L('سلام {n}، تحب نشربو قهوة ونحكيو على راحتنا؟ تجيب معاك شكون تحب.','Bonjour {n}, un café pour en parler tranquillement ? Venez accompagné si vous le souhaitez.')}
 ],
 C:[
  {t:L('متابعة بعد موعد','Suivi après rendez-vous'),m:L('سلام {n}، كيما وعدتك: هاو الفيش بالأرقام والشروط. أي نقطة تحب تتثبت فيها نجاوبك بالكتابة.','Bonjour {n}, comme promis : voici la fiche chiffrée et les conditions. Je réponds par écrit à tout point à vérifier.')},
  {t:L('تذكير قصير','Relance courte'),m:L('سلام {n}، زدتلك مقارنة مع البدائل. تحب معلومة أخرى قبل ما تقرر؟','Bonjour {n}, je vous ajoute une comparaison avec les alternatives. Une autre information avant de décider ?')},
  {t:L('دعوة لموعد','Invitation à un rendez-vous'),m:L('سلام {n}، نقترح موعد 30 دقيقة: البرنامج 1) الأرقام 2) الشروط 3) أسئلتك. الأربعاء 14 يناسبك؟','Bonjour {n}, je propose 30 minutes : 1) chiffres 2) conditions 3) vos questions. Mercredi 14 h ?')}
 ]
};

/* Kid MP banks get a "both / not sure" middle and the result is framed as a conversation starter (see index). */
