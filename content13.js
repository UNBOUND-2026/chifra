/* v5.17 «S'il insiste : fermeté» : the same 4 steps for every situation, adapted to relation × profile.
   1) Position: said once, clear, non-negotiable  2) Consequence: announced calmly, concrete
   3) Apply: if he goes on, apply it at once, no anger, no renegotiation  4) After: the rule stays, recognise when he respects it. */
var INS_T = {t:L('🛑 وكان يصرّ؟ الحزم','🛑 S’il insiste : fermeté'), d:L('موقف واضح، نتيجة معلنة، وتطبيق بلا تراجع. الطريقة تتبدّل حسب الشخصية، الحزم لا.','Une position claire, une conséquence annoncée, appliquée sans reculer. La forme change selon le profil, la fermeté non.')};
var INS_LBL = [L('الموقف','Position'), L('النتيجة','Conséquence'), L('التطبيق','Application'), L('من بعد','Après')];
var INSIST = {
 child:{
  D:[L('«لا.» مرّة وحدة، صوت ثابت، تشوف في عينيه. ما تفسّرش برشا: كل تفسير يعطيه باب للنقاش.','« Non. » Une seule fois, voix ferme, en le regardant dans les yeux. N’expliquez pas trop : chaque explication lui ouvre une négociation.'),
     L('«كان تزيد، تخسر [حاجة يحبها] اليوم.» حاجة واضحة وقريبة، موش تهديد كبير ما تطبّقوش.','« Si tu continues, tu perds [ce qu’il aime] aujourd’hui. » Concret et immédiat, jamais une menace énorme que vous n’appliquerez pas.'),
     L('كان زاد: طبّق توّا، بلا عياط وبلا «آخر مرّة». هو يجرّب شكون الأقوى: الحزم الهادي يربح.','S’il continue : appliquez tout de suite, sans crier et sans « dernière fois ». Il teste qui est le plus fort : la fermeté calme gagne.'),
     L('كي يهدى: «القاعدة هي هي. وبرافو اللي قبلتها». ما ترجعش في النتيجة.','Quand il se calme : « La règle ne change pas. Bravo de l’avoir acceptée. » Ne revenez pas sur la sanction.')],
  I:[L('«لا.» واضحة وبلا ضحك، حتى كان يحاول يضحّكك ولا يدراماتيزي.','« Non. » Clair et sans sourire, même s’il essaie de vous faire rire ou fait du théâtre.'),
     L('«كان تزيد، [النشاط ولا اللعبة اللي يحبها] تتلغى.» هو يخاف يخسر الفرحة والناس.','« Si tu continues, [l’activité ou le jeu qu’il aime] est annulé. » Ce qui compte pour lui : le plaisir et les autres.'),
     L('كان زاد: طبّق، وما تعطيهش جمهور: ما تناقشش قدّام الناس، خرّجو ولا ابعد بيه.','S’il continue : appliquez, et privez-le de public : pas de débat devant les gens, sortez avec lui.'),
     L('كي يهدى: اعطيه الانتباه هوني، موش وقت العياط: «هكا نحبك، هادي».','Quand il se calme : donnez l’attention maintenant, pas pendant la crise : « Comme ça je t’aime, calme ».')],
  S:[L('«لا.» بهدوء وحنان، أما ما تتراجعش كي يبكي: البكاء موش سبب باش تبدّل.','« Non. » Avec calme et tendresse, mais sans reculer quand il pleure : les larmes ne sont pas une raison de changer.'),
     L('«كان تزيد، [الحاجة] ما تصيرش اليوم.» قولها بلطف، أما بوضوح.','« Si tu continues, [la chose] ne se fera pas aujourd’hui. » Avec douceur, mais clairement.'),
     L('كان زاد: طبّق، وابقى حذاه: الحزم والحنان مع بعضهم. ما تعاقبوش بالبعد ولا بالسكوت.','S’il continue : appliquez, et restez près de lui : fermeté et tendresse ensemble. Ne le punissez pas par la distance ou le silence.'),
     L('كي يهدى: حضن، و«القاعدة باقية، وأنا ديما معاك».','Quand il se calme : un câlin, et « La règle reste, et je suis toujours avec toi ».')],
  C:[L('«لا، والقاعدة هي [القاعدة].» جملة وحدة فيها السبب، مرّة وحدة.','« Non, la règle c’est [la règle]. » Une phrase avec la raison, une seule fois.'),
     L('«كان تزيد، النتيجة [كذا]، كيما تفاهمنا.» هو يحترم القاعدة اللي تتطبّق ديما بنفس الطريقة.','« Si tu continues, la conséquence est [ceci], comme convenu. » Il respecte une règle appliquée toujours pareil.'),
     L('كان يناقش ويعاود «علاش؟»: «جاوبتك.» وطبّق. ما تدخلش في محكمة.','S’il argumente et répète « pourquoi ? » : « Je t’ai répondu. » Et appliquez. N’entrez pas dans un procès.'),
     L('من بعد: القاعدة ما تتبدّلش تحت الضغط. كان لازم تتبدّل، بدّلها في وقت هادي ومع شرح.','Après : la règle ne change jamais sous la pression. Si elle doit changer, faites-le à froid, en l’expliquant.')]
 },
 spouse:{
  D:[L('«لا، موقفي هذا.» قصير ومباشر. هو يحترم اللي يوقف قدّامو، موش اللي يبرّر.','« Non, c’est ma position. » Court et direct. Il respecte celui qui tient tête, pas celui qui se justifie.'),
     L('حدّ واضح: «كان تعلّي صوتك، نوقف الحديث ونكمّلو بعد».','Une limite claire : « Si tu hausses le ton, j’arrête la discussion et on reprend plus tard. »'),
     L('كان علّى: قوم واخرج من الحديث بهدوء، كيما قلت. بلا ما تعلّي انت زادة.','S’il hausse le ton : levez-vous et quittez la discussion calmement, comme annoncé. Sans monter vous-même.'),
     L('كي ترجعو: موقفك هو هو. ابداو من الحل، والحدّ يبقى.','Quand vous reprenez : votre position est la même. Partez de la solution, la limite reste.')],
  I:[L('«لا.» بلطف أما بلا ضحك، حتى كان يحاول يلطّف الجو باش تتراجع.','« Non. » Gentiment mais sans rire, même s’il détend l’atmosphère pour vous faire céder.'),
     L('حدّ واضح: «كان نحكيو فيها قدّام الناس، نوقفو».','Une limite claire : « Si on en parle devant les autres, on arrête. »'),
     L('كان زاد: طبّق الحدّ، وخلّي الموضوع لوقت بيناتكم. ما تخلّيش العاطفة تقرّر بلاصتك.','S’il continue : appliquez la limite, et reportez à un moment à deux. Ne laissez pas l’émotion décider à votre place.'),
     L('من بعد: قلّو إنك تحبو، والموقف ما تبدّلش. الجوج صحيح مع بعض.','Après : dites-lui que vous l’aimez, et que la position n’a pas changé. Les deux sont vrais en même temps.')],
  S:[L('«لا.» بهدوء، وقول بوضوح إنو هذا موقف ثابت، موش «نشوفو».','« Non. » Calmement, en disant clairement que c’est une position ferme, pas un « on verra ».'),
     L('حدّ واضح: «كان تسكت وما تقولش اللي فيك، القرار نأخذو أنا».','Une limite claire : « Si tu te tais sans dire ce que tu penses, je prendrai la décision. »'),
     L('كان سكت: خوذ القرار كيما قلت، وقلّو. السكوت ما يعطّلش الحياة.','S’il se tait : prenez la décision comme annoncé, et dites-le-lui. Le silence ne bloque pas la vie.'),
     L('من بعد: طمّنو إنو العلاقة لاباس، أما القرار تأخذ.','Après : rassurez-le, la relation va bien, mais la décision est prise.')],
  C:[L('«لا، وهاو السبب.» وقائع، موش إحساس برك.','« Non, et voici la raison. » Des faits, pas seulement un ressenti.'),
     L('حدّ واضح: «نحكيو فيها مرّة وحدة اليوم، ومن بعد نقرّرو».','Une limite claire : « On en parle une fois aujourd’hui, puis on décide. »'),
     L('كان يرجع لنفس النقطة: «حكينا فيها، والقرار تأخذ.» ما تعاودش الحجج.','S’il revient au même point : « On en a parlé, la décision est prise. » Ne refaites pas l’argumentaire.'),
     L('من بعد: اكتبو القرار ولا قولوه بالضبط، باش ما يرجعش.','Après : écrivez ou formulez précisément la décision, pour qu’elle ne revienne pas.')]
 },
 team:{
  D:[L('«القرار هذا، وموش للنقاش.» قصير، في السر، تشوف في عينيه.','« La décision est prise, elle n’est pas en discussion. » Court, en privé, en le regardant.'),
     L('«كان ما يتعملش للـ[وقت]، [النتيجة: تنبيه مكتوب، سحب المهمة…]».','« Si ce n’est pas fait pour [date], [conséquence : avertissement écrit, retrait de la mission…]. »'),
     L('كان ما عملش: طبّق في نفس النهار، بهدوء. كان تتراجع، الفريق الكل يتعلّم إنو الكلام ما يسواش.','S’il ne le fait pas : appliquez le jour même, calmement. Si vous reculez, toute l’équipe apprend que vos paroles ne comptent pas.'),
     L('من بعد: هدف جديد واضح. كي يوصل، اعترف بالنتيجة.','Après : un nouvel objectif clair. Quand il l’atteint, reconnaissez le résultat.')],
  I:[L('«هذا مطلوب، وموش اختياري.» بلا ما تخلّي الجو اللطيف يذوّب الطلب.','« C’est demandé, ce n’est pas optionnel. » Sans laisser la bonne ambiance diluer la demande.'),
     L('«كان ما يتعملش، [النتيجة].» واكتبها في ميساج باش ما تتنساش.','« Si ce n’est pas fait, [conséquence]. » Et écrivez-le dans un message pour que ça ne s’oublie pas.'),
     L('كان ما عملش: طبّق في السر، موش قدّام الفريق. الحزم بلا إهانة.','S’il ne le fait pas : appliquez en privé, pas devant l’équipe. Ferme, sans humilier.'),
     L('من بعد: كي يلتزم، اعترف بيه قدّام الفريق.','Après : quand il tient l’engagement, reconnaissez-le devant l’équipe.')],
  S:[L('«هذا مطلوب منك، ونعرف إنك تنجم.» واضح، بلا تردّد في صوتك.','« C’est attendu de toi, et je sais que tu peux. » Clair, sans hésitation dans la voix.'),
     L('«كان ما يتعملش للـ[وقت]، [النتيجة].» مع الخطوات المكتوبة.','« Si ce n’est pas fait pour [date], [conséquence]. » Avec les étapes par écrit.'),
     L('كان ما عملش: طبّق، واسألو بالمباشر شنوّة عطّلو. ما تقبلش «إيه» بلا فعل.','S’il ne le fait pas : appliquez, et demandez-lui directement ce qui a bloqué. N’acceptez pas un « oui » sans action.'),
     L('من بعد: طمّنو على بلاصتو، والمطلوب يبقى هو هو.','Après : rassurez-le sur sa place, l’exigence reste la même.')],
  C:[L('«المعيار هذا، والآجال هذي.» بالأرقام والتواريخ.','« Le critère est celui-ci, le délai celui-là. » Chiffres et dates.'),
     L('«كان ما يتسلّمش في الوقت، [النتيجة]، حتى كان موش كامل 100%».','« Si ce n’est pas remis à temps, [conséquence], même si ce n’est pas parfait à 100 %. »'),
     L('كان عطّل باش يكمّل الكمال: «يكفي هكا، سلّم توّا.» وطبّق النتيجة كان ما سلّمش.','S’il bloque par perfectionnisme : « C’est suffisant, remets-le maintenant. » Et appliquez si ce n’est pas fait.'),
     L('من بعد: قيّم بالمعايير، موش بالإحساس.','Après : évaluez selon les critères, pas au ressenti.')]
 },
 boss:{
  D:[L('«هذا موقفي، وهاو علاش.» مباشر، بلا اعتذار وبلا تردّد.','« Voici ma position, et pourquoi. » Direct, sans excuse ni hésitation.'),
     L('حدّك المهني: «نجم نعمل [كذا]، أما [كذا] لا، خاطر [السبب]».','Votre limite professionnelle : « Je peux faire [ceci], mais pas [cela], parce que [raison]. »'),
     L('كان فرض: «باهي، ابعثلي القرار مكتوب.» هكا المسؤولية واضحة.','S’il impose : « D’accord, envoyez-moi la décision par écrit. » La responsabilité devient claire.'),
     L('من بعد: رجع بالأرقام. موقفك يتحترم كي يكون ثابت ومحسوب.','Après : revenez avec des chiffres. Une position est respectée quand elle est constante et chiffrée.')],
  I:[L('«نفهم الحماس، أما موقفي هذا.» بلطف وبثبات.','« Je comprends l’enthousiasme, mais ma position est celle-ci. » Aimable et ferme.'),
     L('حدّك: «نقبل [كذا] كان [شرط واضح]».','Votre limite : « J’accepte [ceci] si [condition claire]. »'),
     L('كان بدّل كلامو: ابعث ميساج يلخّص الاتفاق، ومن بعد طبّق اللي مكتوب.','S’il change d’avis : envoyez un message qui résume l’accord, puis appliquez ce qui est écrit.'),
     L('من بعد: حافظ على العلاقة، أما ما تتنازلش على الحدّ.','Après : gardez la relation, sans céder sur la limite.')],
  S:[L('«هذا موقفي.» بهدوء، أما بلا «يمكن» وبلا «نشوفو».','« C’est ma position. » Calmement, sans « peut-être » ni « on verra ».'),
     L('حدّك: «باش نخدم مليح، يلزمني [كذا]».','Votre limite : « Pour bien travailler, j’ai besoin de [ceci]. »'),
     L('كان تهرّب من القرار: اقترح تاريخ: «نرجعلك الخميس باش نقرّرو».','S’il fuit la décision : fixez une date : « Je reviens vers vous jeudi pour décider. »'),
     L('من بعد: رجع في التاريخ بالضبط. الحزم هو المتابعة.','Après : revenez exactement à la date. La fermeté, c’est le suivi.')],
  C:[L('«هذا موقفي، وهاو المعطيات.» ورقة واضحة.','« Voici ma position, et les données. » Une page claire.'),
     L('حدّك: «بلا [معطى ولا وسيلة]، ما نجمش نضمن النتيجة».','Votre limite : « Sans [donnée ou moyen], je ne peux pas garantir le résultat. »'),
     L('كان رفض: «شنوّة المعيار الناقص؟» وما تتنازلش على النقطة الأساسية.','S’il refuse : « Quel critère manque ? » Et ne cédez pas sur le point essentiel.'),
     L('من بعد: رجع بالمعطى الناقص بالضبط، ونفس الموقف.','Après : revenez avec exactement la donnée manquante, et la même position.')]
 },
 friend:{
  D:[L('«لا.» واضحة. الصحبة موش معناها نقول ديما إيه.','« Non. » Clairement. L’amitié ne veut pas dire toujours dire oui.'),
     L('حدّ: «كان تضغط عليّ، نوقفو الحديث».','Une limite : « Si tu me mets la pression, on arrête d’en parler. »'),
     L('كان زاد: وقّف الحديث كيما قلت.','S’il continue : arrêtez la discussion comme annoncé.'),
     L('من بعد: ارجعو عادي، والموقف يبقى.','Après : redevenez normaux, la position reste.')],
  I:[L('«لا.» بابتسامة أما بلا تردّد.','« Non. » Avec le sourire mais sans hésiter.'),
     L('حدّ: «كان تعاود تطلب، الجواب نفسو».','Une limite : « Si tu redemandes, la réponse sera la même. »'),
     L('كان زاد: نفس الجواب، بنفس الهدوء. ما تخلّيش الجماعة تضغط عليك.','S’il continue : même réponse, même calme. Ne cédez pas à la pression du groupe.'),
     L('من بعد: قلّو إنك تحب صحبتو، والموقف ما تبدّلش.','Après : dites-lui que vous tenez à lui, la position n’a pas changé.')],
  S:[L('«لا.» بلطف، أما بوضوح.','« Non. » Avec douceur, mais clairement.'),
     L('حدّ: «نحبك، أما هاذي ما نعملهاش».','Une limite : « Je t’aime bien, mais ça je ne le ferai pas. »'),
     L('كان تقلّق ولا سكت: ابقى على موقفك، وما تعتذرش على حدّك.','S’il se vexe ou se tait : gardez votre position, ne vous excusez pas de votre limite.'),
     L('من بعد: ابعثلو غدوة كيما العادة.','Après : écrivez-lui le lendemain comme d’habitude.')],
  C:[L('«لا، وهاو السبب.» مرّة وحدة.','« Non, et voici la raison. » Une seule fois.'),
     L('حدّ: «فهمت حججك، أما القرار متاعي».','Une limite : « J’ai compris tes arguments, mais la décision m’appartient. »'),
     L('كان ناقش برشا: ما تعاودش التبرير.','S’il argumente beaucoup : ne refaites pas la justification.'),
     L('من بعد: الموقف يبقى، والصحبة زادة.','Après : la position reste, l’amitié aussi.')]
 }
};

