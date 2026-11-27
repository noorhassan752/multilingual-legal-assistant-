/**
 * Short rights facts and help contacts, in 5 languages. Each right links to the guide that holds its sources.
 * Non-English text is a draft translation to be reviewed by native speakers.
 */
export const RIGHTS = [
  {
    id: 'work', guide: 'right-to-work',
    text: {
      en: ['You have the right to work', 'Recognised refugees may take a job, run a business or practise a profession (Refugees Act 2021, s.28(5)).'],
      sw: ['Una haki ya kufanya kazi', 'Wakimbizi waliotambuliwa wanaweza kuajiriwa, kuendesha biashara au kufanya taaluma (Sheria ya Wakimbizi 2021, kifungu 28(5)).'],
      so: ['Waxaad xaq u leedahay inaad shaqaysid', 'Qaxootiga la aqoonsaday waxay qaadan karaan shaqo, maamuli karaan ganacsi ama ku shaqayn karaan xirfad (Sharciga Qaxootiga 2021, qodobka 28(5)).'],
      ar: ['لك الحق في العمل', 'يجوز للاجئين المعترف بهم العمل أو إدارة مشروع تجاري أو ممارسة مهنة (قانون اللاجئين 2021، المادة 28(5)).'],
      fr: ['Vous avez le droit de travailler', 'Les réfugiés reconnus peuvent occuper un emploi, gérer une entreprise ou exercer une profession (Loi sur les réfugiés 2021, art. 28(5)).'],
    },
  },
  {
    id: 'free-permit', guide: 'class-m-permit',
    text: {
      en: ['The Class M permit is free', 'Nobody should charge you for it. Apply yourself on eCitizen (eFNS). Never pay someone who promises a faster permit.'],
      sw: ['Kibali cha Class M ni bure', 'Hakuna anayepaswa kukutoza. Omba mwenyewe kwenye eCitizen (eFNS). Usimlipe mtu anayeahidi kibali haraka.'],
      so: ['Ruqsadda Class M waa bilaash', 'Qofna lacag kaama qaadi karo. Adigu ka codso eCitizen (eFNS). Weligaa ha siin lacag qof kuu ballan qaadaya ruqsad degdeg ah.'],
      ar: ['تصريح Class M مجاني', 'لا يجوز لأحد أن يطلب منك مالاً مقابله. قدّم الطلب بنفسك عبر eCitizen (eFNS). لا تدفع أبداً لمن يعدك بتصريح أسرع.'],
      fr: ['Le permis Class M est gratuit', 'Personne ne doit vous le faire payer. Faites la demande vous-même sur eCitizen (eFNS). Ne payez jamais quelqu\'un qui promet un permis plus rapide.'],
    },
  },
  {
    id: 'equal', guide: 'contracts-equality',
    text: {
      en: ['Equal pay and treatment', 'You must get the same pay, leave and protections as other workers in the same job. Discrimination is prohibited (Employment Act s.5; Constitution Art. 27).'],
      sw: ['Malipo na matibabu sawa', 'Lazima upate mshahara, likizo na kinga sawa na wafanyakazi wengine wa kazi hiyo hiyo. Ubaguzi umekatazwa (Sheria ya Ajira kifungu 5; Katiba Ibara 27).'],
      so: ['Mushahar iyo la-dhaqan siman', 'Waa inaad hesho mushahar, fasax iyo ilaalin la mid ah shaqaalaha kale ee isla shaqada haya. Takoorku waa mamnuuc (Sharciga Shaqada qodobka 5; Dastuurka qodobka 27).'],
      ar: ['أجر ومعاملة متساويان', 'يجب أن تحصل على نفس الأجر والإجازات والحماية التي يحصل عليها العمال الآخرون في الوظيفة نفسها. التمييز محظور (قانون العمل، المادة 5؛ الدستور، المادة 27).'],
      fr: ['Égalité de salaire et de traitement', 'Vous devez recevoir le même salaire, les mêmes congés et protections que les autres travailleurs au même poste. La discrimination est interdite (Loi sur l\'emploi art. 5 ; Constitution art. 27).'],
    },
  },
  {
    id: 'contract', guide: 'contracts-equality',
    text: {
      en: ['A written contract', 'A job of three months or more must have a written contract, explained in a language you understand (Employment Act s.9).'],
      sw: ['Mkataba wa maandishi', 'Kazi ya miezi mitatu au zaidi lazima iwe na mkataba wa maandishi, ulioelezwa kwa lugha unayoielewa (Sheria ya Ajira kifungu 9).'],
      so: ['Qandaraas qoran', 'Shaqo saddex bilood ama ka badan waa inay leedahay qandaraas qoran, oo laguugu sharaxay luqad aad fahanto (Sharciga Shaqada qodobka 9).'],
      ar: ['عقد مكتوب', 'يجب أن يكون للعمل لمدة ثلاثة أشهر أو أكثر عقد مكتوب يُشرح لك بلغة تفهمها (قانون العمل، المادة 9).'],
      fr: ['Un contrat écrit', 'Un emploi de trois mois ou plus doit faire l\'objet d\'un contrat écrit, expliqué dans une langue que vous comprenez (Loi sur l\'emploi, art. 9).'],
    },
  },
  {
    id: 'own-name', guide: 'payments-banking',
    text: {
      en: ['Money in your own name', 'You can register a SIM and mobile money with your Refugee ID (Legal Notice 90 of 2025). Be paid only into accounts in your own name.'],
      sw: ['Pesa kwa jina lako', 'Unaweza kusajili laini ya simu na pesa za simu kwa kitambulisho chako cha mkimbizi (Legal Notice 90 ya 2025). Lipwa tu kwenye akaunti zilizo kwa jina lako.'],
      so: ['Lacag magacaaga ah', 'Waxaad SIM iyo lacag mobile ah ku diiwaangelin kartaa aqoonsigaaga qaxootiga (Legal Notice 90 ee 2025). Lagu bixiyo oo keliya akoonno magacaaga ah.'],
      ar: ['المال باسمك', 'يمكنك تسجيل شريحة هاتف ومحفظة مالية ببطاقة هوية اللاجئ (الإشعار القانوني 90 لسنة 2025). احرص على أن يُدفع لك فقط في حسابات باسمك.'],
      fr: ['L\'argent à votre nom', 'Vous pouvez enregistrer une SIM et un compte d\'argent mobile avec votre carte de réfugié (Legal Notice 90 de 2025). Faites-vous payer uniquement sur des comptes à votre nom.'],
    },
  },
  {
    id: 'complain', guide: 'workers-rights',
    text: {
      en: ['You can complain', 'If you are dismissed unfairly, you can complain to a labour officer within three months (Employment Act s.47). You do not need a lawyer there.'],
      sw: ['Unaweza kulalamika', 'Ukifukuzwa kazi isivyo haki, unaweza kulalamika kwa afisa wa kazi ndani ya miezi mitatu (Sheria ya Ajira kifungu 47). Huhitaji wakili huko.'],
      so: ['Waad cabanaysan kartaa', 'Haddii shaqada lagaa eryo si aan cadaalad ahayn, waxaad ka caban kartaa sarkaalka shaqada saddex bilood gudahood (Sharciga Shaqada qodobka 47). Halkaas uma baahnid qareen.'],
      ar: ['يمكنك تقديم شكوى', 'إذا فُصلت تعسفياً، يمكنك تقديم شكوى إلى مسؤول العمل خلال ثلاثة أشهر (قانون العمل، المادة 47). لا تحتاج إلى محامٍ هناك.'],
      fr: ['Vous pouvez porter plainte', 'Si vous êtes licencié abusivement, vous pouvez porter plainte auprès d\'un inspecteur du travail dans les trois mois (Loi sur l\'emploi, art. 47). Vous n\'avez pas besoin d\'avocat.'],
    },
  },
  {
    id: 'legal-aid', guide: 'free-legal-aid',
    text: {
      en: ['Free legal aid', 'Refugees who cannot afford a lawyer can ask the National Legal Aid Service (Legal Aid Act 2016). RCK and Kituo Cha Sheria also help for free.'],
      sw: ['Msaada wa kisheria bure', 'Wakimbizi wasioweza kumudu wakili wanaweza kuomba National Legal Aid Service (Sheria ya Msaada wa Kisheria 2016). RCK na Kituo Cha Sheria pia husaidia bure.'],
      so: ['Caawimo sharci oo bilaash ah', 'Qaxootiga aan awoodin qareen waxay codsan karaan National Legal Aid Service (Sharciga Caawimada Sharciga 2016). RCK iyo Kituo Cha Sheria sidoo kale bilaash bay wax u caawiyaan.'],
      ar: ['مساعدة قانونية مجانية', 'يمكن للاجئين غير القادرين على دفع أتعاب محامٍ طلب المساعدة من الخدمة الوطنية للمساعدة القانونية (قانون المساعدة القانونية 2016). كما تساعد RCK وKituo Cha Sheria مجاناً.'],
      fr: ['Aide juridique gratuite', 'Les réfugiés qui ne peuvent pas payer un avocat peuvent s\'adresser au National Legal Aid Service (Loi sur l\'aide juridique 2016). RCK et Kituo Cha Sheria aident aussi gratuitement.'],
    },
  },
  {
    id: 'privacy', guide: 'data-protection',
    text: {
      en: ['Your personal data', 'Employers should collect only the documents they need, keep them safe, and not share your refugee status without your consent (Data Protection Act 2019).'],
      sw: ['Taarifa zako binafsi', 'Waajiri wanapaswa kukusanya hati wanazohitaji tu, kuzihifadhi salama, na kutoshiriki hadhi yako ya ukimbizi bila idhini yako (Sheria ya Ulinzi wa Data 2019).'],
      so: ['Xogtaada gaarka ah', 'Loo-shaqeeyayaashu waa inay ururiyaan oo keliya dukumeentiyada ay u baahan yihiin, si ammaan ah u hayaan, oyna la wadaagin qaxootinimadaada oggolaanshahaaga la\'aantiis (Sharciga Ilaalinta Xogta 2019).'],
      ar: ['بياناتك الشخصية', 'على أصحاب العمل جمع الوثائق اللازمة فقط وحفظها بأمان وعدم مشاركة وضعك كلاجئ دون موافقتك (قانون حماية البيانات 2019).'],
      fr: ['Vos données personnelles', 'Les employeurs ne doivent collecter que les documents nécessaires, les conserver en sécurité et ne pas divulguer votre statut de réfugié sans votre accord (Loi sur la protection des données 2019).'],
    },
  },
]

