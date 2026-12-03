/* ==========================================================================
   CONTENT · single source of truth for editable, bilingual content
   --------------------------------------------------------------------------
   Everything a non-developer is likely to change lives here:

   • SITE.features          feature flags (News section)
   • SITE.defaultLanguage   'en' or 'fa' — first visit only; the visitor's
                            choice is remembered in localStorage
   • SITE.identity          official names of the university and association
   • SITE.stats             the six statistics and their final values
   • SITE.team              the six central council members and portrait files
   • SITE.links             Telegram, Instagram and membership URLs
   • SITE.qr                destination encoded in the homepage QR code
   • SITE.i18n              every string on the page, in English and Persian
   ========================================================================== */
window.SITE = {
  features: {
    /* News is preserved in the markup (index.html, #news) but hidden while
       this flag is false. Set it to true to restore the section and its
       navigation links. */
    news: false
  },

  defaultLanguage: 'en',
  storageKey: 'btv:language',
  languages: ['en', 'fa'],

  identity: {
    university: {
      en: 'Shiraz University of Medical Sciences',
      fa: 'دانشگاه علوم پزشکی شیراز'
    },
    association: {
      en: 'Astronomy Association',
      fa: 'کانون نجوم'
    }
  },

  /* ------------------------------------------------------------------------
     STATISTICS · six confirmed figures
     ---------------------------------------------------------------------- */
  stats: [
    { id: 'generalAssembly', value: 253 },
    { id: 'activeMembers', value: 40 },
    { id: 'observations', value: 7 },
    { id: 'educationalPrograms', value: 5 },
    { id: 'collaborativeProjects', value: 12 },
    { id: 'outreach', value: 20 }
  ],

  /* ------------------------------------------------------------------------
     TEAM · six central council members
     To replace a portrait, overwrite the matching file in assets/img/team/
     with a new file of the same name. No code change is required.
     ---------------------------------------------------------------------- */
  team: [
    {
      id: 'hanieh-arefi-far',
      name: { en: 'Hanieh Arefi-Far', fa: 'هانیه عارفی‌فر' },
      role: { en: 'Association Secretary', fa: 'دبیر کانون' }
    },
    {
      id: 'narges-jahanbakhsh',
      name: { en: 'Narges Jahanbakhsh', fa: 'نرگس جهانبخش' },
      role: { en: 'Deputy Secretary', fa: 'نائب دبیر کانون' }
    },
    {
      id: 'amirsalar-seham-pour',
      name: { en: 'Amirsalar Sehampour', fa: 'امیرسالار سهام‌پور' },
      role: { en: 'Support & Human Resources', fa: 'پشتیبانی و منابع انسانی' }
    },
    {
      id: 'anahita-ansari',
      name: { en: 'Anahita Ansari', fa: 'آناهیتا انصاری' },
      role: { en: 'Scientific Affairs Secretary', fa: 'دبیر بخش علمی' }
    },
    {
      id: 'mohammadreza-mansouri',
      name: { en: 'Mohammadreza Mansouri', fa: 'محمدرضا منصوری' },
      role: { en: 'Public Relations Secretary', fa: 'دبیر روابط عمومی' }
    },
    {
      id: 'yasamin-pourmonchi',
      name: { en: 'Yasamin Pourmonshi', fa: 'یاسمین پورمنشی' },
      role: { en: 'Designer & Graphic Artist', fa: 'طراح و گرافیست' }
    }
  ],

  /* ------------------------------------------------------------------------
     LINKS · official social accounts and membership form.
     Set `url` to the real address; while a url is null the item renders as a
     non-clickable card — never as an empty or broken link.
     ---------------------------------------------------------------------- */
  links: {
    telegram: { url: 'https://t.me/Sums_Astronomy', handle: null },
    instagram: { url: 'https://www.instagram.com/Sums_Astronomy/', handle: '@Sums_Astronomy' },
    join: { url: 'https://sums.porsline.ir/s/sums-kanoon' }
  },

  /* Destination encoded in the homepage QR code. Confirmed public URL. */
  qr: {
    url: 'https://bashligh.github.io/Astronomy_club/',
    image: 'assets/img/qr-github-pages.png'
  },

  /* ------------------------------------------------------------------------
     TRANSLATIONS
     ---------------------------------------------------------------------- */
  i18n: {
    en: {
      'meta.title': 'Astronomy Association — Beyond the Visible',
      'meta.description': 'The Astronomy Association of Shiraz University of Medical Sciences: a journey through observation, astrophysics, planetary science and cosmology.',
      'a11y.skip': 'Skip to content',
      'a11y.menu': 'Open menu',
      'a11y.fullscreen': 'Enter fullscreen presentation mode',
      'a11y.fullscreenExit': 'Exit fullscreen presentation mode',
      'a11y.nav': 'Presentation sections',
      'a11y.navMobile': 'Presentation sections, mobile',
      'a11y.footerNav': 'Footer',
      'a11y.programme': 'Association activities',
      'a11y.qr': 'QR code linking to the association website',
      'a11y.brand': 'Astronomy Association — back to the top',

      'brand.name': 'Astronomy Association',
      'brand.sub': 'Shiraz University of Medical Sciences',
      'nav.about': 'About',
      'nav.fields': 'Fields',
      'nav.numbers': 'Numbers',
      'nav.events': 'Events',
      'nav.projects': 'Projects',
      'nav.next': 'Next',
      'nav.team': 'Team',
      'nav.news': 'News',
      'nav.joinLong': 'Join the association',
      'nav.aboutLong': 'About',
      'nav.fieldsLong': 'Areas of interest',
      'nav.numbersLong': 'By the numbers',
      'nav.eventsLong': 'Events & activities',
      'nav.projectsLong': 'Projects',
      'nav.nextLong': "What's next",
      'nav.teamLong': 'Team',
      'nav.newsLong': 'News',
      'header.join': 'Join us',
      'menu.label': 'Menu',
      'menu.foot': 'Look up. Think deeper. Explore further.',

      'hero.eyebrow.org': 'Astronomy Association',
      'hero.eyebrow.sep': '/',
      'hero.eyebrow.uni': 'Shiraz University of Medical Sciences',
      'hero.title.1': 'We are',
      'hero.title.2': 'explorers',
      'hero.title.3': 'of the cosmos.',
      'hero.alt': 'Infrared view of the Cosmic Cliffs in the Carina Nebula: towering clouds of gas and dust lit by young stars, with deep blue star fields above.',
      'hero.lead': 'Bringing curious minds together to explore the universe, understand its mysteries, and discover our place among the stars.',
      'hero.slogan': 'Look up. Think deeper. Explore further.',
      'hero.scroll': 'Begin the expedition',

      'about.kicker': 'About the association',
      'about.title': 'Everything begins<br>with a question.',
      'about.lead': 'The Astronomy Association is a student community for those who have looked up and wanted to know more.',
      'about.p1': 'We bring together students from across the university to observe the night sky, read the science behind it, and share what we find. Our work is educational and scientific: telescope sessions, workshops, talks and collaborative projects that turn curiosity into understanding.',
      'about.p2': 'No prior expertise is required. What matters is the willingness to ask, to measure carefully, to be wrong — and to look again.',
      'about.p1.label': 'Observation',
      'about.p1.desc': 'We begin with the sky itself.',
      'about.p2.label': 'Rigour',
      'about.p2.desc': 'We follow the evidence, not the assumption.',
      'about.p3.label': 'Openness',
      'about.p3.desc': 'We share what we learn.',
      'about.figure.tag': 'Laser guide star · UT4',
      'about.figcaption': 'ESO Very Large Telescope · Cerro Paranal, Chile · 24°37′S 70°24′W',
      'about.rail': 'Beyond the visible',
      'about.img.alt': 'A laser guide star beam rises from the Very Large Telescope array at Paranal into the Milky Way.',

      'fields.kicker': 'Areas of interest',
      'fields.title': 'Four directions<br>into the dark.',
      'fields.intro': 'Our interests run from the eyepiece to the edge of observable time. Each field is a different instrument for asking questions.',
      'fields.1.title': 'Observational Astronomy',
      'fields.1.desc': 'Telescope observations, celestial objects, night-sky sessions and the patient craft of amateur astronomy.',
      'fields.2.title': 'Astrophysics',
      'fields.2.desc': 'Stellar physics, black holes, galaxies and the physical processes that govern the universe.',
      'fields.3.title': 'Planetary Science',
      'fields.3.desc': 'Solar systems, planets, moons and exoplanets — worlds we can measure, compare and imagine.',
      'fields.4.title': 'Cosmology',
      'fields.4.desc': 'The origin, structure, evolution and large-scale properties of the universe.',
      'fields.1.img.alt': 'Stargazers under a green laser pointer beneath a star-filled sky during an astronomy camp.',
      'fields.2.img.alt': 'The Crab Nebula, a colourful expanding remnant of a supernova, imaged by Hubble.',
      'fields.3.img.alt': 'Saturn and its rings photographed by Cassini during equinox, with the rings nearly edge-on.',
      'fields.4.img.alt': 'The Hubble Ultra Deep Field, showing thousands of distant galaxies of different colours and shapes.',
      'fields.1.caption': 'Night observation · Astro Camp, Kosovo',
      'fields.2.caption': 'Messier 1 · Crab Nebula',
      'fields.3.caption': 'Saturn · Cassini',
      'fields.4.caption': 'Hubble Ultra Deep Field',

      'numbers.kicker': 'By the numbers',
      'numbers.title': 'Our Numbers',
      'numbers.intro': 'A snapshot of the association’s activity across membership, observation, education and outreach.',
      'stats.generalAssembly': 'General Assembly Members',
      'stats.activeMembers': 'Active Members',
      'stats.observations': 'Observation Sessions',
      'stats.educationalPrograms': 'Educational Programs',
      'stats.collaborativeProjects': 'Collaborative Projects',
      'stats.outreach': 'Outreach Activities',

      'events.kicker': 'Events & activities',
      'events.title': 'The programme.',
      'events.intro': 'A recurring cycle of observation, learning and exchange — built for students, and open to the university community.',
      'events.1.title': 'Stargazing Sessions',
      'events.1.desc': 'Guided nights at the telescope: finding constellations, tracking planets and learning the sky by looking at it.',
      'events.2.title': 'Astronomy Workshops',
      'events.2.desc': 'Practical sessions on optics, mounts, astrophotography and the tools of observation.',
      'events.3.title': 'Scientific Talks',
      'events.3.desc': 'Lectures and informal discussions on current research, missions and open questions in astronomy.',
      'events.4.title': 'Special Astronomy Events',
      'events.4.desc': 'Eclipses, oppositions, meteor showers and other moments that reward a shared sky.',
      'events.5.title': 'Educational Programs',
      'events.5.desc': 'Outreach for students and the wider university community, built around curiosity and clear explanation.',
      'events.1.img.alt': 'The visitor center telescope dome at Kitt Peak, lit red beneath a star-filled Milky Way.',
      'events.2.img.alt': 'The interior structure of a Very Large Telescope unit, with its mirrors and instrument platforms.',
      'events.3.img.alt': 'The empty auditorium and dome of the ESO Supernova planetarium.',
      'events.4.img.alt': 'The black disc of the Moon surrounded by the white corona of a total solar eclipse.',
      'events.5.img.alt': 'Visitors gathered at the entrance of a Very Large Telescope unit beneath a deep blue sky.',
      'events.caption.1': 'Kitt Peak Visitor Center · Arizona',
      'events.caption.2': 'Unit Telescope · Paranal Observatory',
      'events.caption.3': 'Planetarium · ESO Supernova',
      'events.caption.4': 'Total solar eclipse · 2017',
      'events.caption.5': 'VLT platform tour · Paranal',

      'projects.kicker': 'Projects & achievements',
      'projects.title': 'The work behind<br>the wonder.',
      'projects.intro': 'Observation becomes knowledge when it is recorded, checked and shared. These are the forms our projects take.',
      'projects.1.title': 'Astrophotography',
      'projects.1.desc': 'Deep-sky imaging, lunar and planetary work, and the processing discipline behind a single frame.',
      'projects.2.title': 'Student Research',
      'projects.2.desc': 'Small, supervised investigations that let members work with real data and real uncertainty.',
      'projects.3.title': 'Collaborative Projects',
      'projects.3.desc': 'Partnerships with observatories, departments and other student societies.',
      'projects.1.img.alt': 'The Orion Nebula in a Hubble mosaic: glowing clouds of gas and dust around a bright young cluster.',
      'projects.2.img.alt': 'ALMA radio antennas on the Chajnantor plateau at twilight, with the Magellanic Clouds above.',
      'projects.3.img.alt': 'Telescope domes of La Silla clustered on a ridge below the Milky Way.',

      'next.kicker': 'The year ahead',
      'next.title': "What's Next",
      'next.intro': 'Four activities are taking shape for the season ahead.',
      'next.1.title': 'A Series of Philosophy of Science Sessions',
      'next.2.title': 'Space Medicine Podcasts',
      'next.3.title': 'Monthly Astronomy Observation Sessions',
      'next.4.title': 'Scientific Visits to Shiraz Observatories',

      'team.kicker': 'Team',
      'team.title': 'The people<br>behind the lens.',
      'team.lead': 'The association is run by students who organise observations, teach practical skills and keep the programme moving.',
      'team.collective.label': 'The wider membership',
      'team.collective.text': 'Every student with a question is part of the work. The association is a place to begin — not a qualification you need before you arrive.',

      'join.kicker': 'Contact & links',
      'join.title': 'Somewhere, something is waiting to be discovered.',
      'join.lead': 'Join us. Look beyond the ordinary.',
      'join.linksLabel': 'Find us online',
      'join.telegram': 'Telegram Channel',
      'join.instagram': 'Instagram',
      'join.membership': 'General Assembly Membership',
      'join.open': 'Open link',
      'join.credit': 'Milky Way · ESO / S. Brunier',

      'qr.kicker': 'Scan to explore',
      'qr.title': 'Take the association with you.',
      'qr.fa': 'برای مشاهده وب‌سایت، اسکن کنید.',
      'qr.en': 'Scan to explore the website.',
      'qr.caption': 'Point your phone camera at the code.',

      'footer.name': 'Astronomy Association',
      'footer.meta': 'Shiraz University of Medical Sciences · Astronomy Association',
      'footer.top': 'Back to top',
      'footer.about': 'About',
      'footer.join': 'Contact',
      'footer.credits': 'Image credits & sources',
      'footer.creditsNote': 'Images are used for a non-commercial university presentation.',
      'footer.slogan': 'Look up. Think deeper. Explore further.',
      'footer.edition': 'Presentation edition · 2026',

      'news.kicker': 'News & updates',
      'news.title': 'Latest from<br>the association.',
      'news.intro': 'Announcements, observing notes and open calls from the association.',
      'news.1.title': 'Photographing the Pillars of Creation',
      'news.1.desc': 'Camera settings, tracking and processing for the Eagle Nebula, with a practice session to follow.',
      'news.2.title': 'Andromeda returns to the evening sky',
      'news.2.desc': 'Our nearest large galaxy climbs higher after sunset. A short guide to finding it without a telescope.',
      'news.3.title': "Jupiter's restless atmosphere",
      'news.3.desc': 'The planet’s bands and storms, and what a small telescope can reveal on a clear night.'
    },

    fa: {
      'meta.title': 'کانون نجوم دانشگاه علوم پزشکی شیراز — فراتر از دید',
      'meta.description': 'کانون نجوم دانشگاه علوم پزشکی شیراز؛ سفری در رصد، اخترفیزیک، علوم سیاره‌ای و کیهان‌شناسی.',
      'a11y.skip': 'رفتن به محتوا',
      'a11y.menu': 'باز کردن منو',
      'a11y.fullscreen': 'ورود به حالت تمام‌صفحه',
      'a11y.fullscreenExit': 'خروج از حالت تمام‌صفحه',
      'a11y.nav': 'بخش‌های ارائه',
      'a11y.navMobile': 'بخش‌های ارائه، موبایل',
      'a11y.footerNav': 'پانویس',
      'a11y.programme': 'فعالیت‌های کانون',
      'a11y.qr': 'کد QR برای ورود به وب‌سایت کانون',
      'a11y.brand': 'کانون نجوم — بازگشت به بالا',

      'brand.name': 'کانون نجوم',
      'brand.sub': 'دانشگاه علوم پزشکی شیراز',
      'nav.about': 'درباره',
      'nav.fields': 'حوزه‌ها',
      'nav.numbers': 'آمار',
      'nav.events': 'رویدادها',
      'nav.projects': 'پروژه‌ها',
      'nav.next': 'قدم بعدی',
      'nav.team': 'تیم',
      'nav.news': 'خبرها',
      'nav.joinLong': 'پیوستن به کانون',
      'nav.aboutLong': 'دربارهٔ کانون',
      'nav.fieldsLong': 'حوزه‌های علاقه',
      'nav.numbersLong': 'در یک نگاه',
      'nav.eventsLong': 'رویدادها و فعالیت‌ها',
      'nav.projectsLong': 'پروژه‌ها',
      'nav.nextLong': 'قدم بعدی چیست؟',
      'nav.teamLong': 'تیم',
      'nav.newsLong': 'خبرها',
      'header.join': 'همراه ما شوید',
      'menu.label': 'منو',
      'menu.foot': 'سر بلند کن. عمیق‌تر بیندیش. دورتر برو.',

      'hero.eyebrow.org': 'کانون نجوم',
      'hero.eyebrow.sep': '/',
      'hero.eyebrow.uni': 'دانشگاه علوم پزشکی شیراز',
      'hero.title.1': 'ما',
      'hero.title.2': 'کاوشگرانِ',
      'hero.title.3': 'کیهانیم.',
      'hero.alt': 'نمای فروسرخ از صخره‌های کیهانی در سحابی شاه‌تخته: ابرهای عظیم گاز و غبار که با ستارگان جوان روشن شده‌اند، در آسمانی پرستاره.',
      'hero.lead': 'کنجکاوی را کنار هم می‌آوریم تا کیهان را بشناسیم، رازهایش را بفهمیم و جای خود را میان ستاره‌ها پیدا کنیم.',
      'hero.slogan': 'سر بلند کن. عمیق‌تر بیندیش. دورتر برو.',
      'hero.scroll': 'آغاز سفر',

      'about.kicker': 'دربارهٔ کانون',
      'about.title': 'همه‌چیز با یک پرسش<br>آغاز می‌شود.',
      'about.lead': 'کانون نجوم، جمعی دانشجویی است برای کسانی که به آسمان نگاه کرده‌اند و می‌خواهند بیشتر بدانند.',
      'about.p1': 'دانشجویان دانشگاه را کنار هم می‌آوریم تا آسمان شب را رصد کنیم، علمِ پشت آن را بخوانیم و یافته‌هایمان را به اشتراک بگذاریم. کار ما آموزشی و علمی است: شب‌های رصد با تلسکوپ، کارگاه‌ها، نشست‌ها و پروژه‌های مشارکتی که کنجکاوی را به فهم تبدیل می‌کنند.',
      'about.p2': 'نیازی به دانش پیشین نیست. آنچه اهمیت دارد، آمادگی برای پرسیدن، اندازه‌گیری دقیق، پذیرفتن خطا و نگاه دوباره است.',
      'about.p1.label': 'رصد',
      'about.p1.desc': 'با خودِ آسمان آغاز می‌کنیم.',
      'about.p2.label': 'دقت علمی',
      'about.p2.desc': 'به شواهد تکیه می‌کنیم، نه به گمان.',
      'about.p3.label': 'گشودگی',
      'about.p3.desc': 'آنچه می‌آموزیم را به اشتراک می‌گذاریم.',
      'about.figure.tag': 'ستارهٔ راهنمای لیزری · UT4',
      'about.figcaption': 'تلسکوپ بسیار بزرگ ESO · سررو پارانال، شیلی · ۲۴°۳۷′ جنوبی ۷۰°۲۴′ غربی',
      'about.rail': 'فراتر از دید',
      'about.img.alt': 'پرتو ستارهٔ راهنمای لیزری از آرایهٔ تلسکوپ بسیار بزرگ در پارانال به سوی راه شیری.',

      'fields.kicker': 'حوزه‌های علاقه',
      'fields.title': 'چهار مسیر<br>به دل تاریکی.',
      'fields.intro': 'علاقهٔ ما از چشمی تلسکوپ تا لبهٔ زمانِ قابل مشاهده گسترده است. هر حوزه، ابزاری متفاوت برای پرسیدن است.',
      'fields.1.title': 'رصد نجومی',
      'fields.1.desc': 'رصد با تلسکوپ، اجرام آسمانی، شب‌های رصد و مهارت صبورانهٔ اخترشناسی آماتوری.',
      'fields.2.title': 'اخترفیزیک',
      'fields.2.desc': 'فیزیک ستارگان، سیاه‌چاله‌ها، کهکشان‌ها و فرایندهای فیزیکی حاکم بر کیهان.',
      'fields.3.title': 'علوم سیاره‌ای',
      'fields.3.desc': 'منظومه‌های سیاره‌ای، سیارات، قمرها و سیارات فراخورشیدی — جهانی که می‌توان سنجید، مقایسه کرد و تصور کرد.',
      'fields.4.title': 'کیهان‌شناسی',
      'fields.4.desc': 'خاستگاه، ساختار، تحول و ویژگی‌های بزرگ‌مقیاس کیهان.',
      'fields.1.img.alt': 'رصدگران زیر نشانگر لیزری سبز و آسمانی پرستاره در یک اردوی نجومی.',
      'fields.2.img.alt': 'سحابی خرچنگ، بازماندهٔ رنگارنگ و در حال گسترش یک ابرنواختر، تصویر هابل.',
      'fields.3.img.alt': 'زحل و حلقه‌هایش در تصویر کاسینی هنگام اعتدال، با حلقه‌ها تقریباً لبه‌ای.',
      'fields.4.img.alt': 'میدان ژرف هابل: هزاران کهکشان دوردست با رنگ‌ها و شکل‌های گوناگون.',
      'fields.1.caption': 'رصد شبانه · اردوی نجومی، کوزوو',
      'fields.2.caption': 'مسیه ۱ · سحابی خرچنگ',
      'fields.3.caption': 'زحل · کاسینی',
      'fields.4.caption': 'میدان ژرف هابل',

      'numbers.kicker': 'در یک نگاه',
      'numbers.title': 'آمار کانون',
      'numbers.intro': 'نمایی از فعالیت کانون در عضویت، رصد، آموزش و ترویج علم.',
      'stats.generalAssembly': 'اعضای مجمع عمومی',
      'stats.activeMembers': 'اعضای فعال',
      'stats.observations': 'جلسات رصد',
      'stats.educationalPrograms': 'برنامه‌های آموزشی',
      'stats.collaborativeProjects': 'پروژه‌های مشارکتی',
      'stats.outreach': 'فعالیت‌های ترویجی',

      'events.kicker': 'رویدادها و فعالیت‌ها',
      'events.title': 'برنامهٔ ما.',
      'events.intro': 'چرخه‌ای تکرارشونده از رصد، یادگیری و گفت‌وگو — ساخته‌شده برای دانشجویان و باز برای دانشگاه.',
      'events.1.title': 'شب‌های رصد',
      'events.1.desc': 'شب‌های راهنما با تلسکوپ: یافتن صور فلکی، دنبال کردن سیارات و آموختن آسمان با نگاه کردن به آن.',
      'events.2.title': 'کارگاه‌های اخترشناسی',
      'events.2.desc': 'جلسات عملی دربارهٔ اپتیک، پایه‌ها، عکاسی نجومی و ابزارهای رصد.',
      'events.3.title': 'نشست‌های علمی',
      'events.3.desc': 'سخنرانی‌ها و گفت‌وگوهای غیررسمی دربارهٔ پژوهش‌های تازه، مأموریت‌ها و پرسش‌های باز اخترشناسی.',
      'events.4.title': 'رویدادهای ویژهٔ نجومی',
      'events.4.desc': 'خورشیدگرفتگی‌ها، مقابله‌ها، بارش‌های شهابی و لحظه‌هایی که آسمانِ مشترک را پاداش می‌دهند.',
      'events.5.title': 'برنامه‌های آموزشی',
      'events.5.desc': 'ترویج علم برای دانشجویان و دانشگاه، بر پایهٔ کنجکاوی و توضیح روشن.',
      'events.1.img.alt': 'گنبد تلسکوپ مرکز بازدیدکنندگان کیت‌پیک، روشن با نور سرخ زیر راه شیری پرستاره.',
      'events.2.img.alt': 'ساختار درونی یکی از تلسکوپ‌های واحد VLT با آینه‌ها و سکوهای ابزار.',
      'events.3.img.alt': 'سالن و گنبد خالی آسمان‌نمای ESO سوپرنوا.',
      'events.4.img.alt': 'قرص سیاه ماه در میان تاج سفید یک خورشیدگرفتگی کامل.',
      'events.5.img.alt': 'بازدیدکنندگان در ورودی یکی از تلسکوپ‌های واحد VLT زیر آسمان آبی.',
      'events.caption.1': 'مرکز بازدیدکنندگان کیت‌پیک · آریزونا',
      'events.caption.2': 'تلسکوپ واحد · رصدخانهٔ پارانال',
      'events.caption.3': 'آسمان‌نما · ESO سوپرنوا',
      'events.caption.4': 'خورشیدگرفتگی کامل · ۲۰۱۷',
      'events.caption.5': 'بازدید از سکوی VLT · پارانال',

      'projects.kicker': 'پروژه‌ها و دستاوردها',
      'projects.title': 'کارِ پشتِ<br>شگفتی.',
      'projects.intro': 'رصد زمانی دانش می‌شود که ثبت، بازبینی و منتشر شود. این‌ها شکل‌هایی است که پروژه‌های ما به خود می‌گیرند.',
      'projects.1.title': 'عکاسی نجومی',
      'projects.1.desc': 'تصویربرداری از ژرفای آسمان، ماه و سیارات، و نظم پردازشی پشت یک تصویر.',
      'projects.2.title': 'پژوهش دانشجویی',
      'projects.2.desc': 'پژوهش‌های کوچک و زیر نظر، که اعضا را با دادهٔ واقعی و عدم‌قطعیت واقعی درگیر می‌کند.',
      'projects.3.title': 'پروژه‌های مشارکتی',
      'projects.3.desc': 'همکاری با رصدخانه‌ها، گروه‌های دانشگاهی و دیگر انجمن‌های دانشجویی.',
      'projects.1.img.alt': 'سحابی شکارچی در چیدمان هابل: ابرهای درخشان گاز و غبار پیرامون خوشهٔ جوان و روشن.',
      'projects.2.img.alt': 'آنتن‌های رادیویی آلما در فلات چاخنانتور هنگام گرگ‌ومیش، با ابرهای ماژلانی در بالا.',
      'projects.3.img.alt': 'گنبدهای تلسکوپ لاسییا بر فراز یک خط‌الرأس، زیر راه شیری.',

      'next.kicker': 'برنامهٔ پیشِ رو',
      'next.title': 'قدم بعدی چیست؟',
      'next.intro': 'چهار فعالیت برای فصل پیشِ رو در حال شکل گرفتن است.',
      'next.1.title': 'برگزاری سلسله جلسات فلسفه علم',
      'next.2.title': 'پادکست‌های Space Medicine',
      'next.3.title': 'رصدهای ماهیانه',
      'next.4.title': 'بازدید علمی از رصدخانه‌های شیراز',

      'team.kicker': 'تیم',
      'team.title': 'آدم‌های پشت<br>تلسکوپ.',
      'team.lead': 'کانون را دانشجویانی اداره می‌کنند که رصدها را سازمان می‌دهند، مهارت‌های عملی را آموزش می‌دهند و برنامه را پیش می‌برند.',
      'team.collective.label': 'اعضای کانون',
      'team.collective.text': 'هر دانشجویی که پرسشی دارد بخشی از این کار است. کانون جای شروع است — نه مدرکی که پیش از آمدن لازم باشد.',

      'join.kicker': 'ارتباط با ما',
      'join.title': 'جایی، چیزی در انتظار کشف شدن است.',
      'join.lead': 'همراه ما شوید. فراتر از معمول را ببینید.',
      'join.linksLabel': 'ما را دنبال کنید',
      'join.telegram': 'کانال تلگرام',
      'join.instagram': 'اینستاگرام',
      'join.membership': 'لینک عضویت مجمع عمومی',
      'join.open': 'باز کردن پیوند',
      'join.credit': 'راه شیری · ESO / S. Brunier',

      'qr.kicker': 'اسکن کنید',
      'qr.title': 'کانون را همراه خود داشته باشید.',
      'qr.fa': 'برای مشاهده وب‌سایت، اسکن کنید.',
      'qr.en': 'Scan to explore the website.',
      'qr.caption': 'دوربین گوشی را روی کد بگیرید.',

      'footer.name': 'کانون نجوم',
      'footer.meta': 'دانشگاه علوم پزشکی شیراز · کانون نجوم',
      'footer.top': 'بازگشت به بالا',
      'footer.about': 'درباره',
      'footer.join': 'ارتباط',
      'footer.credits': 'اعتبار تصاویر و منابع',
      'footer.creditsNote': 'تصاویر برای ارائهٔ دانشگاهی و غیرتجاری استفاده شده‌اند.',
      'footer.slogan': 'سر بلند کن. عمیق‌تر بیندیش. دورتر برو.',
      'footer.edition': 'نسخهٔ ارائه · ۱۴۰۵',

      'news.kicker': 'خبرها و به‌روزرسانی‌ها',
      'news.title': 'تازه‌ها از<br>کانون.',
      'news.intro': 'اطلاعیه‌ها، یادداشت‌های رصد و فراخوان‌های کانون.',
      'news.1.title': 'عکاسی از ستون‌های آفرینش',
      'news.1.desc': 'تنظیمات دوربین، تعقیب و پردازش برای سحابی عقاب، همراه با جلسهٔ تمرین.',
      'news.2.title': 'بازگشت آندرومدا به آسمان شب',
      'news.2.desc': 'نزدیک‌ترین کهکشان بزرگ به ما پس از غروب بالاتر می‌آید. راهنمای کوتاهی برای یافتن آن بدون تلسکوپ.',
      'news.3.title': 'جوِ بی‌قرار مشتری',
      'news.3.desc': 'نوارها و طوفان‌های این سیاره و آنچه یک تلسکوپ کوچک در شبی روشن نشان می‌دهد.'
    }
  }
};