/* v5.17: firmness tuned to the person's keys (meta-programmes). how = how to frame it, say = example. */
var INS_MP_T = {t:L('🔑 الحزم بمفاتيحو','🔑 La fermeté avec ses clés'), none:L('زيد مفاتيحو (هدف/هروب، صورة/تفاصيل، رأيو/رأي الناس) في صفحتو باش الحزم يتأقلم معاه.','Ajoutez ses clés (but/problème, global/détail, avis interne/externe) dans sa fiche pour adapter la fermeté.')};
var INS_MP = {
 dir:{a:{how:L('قول النتيجة كحاجة يخسرها من هدفو، والوقوف كربح.','Présentez la conséquence comme un but qu’il perd, et l’arrêt comme un gain.'), say:L('كان توقف توّا، تربح [كذا]. كان تزيد، تخسرو.','Si tu arrêtes maintenant, tu gardes [ceci]. Si tu continues, tu le perds.')},
      b:{how:L('قول النتيجة كمشكل باش يصير، يتفاداه كان يوقف.','Présentez la conséquence comme un problème qui va arriver, qu’il évite en s’arrêtant.'), say:L('كان تزيد، باش يصير [مشكل]. وقّف توّا وما يصير شي.','Si tu continues, [problème] va arriver. Arrête maintenant et il n’arrivera rien.')}},
 scope:{a:{how:L('جملة وحدة، القاعدة العامة. بلا تفاصيل يتلهّى بيها.','Une seule phrase, le principe général. Pas de détails où il se perd.'), say:L('هنا ما نعيّطوش. نقطة.','Ici, on ne crie pas. Point.')},
        b:{how:L('شروط بالضبط: شنوّة، وقتاش، شنوّة يصير. ما تخلّيش بلاصة للتأويل.','Des conditions précises : quoi, quand, et ce qui se passe. Aucune place à l’interprétation.'), say:L('كان [كذا] ما يتعملش قبل [وقت]، [النتيجة].','Si [ceci] n’est pas fait avant [heure], alors [conséquence].')}},
 ref:{a:{how:L('ما تجيبش رأي الناس، يزيد يقاوم. خلّيه يحكم هو، والحدّ يبقى متاعك.','N’invoquez pas l’avis des autres, il résisterait plus. Laissez-le juger lui-même, la limite reste la vôtre.'), say:L('إنت تعرف إنو هذا موش صحيح. شنوّة تختار: توقف ولا [النتيجة]؟','Tu sais que ce n’est pas correct. Tu choisis : tu arrêtes, ou [conséquence] ?')},
      b:{how:L('ارتكز على مرجع من برّا: قاعدة الدار، الخدمة، شخص يحترمو.','Appuyez-vous sur une référence extérieure : la règle de la maison, du travail, une personne qu’il respecte.'), say:L('القاعدة في دارنا [ولا في الخدمة] هي هاذي، للكل.','La règle chez nous [ou au travail] est celle-ci, pour tout le monde.')}}
};
function insMpBox(mp){ var ids=['dir','scope','ref'].filter(function(id){ return mp&&(mp[id]==='a'||mp[id]==='b'); });
  if(!ids.length) return '<p class="small muted">🔑 '+t(INS_MP_T.none)+'</p>';
  return '<div class="insmp"><b>'+t(INS_MP_T.t)+'</b>'+ids.map(function(id){ var x=INS_MP[id][mp[id]];
    return '<div class="im"><span class="k">'+keyName(id,mp[id])+'</span><span>'+esc(t(x.how))+'</span>'+sayBox(x.say)+'</div>'; }).join('')+'</div>'; }
