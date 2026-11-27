/**
 * Common situations, in 5 languages. Facts come from the sourced guides listed in `guides` (checked 26 Nov 2026).
 * Non-English text is a draft translation to be reviewed by native speakers.
 */
export const SITUATIONS = [
  {
    id: 'work-permit', icon: '🪪', guides: ['right-to-work', 'class-m-permit'], contacts: ['immigration', 'drs', 'rck'],
    text: {
      en: {
        title: 'I want to work legally',
        summary: 'Recognised refugees have the right to work (Refugees Act 2021, s.28(5)). For a formal job you currently need a Class M work permit. It is free.',
        steps: ['Make sure your Refugee ID is valid. If not, go to the Department of Refugee Services (DRS).', 'Get recognition letters from UNHCR and DRS, and a cover letter. An offer letter from an employer helps.', 'Apply for the free Class M permit on eCitizen: Directorate of Immigration Services > eFNS > Permit Class M.', 'Do not start formal work until the permit is issued. Keep a copy and note the expiry date.', 'Start renewing about 3 months before it expires.'],
      },
      sw: {
        title: 'Nataka kufanya kazi kihalali',
        summary: 'Wakimbizi waliotambuliwa wana haki ya kufanya kazi (Sheria ya Wakimbizi 2021, kifungu 28(5)). Kwa kazi rasmi kwa sasa unahitaji kibali cha kazi cha Class M. Ni bure.',
        steps: ['Hakikisha kitambulisho chako cha mkimbizi ni halali. Kama si halali, nenda Idara ya Huduma za Wakimbizi (DRS).', 'Pata barua za utambuzi kutoka UNHCR na DRS, pamoja na barua ya maelezo. Barua ya ofa ya kazi kutoka kwa mwajiri husaidia.', 'Omba kibali cha bure cha Class M kwenye eCitizen: Directorate of Immigration Services > eFNS > Permit Class M.', 'Usianze kazi rasmi hadi kibali kitolewe. Weka nakala na uandike tarehe ya mwisho wa kibali.', 'Anza kukifanya upya takriban miezi 3 kabla hakijaisha.'],
      },
      so: {
        title: 'Waxaan rabaa inaan si sharci ah u shaqeeyo',
        summary: 'Qaxootiga la aqoonsaday waxay xaq u leeyihiin inay shaqeeyaan (Sharciga Qaxootiga 2021, qodobka 28(5)). Shaqo rasmi ah hadda waxaad u baahan tahay ruqsadda shaqada Class M. Waa bilaash.',
        steps: ['Hubi in aqoonsigaaga qaxootiga uu ansax yahay. Haddii kale, tag Waaxda Adeegyada Qaxootiga (DRS).', 'Ka hel warqadaha aqoonsiga UNHCR iyo DRS, iyo warqad hordhac ah. Warqadda dalabka shaqada ee loo-shaqeeyaha ayaa caawisa.', 'Ka codso ruqsadda bilaashka ah ee Class M eCitizen: Directorate of Immigration Services > eFNS > Permit Class M.', 'Ha bilaabin shaqo rasmi ah ilaa ruqsadda la bixiyo. Hayso nuqul oo qor taariikhda ay dhacayso.', 'Bilow cusboonaysiinta qiyaastii 3 bilood ka hor inta aysan dhicin.'],
      },
      ar: {
        title: 'أريد أن أعمل بشكل قانوني',
        summary: 'للاجئين المعترف بهم الحق في العمل (قانون اللاجئين 2021، المادة 28(5)). للعمل الرسمي تحتاج حالياً إلى تصريح العمل من الفئة Class M، وهو مجاني.',
        steps: ['تأكد من أن بطاقة هوية اللاجئ سارية. إن لم تكن، توجه إلى إدارة خدمات اللاجئين (DRS).', 'احصل على رسائل اعتراف من المفوضية (UNHCR) وإدارة خدمات اللاجئين، ورسالة تغطية. رسالة عرض عمل من صاحب العمل تساعد.', 'قدّم طلب تصريح Class M المجاني عبر eCitizen: Directorate of Immigration Services > eFNS > Permit Class M.', 'لا تبدأ العمل الرسمي قبل صدور التصريح. احتفظ بنسخة وسجّل تاريخ انتهائه.', 'ابدأ التجديد قبل نحو 3 أشهر من انتهائه.'],
      },
      fr: {
        title: 'Je veux travailler légalement',
        summary: 'Les réfugiés reconnus ont le droit de travailler (Loi sur les réfugiés 2021, art. 28(5)). Pour un emploi formel, il faut actuellement un permis de travail Class M. Il est gratuit.',
        steps: ['Vérifiez que votre carte de réfugié est valide. Sinon, adressez-vous au Département des services aux réfugiés (DRS).', 'Obtenez les lettres de reconnaissance du HCR (UNHCR) et du DRS, ainsi qu\'une lettre de motivation. Une lettre d\'offre d\'un employeur aide.', 'Demandez le permis Class M gratuit sur eCitizen : Directorate of Immigration Services > eFNS > Permit Class M.', 'Ne commencez pas un emploi formel avant la délivrance du permis. Gardez une copie et notez la date d\'expiration.', 'Commencez le renouvellement environ 3 mois avant l\'expiration.'],
      },
    },
  },
  {
    id: 'permit-delay', icon: '⏳', guides: ['court-ruling-2026', 'class-m-permit', 'free-legal-aid'], contacts: ['rck', 'kituo', 'nlas'],
    text: {
      en: {
        title: 'My work permit is delayed or refused',
        summary: 'In a 2026 ruling the High Court ordered that refugee work-permit applications lodged before the judgment be decided within 180 days of it being served, and that every refusal come with written reasons.',
        steps: ['Keep your application receipt and write down the date you applied.', 'If you have waited a long time, ask the Directorate of Immigration Services in writing for a decision.', 'If you are refused, ask for the written reasons.', 'Contact a free legal aid organisation quickly - they can advise on next steps and deadlines.'],
      },
      sw: {
        title: 'Kibali changu cha kazi kimechelewa au kimekataliwa',
        summary: 'Katika uamuzi wa 2026, Mahakama Kuu iliamuru kwamba maombi ya vibali vya kazi vya wakimbizi yaliyowasilishwa kabla ya hukumu yaamuliwe ndani ya siku 180 baada ya hukumu kuwasilishwa, na kila kukataliwa kuje na sababu zilizoandikwa.',
        steps: ['Weka risiti ya ombi lako na uandike tarehe uliyoomba.', 'Ikiwa umesubiri muda mrefu, omba uamuzi kwa maandishi kutoka Directorate of Immigration Services.', 'Ukikataliwa, omba sababu zilizoandikwa.', 'Wasiliana haraka na shirika la msaada wa kisheria bure - wanaweza kukushauri kuhusu hatua zinazofuata na muda wa mwisho.'],
      },
      so: {
        title: 'Ruqsadda shaqadaydu way dib u dhacday ama waa la diiday',
        summary: 'Go\'aan 2026 ah, Maxkamadda Sare waxay amartay in codsiyada ruqsadaha shaqada ee qaxootiga ee la gudbiyay ka hor xukunka lagu go\'aamiyo 180 maalmood gudahood laga bilaabo marka xukunka la gudbiyo, iyo in diidmo kasta ay la timaado sababo qoran.',
        steps: ['Hayso rasiidka codsigaaga oo qor taariikhda aad codsatay.', 'Haddii aad muddo dheer sugtay, si qoraal ah uga codso go\'aan Directorate of Immigration Services.', 'Haddii lagu diido, weydii sababaha qoran.', 'Si degdeg ah ula xiriir urur bixiya caawimo sharci oo bilaash ah - waxay kugula talin karaan tallaabooyinka xiga iyo waqtiyada kama dambaysta ah.'],
      },
      ar: {
        title: 'تأخر تصريح عملي أو تم رفضه',
        summary: 'في حكم صدر عام 2026، أمرت المحكمة العليا بالبت في طلبات تصاريح عمل اللاجئين المقدمة قبل الحكم خلال 180 يوماً من إعلانه، وبأن يكون كل رفض مصحوباً بأسباب مكتوبة.',
        steps: ['احتفظ بإيصال طلبك واكتب تاريخ تقديمه.', 'إذا انتظرت طويلاً، اطلب كتابياً من مديرية خدمات الهجرة إصدار قرار.', 'إذا رُفض طلبك، اطلب الأسباب مكتوبة.', 'تواصل بسرعة مع منظمة تقدم مساعدة قانونية مجانية - يمكنها إرشادك بشأن الخطوات التالية والمواعيد النهائية.'],
      },
      fr: {
        title: 'Mon permis de travail est retardé ou refusé',
        summary: 'Dans une décision de 2026, la Haute Cour a ordonné que les demandes de permis de travail de réfugiés déposées avant le jugement soient tranchées dans les 180 jours suivant sa signification, et que tout refus soit motivé par écrit.',
        steps: ['Gardez le reçu de votre demande et notez la date de dépôt.', 'Si vous attendez depuis longtemps, demandez par écrit une décision à la Directorate of Immigration Services.', 'En cas de refus, demandez les motifs par écrit.', 'Contactez rapidement une organisation d\'aide juridique gratuite - elle peut vous conseiller sur les prochaines étapes et les délais.'],
      },
    },
  },
  {
    id: 'asylum-seeker', icon: '🕊️', guides: ['asylum-seekers', 'free-legal-aid'], contacts: ['drs', 'unhcr', 'rck'],
    text: {
      en: {
        title: 'I am still waiting for refugee status',
        summary: 'The right to work and the Class M permit are for recognised refugees. We found no published route for asylum seekers to get a Class M permit.',
        steps: ['Follow up your refugee status decision with the Department of Refugee Services (DRS).', 'Keep your asylum seeker pass valid and with you.', 'If the decision is delayed for a long time, ask a free legal aid organisation for help.', 'Meanwhile, keep your certificates safe and build your skills so you are ready when you are recognised.'],
      },
      sw: {
        title: 'Bado ninasubiri hadhi ya ukimbizi',
        summary: 'Haki ya kufanya kazi na kibali cha Class M ni kwa wakimbizi waliotambuliwa. Hatukupata njia iliyochapishwa kwa waomba hifadhi kupata kibali cha Class M.',
        steps: ['Fuatilia uamuzi wa hadhi yako ya ukimbizi katika Idara ya Huduma za Wakimbizi (DRS).', 'Hakikisha pasi yako ya mwomba hifadhi ni halali na uwe nayo.', 'Uamuzi ukichelewa kwa muda mrefu, omba msaada kutoka shirika la msaada wa kisheria bure.', 'Wakati huo, tunza vyeti vyako na ujenge ujuzi wako ili uwe tayari utakapotambuliwa.'],
      },
      so: {
        title: 'Weli waxaan sugayaa aqoonsiga qaxootinimada',
        summary: 'Xaqa shaqada iyo ruqsadda Class M waxaa leh qaxootiga la aqoonsaday. Ma helin waddo la daabacay oo magangalyo-doonku ku helaan ruqsadda Class M.',
        steps: ['La soco go\'aanka aqoonsigaaga qaxootinimo Waaxda Adeegyada Qaxootiga (DRS).', 'Kaarka magangalyo-doonka ha ahaado mid ansax ah oo had iyo jeer wato.', 'Haddii go\'aanku muddo dheer dib u dhaco, caawimo ka codso urur bixiya caawimo sharci oo bilaash ah.', 'Inta lagu jiro, ilaali shahaadooyinkaaga oo kor u qaad xirfadahaaga si aad diyaar ugu noqoto marka lagu aqoonsado.'],
      },
      ar: {
        title: 'ما زلت أنتظر صفة اللاجئ',
        summary: 'الحق في العمل وتصريح Class M مخصصان للاجئين المعترف بهم. لم نجد طريقاً منشوراً لحصول طالبي اللجوء على تصريح Class M.',
        steps: ['تابع قرار تحديد صفة اللاجئ لدى إدارة خدمات اللاجئين (DRS).', 'احرص على أن تكون وثيقة طالب اللجوء سارية واحملها معك.', 'إذا تأخر القرار طويلاً، اطلب المساعدة من منظمة تقدم مساعدة قانونية مجانية.', 'في الأثناء، حافظ على شهاداتك وطوّر مهاراتك لتكون مستعداً عند الاعتراف بك.'],
      },
      fr: {
        title: 'J\'attends encore le statut de réfugié',
        summary: 'Le droit de travailler et le permis Class M sont réservés aux réfugiés reconnus. Nous n\'avons trouvé aucune procédure publiée permettant aux demandeurs d\'asile d\'obtenir un permis Class M.',
        steps: ['Suivez la décision sur votre statut de réfugié auprès du Département des services aux réfugiés (DRS).', 'Gardez votre document de demandeur d\'asile valide et sur vous.', 'Si la décision tarde beaucoup, demandez l\'aide d\'une organisation d\'aide juridique gratuite.', 'En attendant, conservez vos diplômes et développez vos compétences pour être prêt une fois reconnu.'],
      },
    },
  },
  {
    id: 'unpaid-dismissed', icon: '⚖️', guides: ['workers-rights', 'contracts-equality', 'free-legal-aid'], contacts: ['labour', 'nlas', 'kituo', 'rck'],
    text: {
      en: {
        title: 'My employer did not pay me or dismissed me',
        summary: 'Refugee workers have the same protections as other employees. For unfair dismissal you can complain to a labour officer within three months (Employment Act s.47).',
        steps: ['Write down the dates you worked and the amounts owed. Keep payslips, messages and payment records.', 'Ask your employer in writing to pay, and keep a copy.', 'Go to the county labour office. You do not need a lawyer before the labour officer.', 'For dismissal, complain within three months of the date you were dismissed.', 'Ask a free legal aid organisation to help you prepare.'],
      },
      sw: {
        title: 'Mwajiri wangu hakunilipa au alinifukuza kazi',
        summary: 'Wafanyakazi wakimbizi wana kinga sawa na wafanyakazi wengine. Kwa kufukuzwa kazi isivyo haki, unaweza kulalamika kwa afisa wa kazi ndani ya miezi mitatu (Sheria ya Ajira kifungu 47).',
        steps: ['Andika tarehe ulizofanya kazi na kiasi unachodai. Weka hati za mshahara, ujumbe na rekodi za malipo.', 'Mwombe mwajiri wako kwa maandishi akulipe, na uweke nakala.', 'Nenda ofisi ya kazi ya kaunti. Huhitaji wakili mbele ya afisa wa kazi.', 'Kwa kufukuzwa kazi, lalamika ndani ya miezi mitatu tangu tarehe ulipofukuzwa.', 'Omba shirika la msaada wa kisheria bure likusaidie kujiandaa.'],
      },
      so: {
        title: 'Loo-shaqeeyahaygu ima siin mushaharkii ama shaqada ayuu iga eryay',
        summary: 'Shaqaalaha qaxootiga ah waxay leeyihiin ilaalin la mid ah shaqaalaha kale. Eryid aan cadaalad ahayn, waxaad ka cabanaysaa sarkaalka shaqada saddex bilood gudahood (Sharciga Shaqada qodobka 47).',
        steps: ['Qor taariikhaha aad shaqaysay iyo lacagta lagugu leeyahay. Hayso warqadaha mushaharka, fariimaha iyo diiwaanka lacag bixinta.', 'Si qoraal ah uga codso loo-shaqeeyahaaga inuu ku bixiyo, oo hayso nuqul.', 'Tag xafiiska shaqada ee degmada. Uma baahnid qareen marka aad hor tagayso sarkaalka shaqada.', 'Eryidda, ka cabo saddex bilood gudahood laga bilaabo taariikhda lagu eryay.', 'Ka codso urur bixiya caawimo sharci oo bilaash ah inuu kaa caawiyo diyaargarowga.'],
      },
      ar: {
        title: 'لم يدفع لي صاحب العمل أو فصلني',
        summary: 'يتمتع العمال اللاجئون بنفس الحماية التي يتمتع بها الموظفون الآخرون. في حالة الفصل التعسفي يمكنك تقديم شكوى إلى مسؤول العمل خلال ثلاثة أشهر (قانون العمل، المادة 47).',
        steps: ['اكتب تواريخ عملك والمبالغ المستحقة لك. احتفظ بقسائم الراتب والرسائل وسجلات الدفع.', 'اطلب من صاحب العمل كتابياً أن يدفع لك، واحتفظ بنسخة.', 'توجه إلى مكتب العمل في المقاطعة. لا تحتاج إلى محامٍ أمام مسؤول العمل.', 'في حالة الفصل، قدّم الشكوى خلال ثلاثة أشهر من تاريخ فصلك.', 'اطلب من منظمة تقدم مساعدة قانونية مجانية مساعدتك في التحضير.'],
      },
      fr: {
        title: 'Mon employeur ne m\'a pas payé ou m\'a licencié',
        summary: 'Les travailleurs réfugiés ont les mêmes protections que les autres salariés. En cas de licenciement abusif, vous pouvez porter plainte auprès d\'un inspecteur du travail dans les trois mois (Loi sur l\'emploi, art. 47).',
        steps: ['Notez les dates travaillées et les montants dus. Gardez les bulletins de paie, les messages et les preuves de paiement.', 'Demandez par écrit à votre employeur de payer, et gardez une copie.', 'Allez au bureau du travail du comté. Vous n\'avez pas besoin d\'avocat devant l\'inspecteur du travail.', 'En cas de licenciement, portez plainte dans les trois mois suivant la date du licenciement.', 'Demandez à une organisation d\'aide juridique gratuite de vous aider à préparer votre dossier.'],
      },
    },
  },
  {
    id: 'job-contract', icon: '📝', guides: ['contracts-equality', 'paye'], contacts: ['labour', 'kituo'],
    text: {
      en: {
        title: 'I got a job offer or a contract',
        summary: 'A job of three months or more needs a written contract (Employment Act s.9). You must get the same pay and conditions as other staff in the same role.',
        steps: ['Ask for the contract in writing, explained in a language you understand.', 'Check the pay, hours, leave, start date and notice period. Use "Explain a document" if anything is unclear.', 'Get a signed copy and keep it safe.', 'Your employer should register you with NSSF and SHA and give you a payslip every month.'],
      },
      sw: {
        title: 'Nimepata ofa ya kazi au mkataba',
        summary: 'Kazi ya miezi mitatu au zaidi inahitaji mkataba wa maandishi (Sheria ya Ajira kifungu 9). Lazima upate mshahara na masharti sawa na wafanyakazi wengine wa kazi hiyo hiyo.',
        steps: ['Omba mkataba kwa maandishi, ukielezwa kwa lugha unayoielewa.', 'Angalia mshahara, saa za kazi, likizo, tarehe ya kuanza na muda wa notisi. Tumia "Eleza hati" ikiwa kuna kitu kisicho wazi.', 'Pata nakala iliyotiwa sahihi na uitunze.', 'Mwajiri wako anapaswa kukusajili NSSF na SHA na kukupa hati ya mshahara kila mwezi.'],
      },
      so: {
        title: 'Waxaan helay dalab shaqo ama qandaraas',
        summary: 'Shaqo saddex bilood ama ka badan waxay u baahan tahay qandaraas qoran (Sharciga Shaqada qodobka 9). Waa inaad hesho mushahar iyo shuruudo la mid ah shaqaalaha kale ee isla shaqadaas haya.',
        steps: ['Codso qandaraaska oo qoran, laguuguna sharaxay luqad aad fahanto.', 'Hubi mushaharka, saacadaha, fasaxa, taariikhda bilowga iyo muddada ogeysiiska. Isticmaal "Sharax dukumeenti" haddii wax aan caddayn.', 'Hel nuqul la saxiixay oo si fiican u hayso.', 'Loo-shaqeeyahaagu waa inuu kaa diiwaangeliyaa NSSF iyo SHA oo bil kasta ku siiyaa warqadda mushaharka.'],
      },
      ar: {
        title: 'حصلت على عرض عمل أو عقد',
        summary: 'يتطلب العمل لمدة ثلاثة أشهر أو أكثر عقداً مكتوباً (قانون العمل، المادة 9). يجب أن تحصل على نفس الأجر والشروط التي يحصل عليها الموظفون الآخرون في الوظيفة نفسها.',
        steps: ['اطلب العقد مكتوباً ومشروحاً بلغة تفهمها.', 'تحقق من الأجر وساعات العمل والإجازات وتاريخ البدء ومدة الإشعار. استخدم "شرح مستند" إذا كان هناك شيء غير واضح.', 'احصل على نسخة موقّعة واحتفظ بها.', 'يجب أن يسجلك صاحب العمل في NSSF وSHA وأن يعطيك قسيمة راتب كل شهر.'],
      },
      fr: {
        title: 'J\'ai reçu une offre d\'emploi ou un contrat',
        summary: 'Un emploi de trois mois ou plus nécessite un contrat écrit (Loi sur l\'emploi, art. 9). Vous devez recevoir le même salaire et les mêmes conditions que les autres employés au même poste.',
        steps: ['Demandez le contrat par écrit, expliqué dans une langue que vous comprenez.', 'Vérifiez le salaire, les horaires, les congés, la date de début et le préavis. Utilisez « Expliquer un document » si quelque chose n\'est pas clair.', 'Obtenez une copie signée et conservez-la.', 'Votre employeur doit vous inscrire à la NSSF et à la SHA et vous remettre un bulletin de paie chaque mois.'],
      },
    },
  },
  {
    id: 'kra-tax', icon: '🧾', guides: ['kra-pin-refugees', 'paye'], contacts: ['kra', 'drs'],
    text: {
      en: {
        title: 'I need a KRA PIN or have a tax question',
        summary: 'A KRA PIN is needed for a salary, bank accounts and many formal transactions. Refugees can apply with a valid Refugee ID.',
        steps: ['Get an introduction letter from the Department of Refugee Services (DRS).', 'Apply on iTax with your Refugee ID (original and copy). If employed, add an employer letter.', 'Keep the acknowledgement receipt.', 'If you are employed, check your payslip: PAYE, NSSF, SHIF and the Housing Levy are deducted every month.'],
      },
      sw: {
        title: 'Nahitaji KRA PIN au nina swali la ushuru',
        summary: 'KRA PIN inahitajika kwa mshahara, akaunti za benki na shughuli nyingi rasmi. Wakimbizi wanaweza kuomba kwa kitambulisho halali cha mkimbizi.',
        steps: ['Pata barua ya utambulisho kutoka Idara ya Huduma za Wakimbizi (DRS).', 'Omba kwenye iTax kwa kitambulisho chako cha mkimbizi (asili na nakala). Ukiwa umeajiriwa, ongeza barua ya mwajiri.', 'Weka risiti ya uthibitisho.', 'Ukiwa umeajiriwa, angalia hati yako ya mshahara: PAYE, NSSF, SHIF na Housing Levy hukatwa kila mwezi.'],
      },
      so: {
        title: 'Waxaan u baahanahay KRA PIN ama waxaan qabaa su\'aal canshuur',
        summary: 'KRA PIN waxaa loo baahan yahay mushaharka, akoonnada bangiga iyo macaamillo badan oo rasmi ah. Qaxootigu waxay ku codsan karaan aqoonsi qaxooti oo ansax ah.',
        steps: ['Ka hel warqad hordhac ah Waaxda Adeegyada Qaxootiga (DRS).', 'Ka codso iTax adigoo isticmaalaya aqoonsigaaga qaxootiga (asalka iyo nuqul). Haddii aad shaqaysid, ku dar warqad loo-shaqeeye.', 'Hayso rasiidka xaqiijinta.', 'Haddii aad shaqaysid, hubi warqadda mushaharkaaga: PAYE, NSSF, SHIF iyo Housing Levy ayaa bil kasta laga jaraa.'],
      },
      ar: {
        title: 'أحتاج إلى رقم KRA PIN أو لدي سؤال ضريبي',
        summary: 'رقم KRA PIN مطلوب للراتب والحسابات المصرفية والعديد من المعاملات الرسمية. يمكن للاجئين التقدم ببطاقة هوية لاجئ سارية.',
        steps: ['احصل على رسالة تعريف من إدارة خدمات اللاجئين (DRS).', 'قدّم الطلب عبر iTax ببطاقة هوية اللاجئ (الأصل ونسخة). إذا كنت موظفاً، أضف رسالة من صاحب العمل.', 'احتفظ بإيصال الاستلام.', 'إذا كنت موظفاً، تحقق من قسيمة راتبك: تُقتطع PAYE وNSSF وSHIF وHousing Levy كل شهر.'],
      },
      fr: {
        title: 'J\'ai besoin d\'un KRA PIN ou j\'ai une question d\'impôt',
        summary: 'Le KRA PIN est nécessaire pour un salaire, un compte bancaire et de nombreuses démarches officielles. Les réfugiés peuvent en faire la demande avec une carte de réfugié valide.',
        steps: ['Obtenez une lettre d\'introduction du Département des services aux réfugiés (DRS).', 'Faites la demande sur iTax avec votre carte de réfugié (original et copie). Si vous êtes salarié, ajoutez une lettre de l\'employeur.', 'Gardez l\'accusé de réception.', 'Si vous êtes salarié, vérifiez votre bulletin de paie : PAYE, NSSF, SHIF et Housing Levy sont retenus chaque mois.'],
      },
    },
  },
  {
    id: 'sim-bank', icon: '📱', guides: ['payments-banking', 'kra-pin-refugees'], contacts: ['drs', 'unhcr'],
    text: {
      en: {
        title: 'I need a SIM card, mobile money or a bank account',
        summary: 'Since 2025 (Legal Notice 90 of 2025) the Refugee ID is a valid document for SIM registration, which opens mobile money. Bank requirements vary.',
        steps: ['Take your Refugee ID to an official shop of the mobile operator and register a SIM in your own name.', 'Stop using SIM cards registered with someone else\'s ID - the money on them legally belongs to that person.', 'For a bank account, ask the bank what it needs. Many ask for a Refugee ID and a KRA PIN.', 'Ask to be paid only into accounts in your own name.'],
      },
      sw: {
        title: 'Nahitaji laini ya simu, pesa za simu au akaunti ya benki',
        summary: 'Tangu 2025 (Legal Notice 90 ya 2025) kitambulisho cha mkimbizi ni hati halali ya kusajili laini ya simu, ambayo hufungua pesa za simu. Mahitaji ya benki hutofautiana.',
        steps: ['Peleka kitambulisho chako cha mkimbizi kwenye duka rasmi la kampuni ya simu na usajili laini kwa jina lako.', 'Acha kutumia laini zilizosajiliwa kwa kitambulisho cha mtu mwingine - pesa zilizomo kisheria ni za mtu huyo.', 'Kwa akaunti ya benki, uliza benki inahitaji nini. Nyingi huomba kitambulisho cha mkimbizi na KRA PIN.', 'Omba ulipwe tu kwenye akaunti zilizo kwa jina lako.'],
      },
      so: {
        title: 'Waxaan u baahanahay SIM kaar, lacag mobile ah ama akoon bangi',
        summary: 'Laga soo bilaabo 2025 (Legal Notice 90 ee 2025) aqoonsiga qaxootigu waa dukumeenti ansax ah oo lagu diiwaangeliyo SIM, taas oo furta lacagta mobile-ka. Shuruudaha bangiyadu way kala duwan yihiin.',
        steps: ['Aqoonsigaaga qaxootiga u qaado dukaanka rasmiga ah ee shirkadda isgaarsiinta oo SIM ku diiwaangeli magacaaga.', 'Jooji isticmaalka SIM kaararka lagu diiwaangeliyay aqoonsi qof kale - lacagta ku jirta sharci ahaan waa tan qofkaas.', 'Akoon bangi, weydii bangiga waxa uu u baahan yahay. Badankood waxay codsadaan aqoonsi qaxooti iyo KRA PIN.', 'Codso in lagu bixiyo oo keliya akoonno magacaaga ah.'],
      },
      ar: {
        title: 'أحتاج إلى شريحة هاتف أو محفظة هاتف أو حساب مصرفي',
        summary: 'منذ عام 2025 (الإشعار القانوني رقم 90 لسنة 2025) أصبحت بطاقة هوية اللاجئ وثيقة صالحة لتسجيل شريحة الهاتف، ما يتيح استخدام المال عبر الهاتف. تختلف متطلبات البنوك.',
        steps: ['خذ بطاقة هوية اللاجئ إلى متجر رسمي لشركة الاتصالات وسجّل شريحة باسمك.', 'توقف عن استخدام شرائح مسجلة بهوية شخص آخر - المال الموجود عليها يعود قانونياً لذلك الشخص.', 'لفتح حساب مصرفي، اسأل البنك عن متطلباته. كثير منها يطلب هوية اللاجئ ورقم KRA PIN.', 'اطلب أن يُدفع لك فقط في حسابات باسمك.'],
      },
      fr: {
        title: 'J\'ai besoin d\'une carte SIM, d\'argent mobile ou d\'un compte bancaire',
        summary: 'Depuis 2025 (Legal Notice 90 de 2025), la carte de réfugié est un document valide pour enregistrer une SIM, ce qui donne accès à l\'argent mobile. Les exigences des banques varient.',
        steps: ['Présentez votre carte de réfugié dans une boutique officielle de l\'opérateur et enregistrez une SIM à votre nom.', 'Cessez d\'utiliser des SIM enregistrées avec la carte d\'une autre personne - l\'argent dessus lui appartient légalement.', 'Pour un compte bancaire, demandez à la banque ce qu\'il faut. Beaucoup demandent une carte de réfugié et un KRA PIN.', 'Demandez à être payé uniquement sur des comptes à votre nom.'],
      },
    },
  },
  {
    id: 'job-elsewhere', icon: '🧭', guides: ['movement-location'], contacts: ['drs', 'rck'],
    text: {
      en: {
        title: 'The job is in another town',
        summary: 'Refugees generally remain legally restricted to designated areas (for example Kakuma, Kalobeyei, Dadaab or an approved urban registration).',
        steps: ['Before you travel, ask the Department of Refugee Services (DRS) about a movement pass or a transfer of your registration.', 'Carry your Refugee ID and any pass when you travel.', 'Ask the employer whether remote work is possible.', 'If you are stopped or detained, ask for legal aid - RCK monitors arrests and detention.'],
      },
      sw: {
        title: 'Kazi iko mji mwingine',
        summary: 'Kwa kawaida wakimbizi wanabaki wamezuiliwa kisheria katika maeneo maalum (kwa mfano Kakuma, Kalobeyei, Dadaab au usajili ulioidhinishwa wa mjini).',
        steps: ['Kabla ya kusafiri, uliza Idara ya Huduma za Wakimbizi (DRS) kuhusu pasi ya kusafiri au kuhamisha usajili wako.', 'Beba kitambulisho chako cha mkimbizi na pasi yoyote unaposafiri.', 'Uliza mwajiri kama kazi ya mbali inawezekana.', 'Ukisimamishwa au kuzuiliwa, omba msaada wa kisheria - RCK hufuatilia ukamataji na kuzuiliwa.'],
      },
      so: {
        title: 'Shaqadu waxay ku taal magaalo kale',
        summary: 'Guud ahaan qaxootigu sharci ahaan waxay ku xaddidan yihiin meelo go\'an (tusaale Kakuma, Kalobeyei, Dadaab ama diiwaangelin magaalo oo la oggolaaday).',
        steps: ['Ka hor intaadan safrin, weydii Waaxda Adeegyada Qaxootiga (DRS) ruqsad socod ama u wareejinta diiwaangelintaada.', 'Qaado aqoonsigaaga qaxootiga iyo ruqsad kasta marka aad safrayso.', 'Weydii loo-shaqeeyaha haddii shaqo fog (remote) ay suurtagal tahay.', 'Haddii lagu joojiyo ama lagu xiro, codso caawimo sharci - RCK waxay la socotaa xarigga iyo xabsiga.'],
      },
      ar: {
        title: 'العمل في مدينة أخرى',
        summary: 'يظل اللاجئون عموماً مقيدين قانونياً بمناطق محددة (مثل كاكوما وكالوبيي وداداب أو تسجيل حضري معتمد).',
        steps: ['قبل السفر، اسأل إدارة خدمات اللاجئين (DRS) عن تصريح تنقل أو نقل تسجيلك.', 'احمل بطاقة هوية اللاجئ وأي تصريح عند السفر.', 'اسأل صاحب العمل إن كان العمل عن بُعد ممكناً.', 'إذا تم توقيفك أو احتجازك، اطلب مساعدة قانونية - تراقب منظمة RCK حالات الاعتقال والاحتجاز.'],
      },
      fr: {
        title: 'Le travail est dans une autre ville',
        summary: 'Les réfugiés restent en général légalement limités à des zones désignées (par exemple Kakuma, Kalobeyei, Dadaab ou un enregistrement urbain approuvé).',
        steps: ['Avant de voyager, demandez au Département des services aux réfugiés (DRS) un laissez-passer ou le transfert de votre enregistrement.', 'Ayez sur vous votre carte de réfugié et tout laissez-passer pendant le voyage.', 'Demandez à l\'employeur si le télétravail est possible.', 'Si vous êtes arrêté ou détenu, demandez une aide juridique - RCK surveille les arrestations et la détention.'],
      },
    },
  },
]
