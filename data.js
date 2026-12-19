/* Egyptian Soul (Port Ghalib / Marsa Alam) - demo content.
   Videos and photos: Egyptian Soul's own Instagram (@egyptian.s0ul) and Google Maps photos. Reviews: Google (translated). */
const C = {
 key: 'es',
 name: { ar: 'إيجيبشن سول', en: 'Egyptian Soul' }, sub: { ar: 'رحلات مرسى علم', en: 'Marsa Alam tours' },
 title: { ar: 'إيجيبشن سول | رحلات مرسى علم وبورت غالب', en: 'Egyptian Soul | Marsa Alam & Port Ghalib tours' },
 phone: '', phoneShow: '', wa: '', dm: 'https://ig.me/m/egyptian.s0ul', dmTxt: { ar: 'راسلنا على إنستجرام', en: 'Message us on Instagram' },
 soc: [['Instagram', 'https://www.instagram.com/egyptian.s0ul/'], ['Facebook', 'https://www.facebook.com/egipt.marsaalam'], ['TikTok', 'https://www.tiktok.com/@egyptian.s0ul'], ['YouTube', 'https://m.youtube.com/channel/UCRzRpVhHHPXdNOb31NYVTdw']],
 rating: '5.0', ratingTxt: { ar: '46 تقييمًا على جوجل', en: '46 Google reviews' },
 stats: [{ v: '5.0', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '7.6K', ar: 'متابع على إنستجرام', en: 'Instagram followers' }, { v: '24/7', ar: 'نرد كل يوم', en: 'We reply daily' }, { v: 'PL · EN', ar: 'مرشدون بالبولندية', en: 'Polish-speaking guides' }],
 marquee: { ar: ['أبو دباب', 'بيت الدلافين ستايا', 'مرسى مبارك', 'شرم اللولي', 'جزر حماطة', 'الأقصر', 'سفاري الكوادات', 'غطس', 'تصوير تحت الماء'], en: ['Abu Dabbab', 'Sataya Dolphin House', 'Marsa Mubarak', 'Sharm El Luli', 'Hamata Islands', 'Luxor', 'Quad safari', 'Diving', 'Underwater photos'] },
 hero: { mode: 'reels', v: ['turtle', 'dugong', 'dolphin'], cap: [{ ar: 'سلاحف أبو دباب', en: 'Abu Dabbab turtles' }, { ar: 'عروس البحر', en: 'The dugong' }, { ar: 'رحلة الدلافين', en: 'Dolphin trip' }] },
 cats: [{ id: 'sea', ar: 'البحر', en: 'The sea' }, { id: 'land', ar: 'الصحراء', en: 'The desert' }, { id: 'egypt', ar: 'مصر والذكريات', en: 'Egypt & memories' }],
 services: [
  { id: 'abu', cat: 'sea', v: 'dugong', src: 'https://www.instagram.com/reel/DguO6DWg1ns/', pickup: '08:00', type: 'sea',
   ar: 'أبو دباب: السلاحف وعروس البحر', en: 'Abu Dabbab: turtles & dugong',
   dAr: 'سنوركل مع السلاحف البحرية في خليج أبو دباب، ومع قليل من الحظ نرى عروس البحر (الأطوم) وهو يأكل عشب البحر.', dEn: 'Snorkel with sea turtles in Abu Dabbab bay and, with a little luck, watch the dugong grazing on sea grass.',
   meta: [{ ar: 'نصف يوم', en: 'Half day' }, { ar: 'مجموعات صغيرة', en: 'Small groups' }],
   incAr: ['توصيل من الفندق وإليه', 'مرشد معك في الماء', 'معدات السنوركل', 'صور تحت الماء'], incEn: ['Hotel pickup and drop-off', 'A guide with you in the water', 'Snorkel gear', 'Underwater photos'] },
  { id: 'dolphin', cat: 'sea', v: 'dolphin', src: 'https://www.instagram.com/reel/DghyTlrg1c9/', pickup: '06:30', type: 'sea',
   ar: 'رحلة الدلافين VIP (ستايا)', en: 'VIP dolphin cruise (Sataya)',
   dAr: 'يوم كامل في بيت الدلافين: مياه فيروزية، دلافين حولك، وغداء على المركب.', dEn: 'A full day at the Dolphin House reef: turquoise water, dolphins around you and lunch on board.',
   meta: [{ ar: 'يوم كامل', en: 'Full day' }, { ar: 'مركب VIP', en: 'VIP boat' }],
   incAr: ['توصيل من الفندق', 'مركب مريح', 'غداء ومشروبات', 'محطتان للسنوركل'], incEn: ['Hotel pickup', 'Comfortable boat', 'Lunch and drinks', 'Two snorkel stops'] },
  { id: 'dive', cat: 'sea', v: 'dive2', src: 'https://www.instagram.com/reel/Dg92tM8tHSC/', pickup: '08:00', type: 'sea',
   ar: 'غطس بين الشعاب والسلاحف', en: 'Diving with reefs & turtles',
   dAr: 'غطسة تجريبية لأول مرة أو غطس للمحترفين، بين شعاب البحر الأحمر والسلاحف.', dEn: 'A first try dive or fun dives for certified divers, among Red Sea reefs and turtles.',
   meta: [{ ar: 'للمبتدئين والمحترفين', en: 'Beginners & certified' }],
   incAr: ['مدرب معتمد', 'كل المعدات', 'شرح قبل الغطس', 'صور وفيديو'], incEn: ['Certified instructor', 'All equipment', 'Briefing before the dive', 'Photos and video'] },
  { id: 'beach', cat: 'sea', v: 'maldives', src: 'https://www.instagram.com/reel/Dgj_A2ngM08/', pickup: '08:30', type: 'sea',
   ar: 'شواطئ "مالديف مرسى علم"', en: 'The "Maldives of Marsa Alam" beaches',
   dAr: 'شرم اللولي ومرسى مبارك وجزر حماطة: رمل أبيض ومياه شفافة وسنوركل هادئ.', dEn: 'Sharm El Luli, Marsa Mubarak and the Hamata islands: white sand, clear water and calm snorkelling.',
   meta: [{ ar: 'يوم كامل', en: 'Full day' }],
   incAr: ['توصيل من الفندق', 'وقت للسباحة والاسترخاء', 'سنوركل', 'مرشد'], incEn: ['Hotel pickup', 'Time to swim and relax', 'Snorkelling', 'Guide'] },
  { id: 'safaga', cat: 'sea', v: 'safaga', src: 'https://www.instagram.com/reel/DhH4etJz9zi/', pickup: '06:00', type: 'sea',
   ar: 'سفاجا VIP: باراشوت وبنانا', en: 'Safaga VIP: parasailing & banana',
   dAr: 'يوم مليء بالمرح: باراسيلينج، بنانا بوت، سوفا، غطس وموسيقى على المركب.', dEn: 'A day full of fun: parasailing, banana boat, sofa ride, a dive and music on board.',
   meta: [{ ar: 'يوم كامل', en: 'Full day' }, { ar: 'للمجموعات', en: 'Great for groups' }],
   incAr: ['باراسيلينج', 'بنانا وسوفا', 'غطسة', 'غداء على المركب'], incEn: ['Parasailing', 'Banana and sofa', 'A dive', 'Lunch on board'] },
  { id: 'quad', cat: 'land', img: 'media/g3.jpg', pickup: '14:00', type: 'land',
   ar: 'سفاري الكوادات والقرية البدوية', en: 'Quad safari & Bedouin village',
   dAr: 'كوادات في الصحراء، شاي بدوي وغروب الشمس، مع خيار ركوب الجمال أو الخيل.', dEn: 'Quad bikes across the desert, Bedouin tea and the sunset, with camel or horse rides as an option.',
   meta: [{ ar: 'بعد الظهر', en: 'Afternoon' }],
   incAr: ['كواد لكل شخص أو لاثنين', 'قرية بدوية', 'غروب في الصحراء', 'جمل أو حصان (اختياري)'], incEn: ['Quad for one or two', 'Bedouin village', 'Desert sunset', 'Camel or horse (optional)'] },
  { id: 'luxor', cat: 'egypt', img: 'media/g9.jpg', pickup: '04:00', type: 'land',
   ar: 'رحلة يوم إلى الأقصر', en: 'Day trip to Luxor',
   dAr: 'معبد حتشبسوت ووادي الملوك والكرنك في يوم واحد، مع مرشد يتكلم لغتك، وخيار رحلة البالون.', dEn: 'Hatshepsut temple, the Valley of the Kings and Karnak in one day, with a guide in your language and a hot-air balloon option.',
   meta: [{ ar: 'يوم كامل', en: 'Full day' }, { ar: 'بالون (اختياري)', en: 'Balloon option' }],
   incAr: ['سيارة مكيفة', 'مرشد مصريات', 'غداء', 'البالون عند الطلب'], incEn: ['Air-conditioned car', 'Egyptologist guide', 'Lunch', 'Balloon on request'] },
  { id: 'photo', cat: 'egypt', v: 'photo', src: 'https://www.instagram.com/reel/CtrM2j5tFig/', pickup: '', type: 'free',
   ar: 'جلسة تصوير لعطلتك', en: 'Holiday photo session',
   dAr: 'نصوّرك على الشاطئ وتحت الماء ونسلّمك صورًا تحكي عطلتك.', dEn: 'We photograph you on the beach and underwater and hand you pictures that tell your holiday.',
   meta: [{ ar: 'تحت الماء وفوقه', en: 'Above & under water' }],
   incAr: ['مصوّر محترف', 'صور تحت الماء', 'تعديل الصور', 'تسليم أونلاين'], incEn: ['Professional photographer', 'Underwater shots', 'Edited photos', 'Online delivery'] }
 ],
 works: [
  { v: 'mont', src: 'https://www.instagram.com/reel/C8wym6sK-pi/', ar: 'مرسى علم في 10 ثوانٍ', en: 'Marsa Alam in 10 seconds', sAr: 'جمال ودلافين وغروب', sEn: 'Camels, dolphins and sunsets' },
  { v: 'turtle2', src: 'https://www.instagram.com/reel/Dgw3magtZhU/', ar: 'عالم السلاحف', en: 'The turtle world', sAr: 'غطس مع إيجيبشن سول', sEn: 'Diving with Egyptian Soul' },
  { v: 'dive', src: 'https://www.instagram.com/reel/CuFet7LNR9C/', ar: 'البحر الأحمر', en: 'The Red Sea', sAr: 'غطسة الصباح', sEn: 'Morning dive' },
  { v: 'turtle', src: 'https://www.instagram.com/reel/DhDKNkBTSod/', ar: 'لقاء مع سلحفاة', en: 'Meeting a turtle', sAr: 'أبو دباب', sEn: 'Abu Dabbab' },
  { v: 'safaga', src: 'https://www.instagram.com/reel/DhH4etJz9zi/', ar: 'سفاجا VIP', en: 'Safaga VIP', sAr: 'بنانا وسوفا وباراشوت', sEn: 'Banana, sofa, parasailing' },
  { v: 'maldives', src: 'https://www.instagram.com/reel/Dgj_A2ngM08/', ar: 'مالديف مرسى علم', en: 'Maldives of Marsa Alam', sAr: 'مياه فيروزية', sEn: 'Turquoise water' },
  { v: 'photo', src: 'https://www.instagram.com/reel/CtrM2j5tFig/', ar: 'نصوّر ذكرياتك', en: 'We capture your memories', sAr: 'جلسة تصوير', sEn: 'Photo session' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'الشعاب المرجانية', en: 'The coral reef' }, { img: 'media/g7.jpg', ar: 'عروس البحر', en: 'The dugong' }, { img: 'media/g4.jpg' }, { img: 'media/g3.jpg', ar: 'سفاري', en: 'Safari' }, { img: 'media/g5.jpg', ar: 'غطس', en: 'Diving' }, { img: 'media/g6.jpg' }, { img: 'media/g2.jpg' }, { img: 'media/g8.jpg' }, { img: 'media/g9.jpg', ar: 'الأقصر', en: 'Luxor' }],
 why: [
  { ar: 'مجموعات صغيرة', en: 'Small groups', dAr: 'لا زحام ولا أتوبيسات كبيرة. كل ضيف يأخذ وقته واهتمامه.', dEn: 'No crowds and no big buses. Every guest gets time and attention.' },
  { ar: 'مرشدون يتكلمون لغتك', en: 'Guides who speak your language', dAr: 'رحلات كاملة بالبولندية والإنجليزية، من أول الاستقبال حتى العودة.', dEn: 'Full tours in Polish and English, from pickup to drop-off.' },
  { ar: 'آمن للعائلات', en: 'Safe for families', dAr: 'الضيوف يذكرون الأمان والاهتمام بالأطفال في تقييماتهم.', dEn: 'Guests mention safety and care for children in their reviews.' },
  { ar: 'ذكريات بالصور', en: 'Memories in pictures', dAr: 'نصوّر الرحلة فوق الماء وتحته، وتعود بصور حقيقية.', dEn: 'We film the trip above and below the water, so you go home with real pictures.' }
 ],
 reviews: [
  { n: 'Natalia K.', ar: 'أنصح بشدة برحلات إيجيبشن سول! جرّبنا عرضين: رحلة الأقصر والسفاري. شعرنا بالاهتمام والأمان وجو رائع طوال الوقت. كل رحلة كانت تجربة لا تُنسى.', en: 'I highly recommend Egyptian Soul tours! We took two offers: a trip to Luxor and a safari. We felt cared for and safe, with a great atmosphere the whole time. Each trip was unforgettable.' },
  { n: 'Alicja C.', ar: 'أول مرة في مصر وكانت مذهلة! الرحلات فاقت توقعاتنا. كل شيء منظم تمامًا، والمرشدون لطفاء وصبورون. نوصي بإيجيبشن سول لمن يريد أن يرى مرسى علم من منظور مختلف، لا من الفندق فقط.', en: 'Our first time in Egypt and it was amazing! The tours exceeded our expectations. Everything was perfectly organised and the guides were kind and patient. We recommend Egyptian Soul to anyone who wants to see Marsa Alam from a different perspective, not just from the hotel.' },
  { n: 'Maja W.', ar: 'أفضل رحلات في مرسى علم! مجموعات صغيرة ورحلات رائعة ومتعة كبيرة، ومناسبة حتى للأطفال الصغار. ذهبت في ثلاث رحلات وكل واحدة لا تُنسى.', en: 'The best tours in all of Marsa Alam! Small groups, wonderful tours, great fun. Perfect for everyone, even smaller children. I went on three tours and each one was memorable.' },
  { n: 'Aneta G.', ar: 'احترافية كاملة وطاقة إيجابية كبيرة. مع فريق مثل مونيا وأحمد وعمر وميكي كانت كل لحظة مميزة: كوادات، شواطئ صافية، غطس، سنوركل ورحلات بالمركب.', en: 'Complete professionalism and tons of positive energy. With a team like Monia, Ahmed, Omar and Miki every moment was special: quad biking, crystal-clear beaches, diving, snorkelling and boat cruises.' },
  { n: 'Emil W.', ar: 'نوصي بكل قلوبنا برحلات أحمد. كانت ممتعة جدًا والجو رائع. ذهبنا في رحلتين وسنعود بالتأكيد.', en: 'We wholeheartedly recommend Ahmed\'s tours. They were so much fun and the atmosphere was wonderful. We went on two tours and will definitely be back.' }
 ],
 visit: { addr: { ar: 'بورت غالب، مرسى علم، البحر الأحمر', en: 'Port Ghalib, Marsa Alam, Red Sea' }, hours: { ar: 'نرد على الرسائل يوميًا', en: 'We answer messages every day' }, note: { ar: 'نستقبلك من فندقك في مرسى علم وبورت غالب.', en: 'We pick you up from your hotel in Marsa Alam and Port Ghalib.' }, map: 'https://www.google.com/maps/search/?api=1&query=Egyptian+Soul+Port+Ghalib', q: '25.5342142,34.6361231' },
 form: {
  svcLabel: { ar: 'أي رحلات تريد؟', en: 'Which trips?' },
  fields: [
   { k: 'date', type: 'date', ar: 'يوم الرحلة', en: 'Trip day' },
   { k: 'pax', type: 'number', min: 1, def: 2, ar: 'عدد الأشخاص', en: 'People' },
   { k: 'hotel', type: 'text', req: true, ar: 'اسم الفندق', en: 'Hotel', ph: { ar: 'مثال: ألباتروس بالاس', en: 'e.g. Albatros Palace' } },
   { k: 'lang', type: 'select', ar: 'لغة المرشد', en: 'Guide language', opts: [{ v: 'pl', ar: 'البولندية', en: 'Polish' }, { v: 'en', ar: 'الإنجليزية', en: 'English' }, { v: 'ar', ar: 'العربية', en: 'Arabic' }] }
  ]
 },
 T: {
  ar: {
   slogan: 'اكتشف مرسى علم معنا', navFeat: 'خطط أسبوعك', navBook: 'احجز رحلة',
   heroKick: 'رحلات صغيرة · بورت غالب ومرسى علم', heroTitle: 'مرسى علم <em>بروح مختلفة.</em>', heroSub: 'سلاحف وعروس البحر في أبو دباب، دلافين ستايا، كوادات في الصحراء ورحلة الأقصر. مجموعات صغيرة ومرشدون يتكلمون لغتك، ونصوّر لك كل لحظة.',
   heroCta: 'احجز رحلتك', heroCta2: 'شاهد الرحلات',
   svKick: 'الرحلات', svTitle: 'اختر يومك، <em>ونحن نرتب الباقي.</em>', svSub: 'كل رحلة معها فيديو حقيقي من رحلاتنا.',
   wkKick: 'من رحلاتنا', wkTitle: 'لقطات حقيقية <em>من ضيوفنا.</em>',
   glKick: 'الصور', glTitle: 'مرسى علم <em>كما نراها.</em>',
   whyKick: 'لماذا إيجيبشن سول', whyTitle: 'رحلة تشعر فيها <em>أنك في أمان.</em>',
   rvKick: 'آراء الضيوف', rvTitle: '5 نجوم <em>من كل ضيف.</em>',
   bkKick: 'احجز', bkTitle: 'قل لنا متى وأين، <em>ونرد عليك اليوم.</em>', bkSub: 'اختر الرحلات واليوم وعدد الأشخاص. لا دفع أونلاين: نؤكد معك أولًا.',
   st1: 'اختر الرحلات واليوم', st2: 'نؤكد معك ميعاد الاستلام من الفندق', st3: 'استمتع، ونحن نصوّر',
   fNotesPh: 'أطفال؟ أول مرة غطس؟ اكتب لنا.', okWa: 'أرسل لنا على إنستجرام', okSub: 'هنتواصل معك قريبًا للتأكيد. تقدر كمان تراسلنا على إنستجرام.',
   viKick: 'أين نحن', viTitle: 'بورت غالب، <em>مرسى علم.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الفيديوهات من حساب إيجيبشن سول على إنستجرام، والصور من خرائط جوجل، والتقييمات مترجمة من جوجل.'
  },
  en: {
   slogan: 'Discover Marsa Alam with us', navFeat: 'Plan your week', navBook: 'Book a trip',
   heroKick: 'Small-group tours · Port Ghalib & Marsa Alam', heroTitle: 'Marsa Alam, <em>with soul.</em>', heroSub: 'Turtles and the dugong at Abu Dabbab, Sataya dolphins, desert quads and Luxor. Small groups, guides who speak your language, and every moment on camera.',
   heroCta: 'Book your trip', heroCta2: 'See the trips',
   svKick: 'Trips', svTitle: 'Pick your day, <em>we handle the rest.</em>', svSub: 'Every trip comes with a real video from our tours.',
   wkKick: 'From our trips', wkTitle: 'Real moments <em>from our guests.</em>',
   glKick: 'Photos', glTitle: 'Marsa Alam <em>as we see it.</em>',
   whyKick: 'Why Egyptian Soul', whyTitle: 'A trip where you <em>feel safe.</em>',
   rvKick: 'Reviews', rvTitle: 'Five stars <em>from every guest.</em>',
   bkKick: 'Book', bkTitle: 'Tell us when and where, <em>we reply today.</em>', bkSub: 'Pick the trips, the day and how many people. No online payment: we confirm with you first.',
   st1: 'Pick the trips and the day', st2: 'We confirm your hotel pickup time', st3: 'Enjoy, we take the photos',
   fNotesPh: 'Kids? First dive? Tell us.', okWa: 'Message us on Instagram', okSub: 'We will contact you soon to confirm. You can also message us on Instagram.',
   viKick: 'Where we are', viTitle: 'Port Ghalib, <em>Marsa Alam.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Videos are from Egyptian Soul\'s Instagram, photos from Google Maps, and reviews are translated from Google.'
  }
 },
 crm: {
  prefix: 'ES', start: 3100, cur: { ar: '€', en: '€' },
  item: { ar: 'رحلة', en: 'trip' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'New' }, { id: 'confirmed', ar: 'مؤكد', en: 'Confirmed' }, { id: 'paid', ar: 'تم الدفع', en: 'Paid' }, { id: 'done', ar: 'تمت الرحلة', en: 'Done' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'ملغي', en: 'Cancelled' },
  kpi: ['new', 'confirmed', 'paid'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'ضيوف اليوم' : 'Guests today', I.filter(j => j.date === DB.off(0) && ['confirmed', 'paid'].includes(j.status)).reduce((a, j) => a + (+j.pax || 0), 0)]],
  sources: ['instagram', 'facebook', 'website', 'whatsapp', 'hotel', 'referral', 'repeat'],
  fields: [
   { k: 'pax', type: 'number', ar: 'عدد الأشخاص', en: 'People', card: true, icon: '👥 ' },
   { k: 'hotel', ar: 'الفندق', en: 'Hotel', card: true, icon: '🏨 ' },
   { k: 'room', ar: 'رقم الغرفة', en: 'Room' },
   { k: 'lang', type: 'select', ar: 'اللغة', en: 'Language', card: true, opts: [{ v: 'pl', ar: 'بولندي', en: 'Polish' }, { v: 'en', ar: 'إنجليزي', en: 'English' }, { v: 'ar', ar: 'عربي', en: 'Arabic' }] },
   { k: 'guide', type: 'select', ar: 'المرشد', en: 'Guide', opts: [{ v: '', ar: '—', en: '—' }, { v: 'ahmed', ar: 'أحمد', en: 'Ahmed' }, { v: 'monia', ar: 'مونيا', en: 'Monia' }, { v: 'omar', ar: 'عمر', en: 'Omar' }, { v: 'miki', ar: 'ميكي', en: 'Miki' }] },
   { k: 'country', grp: 'cust', ar: 'الدولة', en: 'Country' }
  ],
  custCol: 'country',
  line: (j, h) => h.svN(j) + (j.pax ? ' · ' + j.pax + (h.lang === 'ar' ? ' أشخاص' : ' people') : ''),
  agendaLine: (j, h) => [h.svN(j), j.hotel, j.pax && (j.pax + (h.lang === 'ar' ? ' أشخاص' : ' ppl')), h.fv(j, 'guide')].filter(Boolean).join(' · '),
  msgs: (j, h) => {
   const s = h.svN(j), d = h.fmtD(j.date);
   return h.lang === 'ar' ? [
    { ar: 'تأكيد الرحلة', en: 'Confirm', text: `Hi ${j.name}! Your trip "${s}" is confirmed for ${j.date}. Pickup ${j.time || 'time to follow'} from ${j.hotel || 'your hotel'} reception. Egyptian Soul` },
    { ar: 'تذكير قبلها بيوم', en: 'Reminder', text: `Hi ${j.name}, see you tomorrow! Pickup ${j.time || ''} at ${j.hotel || 'your hotel'}. Bring a towel, sun cream and a good mood. Egyptian Soul` },
    { ar: 'إرسال الصور', en: 'Send photos', text: `Hi ${j.name}, thank you for the great day! Here are your photos from "${s}": ` }
   ] : [
    { ar: 'تأكيد الرحلة', en: 'Confirm', text: `Hi ${j.name}! Your trip "${s}" is confirmed for ${d}. Pickup ${j.time || 'time to follow'} from ${j.hotel || 'your hotel'} reception. Egyptian Soul` },
    { ar: 'تذكير', en: 'Reminder', text: `Hi ${j.name}, see you tomorrow! Pickup ${j.time || ''} at ${j.hotel || 'your hotel'}. Bring a towel, sun cream and a good mood. Egyptian Soul` },
    { ar: 'إرسال الصور', en: 'Send photos', text: `Hi ${j.name}, thank you for the great day! Here are your photos from "${s}": ` }
   ];
  },
  follow: { days: 1, ar: 'اطلب تقييم جوجل', en: 'Ask for a Google review', msg: j => `Hi ${j.name}, thank you for travelling with Egyptian Soul! If you enjoyed the trip, a short Google review would help us a lot: https://www.google.com/maps/search/?api=1&query=Egyptian+Soul+Port+Ghalib` },
  print: { ar: 'قسيمة الرحلة', en: 'Trip voucher' },
  T: {
   ar: { newItem: '+ رحلة جديدة', v_board: 'الرحلات', v_agenda: 'جدول الاستلام', s_agenda: 'مين نستلمه من أي فندق وإمتى', s_board: 'كل حجز من أول رسالة لحد الرحلة', bySvc: 'أكثر الرحلات طلبًا', total: 'السعر (يورو)', d_info: 'الرحلة', time: 'ساعة الاستلام' },
   en: { newItem: '+ New trip', v_board: 'Trips', v_agenda: 'Pickup plan', s_agenda: 'Who we pick up, from which hotel, when', bySvc: 'Most booked trips', total: 'Price (EUR)', d_info: 'Trip', time: 'Pickup time' }
  },
  seed: [
   { name: 'Anna Kowalska', phone: '48601234567', country: 'Polska', services: ['abu'], d: 1, time: '08:00', status: 'paid', pax: 2, hotel: 'Albatros Palace', room: '2114', lang: 'pl', guide: 'monia', source: 'instagram', total: 90, paid: 90 },
   { name: 'Piotr Nowak', phone: '48502345678', country: 'Polska', services: ['quad'], d: 0, time: '14:00', status: 'confirmed', pax: 4, hotel: 'Port Ghalib Resort', lang: 'pl', guide: 'ahmed', source: 'facebook', total: 160, paid: 40, notes: 'Two kids, 8 and 11' },
   { name: 'Magdalena Wiśniewska', phone: '48693456789', country: 'Polska', services: ['luxor'], d: 2, time: '04:00', status: 'confirmed', pax: 2, hotel: 'Jaz Grand Marsa', lang: 'pl', guide: 'omar', source: 'instagram', total: 220, paid: 0, notes: 'Wants the balloon' },
   { name: 'Tomasz Lewandowski', phone: '48604567890', country: 'Polska', services: ['dolphin'], d: 0, time: '06:30', status: 'paid', pax: 3, hotel: 'Albatros Sands', lang: 'pl', guide: 'miki', source: 'repeat', total: 165, paid: 165 },
   { name: 'Sarah Miller', phone: '447700900123', country: 'UK', services: ['dive'], d: 1, time: '08:00', status: 'new', pax: 1, hotel: 'Marina Lodge', lang: 'en', source: 'website', notes: 'First dive ever' },
   { name: 'Katarzyna Zielińska', phone: '48505678901', country: 'Polska', services: ['abu', 'quad', 'luxor'], d: 3, time: '08:00', status: 'new', pax: 2, hotel: 'Pickalbatros Oasis', lang: 'pl', source: 'instagram', notes: '3-in-1 package' },
   { name: 'Marco Rossi', phone: '393401234567', country: 'Italia', services: ['beach'], d: 2, time: '08:30', status: 'confirmed', pax: 2, hotel: 'Port Ghalib Resort', lang: 'en', guide: 'ahmed', source: 'hotel', total: 100, paid: 0 },
   { name: 'Jakub Wójcik', phone: '48696789012', country: 'Polska', services: ['safaga'], d: 4, time: '06:00', status: 'confirmed', pax: 6, hotel: 'Albatros Palace', lang: 'pl', guide: 'omar', source: 'referral', total: 420, paid: 120 },
   { name: 'Ewa Kamińska', phone: '48507890123', country: 'Polska', services: ['photo'], d: 1, time: '16:30', status: 'new', pax: 2, hotel: 'Jaz Grand Marsa', lang: 'pl', source: 'instagram', notes: 'Anniversary photos at sunset' },
   { name: 'Hans Becker', phone: '491701234567', country: 'Deutschland', services: ['dolphin'], d: -1, time: '06:30', status: 'done', pax: 2, hotel: 'Marina Lodge', lang: 'en', guide: 'miki', source: 'google', total: 110, paid: 110 },
   { name: 'Aleksandra Mazur', phone: '48698901234', country: 'Polska', services: ['abu', 'quad'], d: -2, time: '08:00', status: 'done', pax: 3, hotel: 'Albatros Sands', lang: 'pl', guide: 'monia', source: 'instagram', total: 255, paid: 255 },
   { name: 'Michał Krawczyk', phone: '48509012345', country: 'Polska', services: ['luxor'], d: -4, time: '04:00', status: 'done', pax: 2, hotel: 'Port Ghalib Resort', lang: 'pl', guide: 'omar', source: 'facebook', total: 220, paid: 220, fu: 1 },
   { name: 'Laura Bianchi', phone: '393471234567', country: 'Italia', services: ['dive'], d: 1, time: '08:00', status: 'cancel', pax: 1, hotel: 'Marina Lodge', lang: 'en', source: 'website', notes: 'Flight changed' }
  ]
 }
};