function insistBox(rel,k,mp,x){ if(x && !isFirm(rel,x)) return ''; var r=INSIST[rel]||INSIST.friend, st=r&&r[k]; if(!st) return '';
  return '<details class="ins"><summary>'+t(INS_T.t)+'</summary><p class="small muted">'+t(INS_T.d)+'</p><ol>'+st.map(function(x,i){ return '<li><b>'+t(INS_LBL[i])+' :</b> '+esc(t(x))+'</li>'; }).join('')+'</ol>'+(mp!==undefined?insMpBox(mp):'')+'</details>'; }

/* v5.18: the firmness block shows only where firmness is useful (refusal, insistence, limits, pressure). Keyed by the FR title. */
var FIRM={"child": ["Le matin : il ne veut pas se lever pour l’école", "Le téléphone et TikTok", "Il ne veut pas aller aux cours particuliers", "Il se dispute avec son frère ou sa sœur", "Il veut des baskets de marque très chères", "Il ne veut pas manger de légumes", "Il veille et veut se coucher tard", "Il veut sortir avec ses amis (ado)", "Il ne veut pas faire ses exercices", "Il a menti", "Il refuse d’aller à la crèche", "Il veut un chat ou un chien", "Il crie au magasin pour des bonbons", "Il veut une grande fête d’anniversaire", "L’ado veut se maquiller", "Il demande de l’argent de poche chaque jour", "Il veut jeûner alors qu’il est petit", "L’enfant refuse de faire ses devoirs", "L’ado qui refuse et s’oppose", "Le matin avant l’école", "Le temps d’écran", "L’heure du coucher", "Les frères et sœurs se disputent", "Le repas à table"], "spouse": ["Le téléphone à table", "Le match et le café entre amis le soir", "Les tâches : vaisselle, linge et courses", "La belle-mère se mêle de l’éducation des enfants", "Malade et refuse d’aller chez le médecin", "Les bouchons et l’énervement en voiture", "La jalousie à cause des messages du travail", "Les enfants dorment dans notre chambre", "Désaccord dans le couple", "La famille s’immisce dans l’éducation", "Partager les tâches à la maison"], "team": ["Quelqu’un arrive toujours en retard", "Deux personnes de l’équipe en conflit", "Un client furieux au téléphone", "La réunion du matin s’éternise sans résultat", "Toujours sur son téléphone perso", "Les objectifs du mois ne sont pas atteints", "Ils refusent le nouveau logiciel", "Les ragots dans l’équipe", "Une tâche que personne ne veut (l’inventaire)", "Quelqu’un se plaint toujours de la direction", "L’objection « c’est trop cher »", "Recadrer un collaborateur", "Conflit entre deux collaborateurs", "Le client demande une remise", "Un collaborateur souvent en retard", "Une réunion d’équipe qui dérape"], "boss": ["Il vous écrit le soir et le week-end", "Il vous rajoute du travail en plus", "Il vous demande de rester après l’heure", "Il présente votre idée comme la sienne", "Il vous critique devant les collègues", "Il change d’avis tous les jours", "Il demande quelque chose contre les procédures", "Le salaire ou les primes sont en retard", "Il vous confie une mission hors de vos attributions", "Dire non à une tâche de plus", "Désaccord sur les priorités"], "friend": ["Dire non sans blesser", "Un voisin bruyant", "Négocier un prix"]};
function isFirm(rel,x){ var l=FIRM[rel]; return !!(l&&x&&x.t&&l.indexOf(x.t.fr)>=0); }