export const CONTACTS = [
  {
    id: 'nlas', name: 'National Legal Aid Service (NLAS)', url: 'https://statelaw.go.ke/services-to-the-public/receipt-of-legal-advice/', phone: '0800720640', phoneLabel: '0800 720 640',
    text: {
      en: 'Free legal advice and representation for people who cannot afford a lawyer, including refugees.',
      sw: 'Ushauri na uwakilishi wa kisheria bure kwa wasioweza kumudu wakili, wakiwemo wakimbizi.',
      so: 'Talo iyo matalaad sharci oo bilaash ah oo loogu talagalay dadka aan awoodin qareen, oo ay ku jiraan qaxootigu.',
      ar: 'استشارة وتمثيل قانوني مجاني لمن لا يستطيعون دفع أتعاب محامٍ، بمن فيهم اللاجئون.',
      fr: 'Conseil et représentation juridiques gratuits pour les personnes qui ne peuvent pas payer un avocat, y compris les réfugiés.',
    },
  },
  {
    id: 'rck', name: 'Refugee Consortium of Kenya (RCK)', url: 'https://www.rckkenya.org',
    text: {
      en: 'UNHCR\'s legal partner: legal advice, legal aid clinics (including Kakuma and Kalobeyei), court representation, and monitoring of arrests and detention.',
      sw: 'Mshirika wa kisheria wa UNHCR: ushauri wa kisheria, kliniki za msaada wa kisheria (ikiwemo Kakuma na Kalobeyei), uwakilishi mahakamani, na ufuatiliaji wa ukamataji na kuzuiliwa.',
      so: 'Saaxiibka sharci ee UNHCR: talo sharci, rugaha caawimada sharciga (oo ay ku jiraan Kakuma iyo Kalobeyei), matalaad maxkamadeed, iyo la socodka xarigga iyo xabsiga.',
      ar: 'الشريك القانوني للمفوضية: استشارات قانونية، عيادات مساعدة قانونية (بما في ذلك كاكوما وكالوبيي)، تمثيل أمام المحاكم، ومراقبة الاعتقال والاحتجاز.',
      fr: 'Partenaire juridique du HCR : conseils juridiques, permanences d\'aide juridique (notamment à Kakuma et Kalobeyei), représentation en justice et suivi des arrestations et détentions.',
    },
  },
  {
    id: 'kituo', name: 'Kituo Cha Sheria (Legal Advice Centre)', url: 'http://www.kituochasheria.or.ke',
    text: {
      en: 'Free legal aid since 1973, with a Forced Migration Programme for refugees, including in Dadaab and Kakuma.',
      sw: 'Msaada wa kisheria bure tangu 1973, na Programu ya Uhamiaji wa Kulazimishwa kwa wakimbizi, ikiwemo Dadaab na Kakuma.',
      so: 'Caawimo sharci oo bilaash ah tan iyo 1973, oo leh Barnaamijka Barakaca loogu talagalay qaxootiga, oo ay ku jiraan Dadaab iyo Kakuma.',
      ar: 'مساعدة قانونية مجانية منذ عام 1973، مع برنامج للهجرة القسرية خاص باللاجئين، بما في ذلك في داداب وكاكوما.',
      fr: 'Aide juridique gratuite depuis 1973, avec un programme Migrations forcées pour les réfugiés, notamment à Dadaab et Kakuma.',
    },
  },
  {
    id: 'unhcr', name: 'UNHCR Kenya Help', url: 'https://help.unhcr.org/kenya/',
    text: {
      en: 'Official practical information for refugees and asylum seekers in Kenya, including where to find services.',
      sw: 'Taarifa rasmi za vitendo kwa wakimbizi na waomba hifadhi nchini Kenya, ikiwemo mahali pa kupata huduma.',
      so: 'Macluumaad rasmi oo wax ku ool ah oo loogu talagalay qaxootiga iyo magangalyo-doonka Kenya, oo ay ku jiraan meelaha adeegyada laga helo.',
      ar: 'معلومات عملية رسمية للاجئين وطالبي اللجوء في كينيا، بما في ذلك أماكن الحصول على الخدمات.',
      fr: 'Informations pratiques officielles pour les réfugiés et demandeurs d\'asile au Kenya, y compris où trouver les services.',
    },
  },
  {
    id: 'drs', name: 'Department of Refugee Services (DRS)', url: '',
    text: {
      en: 'Refugee registration and status, Refugee ID, recommendation and introduction letters, movement passes. Visit the DRS office where you are registered.',
      sw: 'Usajili na hadhi ya mkimbizi, kitambulisho cha mkimbizi, barua za mapendekezo na utambulisho, pasi za kusafiri. Tembelea ofisi ya DRS ulipoandikishwa.',
      so: 'Diiwaangelinta iyo aqoonsiga qaxootiga, aqoonsiga qaxootiga, warqadaha talo-bixinta iyo hordhaca, ruqsadaha socodka. Booqo xafiiska DRS ee laguu diiwaangeliyay.',
      ar: 'تسجيل اللاجئين وتحديد الصفة، بطاقة هوية اللاجئ، رسائل التوصية والتعريف، تصاريح التنقل. زر مكتب DRS حيث أنت مسجل.',
      fr: 'Enregistrement et statut de réfugié, carte de réfugié, lettres de recommandation et d\'introduction, laissez-passer. Rendez-vous au bureau du DRS où vous êtes enregistré.',
    },
  },
  {
    id: 'immigration', name: 'Directorate of Immigration Services', url: 'https://immigration.go.ke/class-m-refugees/',
    text: {
      en: 'Class M work permits, applied for online through eFNS on eCitizen.',
      sw: 'Vibali vya kazi vya Class M, vinavyoombwa mtandaoni kupitia eFNS kwenye eCitizen.',
      so: 'Ruqsadaha shaqada Class M, oo online looga codsado eFNS ee eCitizen.',
      ar: 'تصاريح العمل من الفئة Class M، ويُقدَّم طلبها عبر الإنترنت من خلال eFNS على eCitizen.',
      fr: 'Permis de travail Class M, demandés en ligne via eFNS sur eCitizen.',
    },
  },
  {
    id: 'kra', name: 'Kenya Revenue Authority (KRA)', url: 'https://www.kra.go.ke/en/individual/individual-pin-registration/learn-about-pin/requirements-for-kra-pin-registration',
    text: {
      en: 'KRA PIN registration on iTax and questions about PAYE and income tax.',
      sw: 'Usajili wa KRA PIN kwenye iTax na maswali kuhusu PAYE na kodi ya mapato.',
      so: 'Diiwaangelinta KRA PIN ee iTax iyo su\'aalaha ku saabsan PAYE iyo canshuurta dakhliga.',
      ar: 'التسجيل للحصول على KRA PIN عبر iTax والأسئلة حول ضريبة PAYE وضريبة الدخل.',
      fr: 'Inscription au KRA PIN sur iTax et questions sur le PAYE et l\'impôt sur le revenu.',
    },
  },
  {
    id: 'labour', name: 'County labour office (labour officer)', url: '',
    text: {
      en: 'Complaints about employment, such as unpaid pay or unfair dismissal. For dismissal, complain within three months.',
      sw: 'Malalamiko kuhusu ajira, kama mshahara usiolipwa au kufukuzwa kazi isivyo haki. Kwa kufukuzwa, lalamika ndani ya miezi mitatu.',
      so: 'Cabashooyinka shaqada, sida mushahar aan la bixin ama eryid aan cadaalad ahayn. Eryidda, ka cabo saddex bilood gudahood.',
      ar: 'الشكاوى المتعلقة بالعمل، مثل الأجور غير المدفوعة أو الفصل التعسفي. في حالة الفصل، قدّم الشكوى خلال ثلاثة أشهر.',
      fr: 'Plaintes liées à l\'emploi, comme un salaire impayé ou un licenciement abusif. En cas de licenciement, portez plainte dans les trois mois.',
    },
  },
]
