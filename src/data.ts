import { Lawyer, PracticeAreaDetail, DocumentTemplate, LegalArticle } from './types';

export const PRACTICE_AREAS: PracticeAreaDetail[] = [
  {
    id: 'criminal',
    name: 'Criminal Law',
    urduName: 'فوجداری قوانین (Criminal Law)',
    description: 'Expert defense, bail applications, trial representation, and appeals under the Pakistan Penal Code (PPC) and Code of Criminal Procedure (CrPC).',
    urduDescription: 'تعزیراتِ پاکستان اور ضابطہ فوجداری کے تحت ضمانت، مقدمات کی پیروی اور اپیلوں میں ماہرانہ دفاع۔',
    icon: 'Shield',
    details: [
      'Bail Applications (Pre-Arrest & Post-Arrest bail)',
      'Defense in FIRs, police investigation assistance, and trial defense',
      'Quashment of FIR petitions in High Courts',
      'Appeals against conviction and criminal revision petitions'
    ],
    urduDetails: [
      'ضمانت قبل از گرفتاری اور بعد از گرفتاری کی درخواستیں',
      'ایف آئی آر میں دفاع، پولیس تحقیقات میں معاونت اور ٹرائل دفاع',
      'ہائی کورٹ میں ایف آئی آر خارج کرنے کی درخواستیں',
      'سزا کے خلاف اپیلیں اور فوجداری نظرثانی کی درخواستیں'
    ]
  },
  {
    id: 'family',
    name: 'Family Law',
    urduName: 'عائلی قوانین (Family Law)',
    description: 'Compassionate and expert resolution of divorce (Khula), child custody, dower (Haq-e-Mehr), and maintenance disputes under the Muslim Family Laws Ordinance.',
    urduDescription: 'مسلم فیملی لاز آرڈیننس کے تحت طلاق، خلع، بچوں کی حضانت، حق مہر اور نان نفقہ کے تنازعات کا حل۔',
    icon: 'HeartHandshake',
    details: [
      'Khula and Divorce legal proceedings',
      'Child Custody and Guardianship petitions',
      'Recovery of Maintenance for wife and children',
      'Recovery of Dower (Haq-e-Mehr) and Dowry Articles'
    ],
    urduDetails: [
      'خلع اور طلاق کے قانونی معاملات',
      'بچوں کی حضانت اور سرپرستی کی درخواستیں',
      'بیوی اور بچوں کے نان نفقہ کی وصولی',
      'حق مہر اور جہیز کے سامان کی وصولی'
    ]
  },
  {
    id: 'civil',
    name: 'Civil Law',
    urduName: 'سول قوانین (Civil Law)',
    description: 'Litigation, breach of contract, recovery of money, stay orders, and declaration suits under the Civil Procedure Code (CPC).',
    urduDescription: 'ضابطہ دیوانی کے تحت معاہدے کی خلاف ورزی، رقم کی وصولی، حکم امتناعی اور حقِ دعویٰ کے مقدمات۔',
    icon: 'Scale',
    details: [
      'Suits for Specific Performance of Contract',
      'Recovery of Money and Damages',
      'Stay Orders and Injunctions',
      'Partition of joint family properties'
    ],
    urduDetails: [
      'معاہدے کی تکمیلِ خاص کے مقدمات',
      'رقم اور ہرجانے کی وصولی کے دعوے',
      'حکم امتناعی (سٹے آرڈرز) کی درخواستیں',
      'مشترکہ خاندانی جائیدادوں کی تقسیم'
    ]
  },
  {
    id: 'property',
    name: 'Property Law',
    urduName: 'جائیداد کے قوانین (Property Law)',
    description: 'Property verification, registration, title disputes, illegal dispossession, rent disputes, and inheritance distribution under the Transfer of Property Act.',
    urduDescription: 'انتقالِ جائیداد ایکٹ کے تحت جائیداد کی تصدیق، رجسٹریشن، ملکیتی تنازعات، ناجائز قبضہ اور وراثت کی تقسیم۔',
    icon: 'Home',
    details: [
      'Title verification and due diligence of real estate',
      'Drafting of Sale Deeds, Gift Deeds, and Lease Agreements',
      'Suits under Illegal Dispossession Act (reclaiming land)',
      'Land acquisition and compensation disputes'
    ],
    urduDetails: [
      'رئیل اسٹیٹ کی ملکیتی دستاویزات کی تصدیق',
      'بیع نامہ، ہبہ نامہ اور کرایہ نامہ کی تیاری',
      'غیر قانونی بے دخلی ایکٹ کے تحت مقدمات (قبضہ چھڑوانا)',
      'سرکاری حصولِ اراضی اور معاوضے کے تنازعات'
    ]
  },
  {
    id: 'corporate',
    name: 'Corporate & Business Law',
    urduName: 'کارپوریٹ قوانین (Corporate Law)',
    description: 'Company incorporation with SECP, partnership drafting, mergers, joint ventures, compliance, and IP litigation for businesses.',
    urduDescription: 'ایس ای سی پی کے ساتھ کمپنی رجسٹریشن، شراکت داری، الحاق، اور کاروبار کے لیے قانونی تعمیل۔',
    icon: 'Briefcase',
    details: [
      'Company Registration with Securities and Exchange Commission of Pakistan (SECP)',
      'Partnership Deeds and Joint Venture agreements drafting',
      'Corporate compliance, filing annual forms, and secretarial services',
      'Winding-up of companies and shareholder dispute resolution'
    ],
    urduDetails: [
      'سیکیورٹیز اینڈ ایکسچینج کمیشن آف پاکستان (SECP) کے ساتھ کمپنی رجسٹریشن',
      'پارٹنرشپ ڈیڈ اور جوائنٹ وینچر معاہدوں کی تیاری',
      'کارپوریٹ تعمیل، سالانہ فارمز جمع کرانا اور سیکریٹریل خدمات',
      'کمپنیوں کا خاتمہ اور شیئر ہولڈر تنازعات کا حل'
    ]
  },
  {
    id: 'tax',
    name: 'Tax Law',
    urduName: 'ٹیکس قوانین (Tax Law)',
    description: 'FBR NTN registration, income tax/sales tax filing, active taxpayer list representation, and FBR appeals.',
    urduDescription: 'ایف بی آر این ٹی این رجسٹریشن، انکم ٹیکس اور سیلز ٹیکس فائلنگ، اور ایف بی آر اپیلیں۔',
    icon: 'Coins',
    details: [
      'FBR NTN and Sales Tax Registration (STRN)',
      'Filing of Income Tax and Sales Tax returns for individuals and businesses',
      'Representation before Commissioner Appeals and Appellate Tribunal Inland Revenue',
      'Tax planning and audits response advisory'
    ],
    urduDetails: [
      'ایف بی آر این ٹی این اور سیلز ٹیکس رجسٹریشن (STRN)',
      'افراد اور کاروبار کے لیے انکم ٹیکس اور سیلز ٹیکس گوشوارے جمع کرانا',
      'کمشنر اپیلز اور ایپلیٹ ٹریبونل ان لینڈ ریونیو کے سامنے نمائندگی',
      'ٹیکس پلاننگ اور آڈٹ نوٹسز کے جوابات کی تیاری'
    ]
  },
  {
    id: 'immigration',
    name: 'Immigration Law',
    urduName: 'امیگریشن قوانین (Immigration Law)',
    description: 'Visa appeals, work permit compliance, study visas, business immigration, and overseas Pakistani citizenship dual-national legal matters.',
    urduDescription: 'ویزہ اپیلیں، ورک پرمٹ تعمیل، اسٹڈی ویزہ، بزنس امیگریشن، اور دہری شہریت کے قانونی امور۔',
    icon: 'PlaneTakeoff',
    details: [
      'Business and Investment Immigration advisory (UK, US, Canada, EU)',
      'Representation in visa rejection appeals and administrative reviews',
      'Foreign work permit compliance and student visa documentation',
      'Dual citizenship matters and Overseas Pakistani rights enforcement'
    ],
    urduDetails: [
      'بزنس اور انویسٹمنٹ امیگریشن ایڈوائزری (برطانیہ، امریکہ، کینیڈا، یورپ)',
      'ویزہ مسترد ہونے کے خلاف اپیلوں اور انتظامی جائزوں میں نمائندگی',
      'غیر ملکی ورک پرمٹ اور اسٹوڈنٹ ویزہ دستاویزات کی تعمیل',
      'دہری شہریت کے معاملات اور سمندر پار پاکستانیوں کے حقوق کا تحفظ'
    ]
  },
  {
    id: 'cybercrime',
    name: 'Cyber Crime Law',
    urduName: 'سائبر کرائم قوانین (Cyber Crime)',
    description: 'Defending and prosecuting cyber harassment, identity theft, financial fraud, and data breaches under the Prevention of Electronic Crimes Act (PECA).',
    urduDescription: 'سائبر ہراساں کرنے، شناخت چوری، مالیاتی فراڈ اور ڈیٹا کی چوری کے خلاف قانون تحفظ (پیکا کے تحت)۔',
    icon: 'Globe',
    details: [
      'Filing complaints with FIA Cyber Crime Wing (harassment, blackmailing)',
      'Defense against trials initiated under PECA',
      'Online reputation defense, defamation suits, and takedown notices',
      'Cyber fraud and unauthorized transaction dispute resolution'
    ],
    urduDetails: [
      'ایف آئی اے سائبر کرائم ونگ میں شکایات درج کرانا (ہراساں کرنا، بلیک میلنگ)',
      'پیکا (PECA) کے تحت شروع ہونے والے ٹرائلز کے خلاف دفاع',
      'آن لائن ساکھ کا تحفظ، ہتکِ عزت کے دعوے اور مواد ہٹانے کے نوٹسز',
      'سائبر فراڈ اور غیر مجاز بینکنگ ٹرانزیکشنز کے تنازعات'
    ]
  },
  {
    id: 'banking',
    name: 'Banking Law',
    urduName: 'بینکنگ قوانین (Banking Law)',
    description: 'Assistance with loan recovery suits, banking tribunal representation, financial regulatory compliance, and consumer banking protection.',
    urduDescription: 'قرضوں کی وصولی کے مقدمات، بینکنگ ٹریبونل میں نمائندگی، اور صارفین کے بینکنگ حقوق کا تحفظ۔',
    icon: 'Landmark',
    details: [
      'Suits before Banking Courts under Financial Institutions Recovery of Finances Ordinance',
      'Defending recovery actions, auction stay orders, and settlement negotiations',
      'Regulatory compliance audit for microfinance and commercial banks',
      'State Bank of Pakistan (SBP) banking ombudsman complaints filing'
    ],
    urduDetails: [
      'بینکنگ عدالتوں میں مالیاتی اداروں کے قوانین کے تحت مقدمات کی پیروی',
      'قرض ریکوری اور نیلامی کے خلاف حکم امتناعی، اور تصفیہ کی بات چیت',
      'مائیکرو فنانس اور تجارتی بینکوں کے لیے ریگولیٹری تعمیل آڈٹ',
      'اسٹیٹ بینک آف پاکستان کے بینکنگ محتسب میں شکایات دائر کرنا'
    ]
  },
  {
    id: 'employment',
    name: 'Employment & Labor Law',
    urduName: 'ملازمت کے قوانین (Labor Law)',
    description: 'Drafting employment contracts, resolving wrongful terminations, labor court representations, gratuity, pension, and workplace safety compliance.',
    urduDescription: 'ملازمت کے معاہدوں کی تیاری، غیر قانونی برطرفی، لیبر کورٹ میں نمائندگی، اور گریجویٹی کے تنازعات۔',
    icon: 'Users',
    details: [
      'Drafting HR Policies, employment contracts, and NDA agreements',
      'Wrongful termination representation in Labor Courts',
      'Gratuity, provident fund, and pension claim recovery suits',
      'Social security compliance (PESSI/SESSI) and EOBI matters'
    ],
    urduDetails: [
      'کاروبار کے لیے ایچ آر پالیسی، ملازمت کے معاہدے اور این ڈی اے کی تیاری',
      'لیبر عدالتوں میں ملازمت سے غیر قانونی برطرفی کے خلاف نمائندگی',
      'گریجویٹی، پروویڈنٹ فنڈ، اور پنشن کے کلیمز کی وصولی',
      'سوشل سیکیورٹی اور ای او بی آئی (EOBI) کے معاملات کی تعمیل'
    ]
  },
  {
    id: 'consumer',
    name: 'Consumer Protection',
    urduName: 'صارفین کے حقوق کا تحفظ (Consumer Protection)',
    description: 'Filing complaints in Consumer Courts for defective products, poor services, fake advertising, and recovering heavy damages.',
    urduDescription: 'ناقص مصنوعات، خراب سروسز، اور جھوٹے اشتہارات کے خلاف کنزیومر عدالتوں میں ہرجانے کے دعوے۔',
    icon: 'ShoppingCart',
    details: [
      'Legal notices to manufacturers/retailers for defective items',
      'Filing damages complaints in District Consumer Protection Courts',
      'Litigation for faulty services (medical negligence, poor construction)',
      'Consumer rights awareness and product recall actions'
    ],
    urduDetails: [
      'ناقص اشیاء پر مینوفیکچررز اور خوردہ فروشوں کو قانونی نوٹس بھیجنا',
      'ضلعی کنزیومر پروٹیکشن عدالتوں میں ہرجانے کے دعوے دائر کرنا',
      'ناقص سروسز (جیسے طبی غفلت، ناقص تعمیرات) کے خلاف قانونی کارروائی',
      'صارفین کے حقوق کے بارے میں آگاہی اور مصنوعات کی واپسی کے اقدامات'
    ]
  },
  {
    id: 'intellectual',
    name: 'Intellectual Property',
    urduName: 'دانشورانہ اثاثوں کا تحفظ (IP Law)',
    description: 'Trademark registration, patent applications, copyright protection, industrial designs, and IPO Pakistan litigation.',
    urduDescription: 'آئی پی او پاکستان کے تحت ٹریڈ مارک، پیٹنٹ اور کاپی رائٹ کی رجسٹریشن اور حقوق کا تحفظ۔',
    icon: 'Lightbulb',
    details: [
      'Trademark, Patent, and Copyright registration with IPO Pakistan',
      'Defense in IP infringement suits and cease & desist notices drafting',
      'Domain name dispute resolution and software copyright audits',
      'Anti-counterfeiting strategies and border custom actions'
    ],
    urduDetails: [
      'آئی پی او پاکستان کے ساتھ ٹریڈ مارک، پیٹنٹ اور کاپی رائٹ کی رجسٹریشن',
      'حقوق کی چوری کے خلاف قانونی چارہ جوئی اور قانونی نوٹسز کی تیاری',
      'ڈومین نیم کے تنازعات کا حل اور سافٹ ویئر کاپی رائٹ آڈٹ',
      'جعلی مصنوعات کی فروخت کی روک تھام کے لیے حکمتِ عملی'
    ]
  }
];

export const LAWYERS: Lawyer[] = [
  {
    id: 'zahid-jamil',
    name: 'Barrister Zahid Jamil',
    title: 'Senior Corporate & Commercial Counsel',
    court: 'Advocate Supreme Court of Pakistan',
    bio: 'Barrister Zahid Jamil is a globally recognized legal authority in corporate restructuring, SECP filings, and tax litigation. With over 25 years of standing in the Supreme Court, he advises Fortune 500 companies, local conglomerates, and major tech startups in Pakistan.',
    photo: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400',
    qualifications: ['LL.B (Hons) - University of London', 'Barrister-at-Law - Gray\'s Inn, London', 'Member - Supreme Court Bar Association of Pakistan'],
    experience: 25,
    practiceAreas: ['Corporate & Business Law', 'Tax Law', 'Banking Law', 'Intellectual Property'],
    languages: ['English', 'Urdu', 'Punjabi'],
    location: 'Office 402, Clifton Block 4, Karachi',
    consultationFee: 15000,
    rating: 4.9,
    reviews: [
      { id: 'r1', author: 'Suleman K.', rating: 5, comment: 'Extremely professional counsel. Helped our startup register with SECP and structure our seed funding seamlessly.', date: '2026-05-12' },
      { id: 'r2', author: 'Nadeem Enterprise', rating: 5, comment: 'Exceptional defense in a high-value FBR corporate tax audit notice. Highly recommended!', date: '2026-06-01' }
    ]
  },
  {
    id: 'asma-hamid',
    name: 'Asma Hamid',
    title: 'Senior Civil Litigator & Employment Expert',
    court: 'Advocate High Court',
    bio: 'Asma Hamid is a leading expert in civil disputes, contractual negotiations, and employment law. She represents large financial institutions, industrial employers, and key executives before the High Court and labor tribunals with a stellar success rate.',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    qualifications: ['LL.B (Hons) - Lahore University of Management Sciences (LUMS)', 'LL.M - Harvard Law School'],
    experience: 18,
    practiceAreas: ['Civil Law', 'Employment & Labor Law', 'Consumer Protection', 'Family Law'],
    languages: ['English', 'Urdu'],
    location: '12-A, Gulberg III, Lahore',
    consultationFee: 8000,
    rating: 4.8,
    reviews: [
      { id: 'r3', author: 'Zobia R.', rating: 5, comment: 'Asma Hamid guided me through a difficult property partition suit. Her strategy was brilliant, saving us years of litigation.', date: '2026-04-18' },
      { id: 'r4', author: 'Ali Khan', rating: 4, comment: 'Very professional, she explained complex labor laws clearly. She successfully resolved our wrongful termination case.', date: '2026-06-25' }
    ]
  },
  {
    id: 'ali-ashfaq',
    name: 'Mian Ali Ashfaq',
    title: 'White Collar & Cyber Crime Defense Advocate',
    court: 'Advocate High Court',
    bio: 'Mian Ali Ashfaq is renowned for his tactical acumen in defending individuals and corporations against complex FIA and NAB white-collar crime investigations. He has successfully argued high-profile bail and quashment petitions under PECA (Cyber Crime) and PPC.',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    qualifications: ['LL.B - Punjab University Law College', 'Diploma in Cyber Law - UK'],
    experience: 15,
    practiceAreas: ['Criminal Law', 'Cyber Crime Law', 'Banking Law'],
    languages: ['English', 'Urdu', 'Punjabi', 'Pashto'],
    location: 'Street 11, Sector F-7/2, Islamabad',
    consultationFee: 12000,
    rating: 5.0,
    reviews: [
      { id: 'r5', author: 'Bilal Ch.', rating: 5, comment: 'Unparalleled criminal defense lawyer in Islamabad. Secured pre-arrest bail for me in a highly complex cyber blackmailing case.', date: '2026-06-11' },
      { id: 'r6', author: 'Faraz M.', rating: 5, comment: 'Exceptional legal knowledge. His command over FIA procedural rules saved our business from false fraud allegations.', date: '2026-07-02' }
    ]
  },
  {
    id: 'sidra-qureshi',
    name: 'Sidra Qureshi',
    title: 'Family Law & Civil Litigation Attorney',
    court: 'Advocate High Court',
    bio: 'Sidra Qureshi specializes in family law arbitration, divorce disputes, child custody negotiations, and property inheritance cases. She is highly praised for her empathetic approach, strong client communication, and rigorous courtroom presentation.',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    qualifications: ['LL.B (Hons) - Quaid-e-Azam University', 'Certified Mediator - ADR Pakistan'],
    experience: 10,
    practiceAreas: ['Family Law', 'Property Law', 'Consumer Protection', 'Civil Law'],
    languages: ['English', 'Urdu', 'Hindko'],
    location: 'Chamber 45, District Courts, Rawalpindi',
    consultationFee: 5000,
    rating: 4.7,
    reviews: [
      { id: 'r7', author: 'Sadia Malik', rating: 5, comment: 'She is a godsend for family disputes. She fought my child custody case with utmost dedication and secured a positive outcome.', date: '2026-03-29' },
      { id: 'r8', author: 'Amir S.', rating: 4, comment: 'Helped draft our family property settlement deed. Very helpful and responsive throughout the mediation process.', date: '2026-05-09' }
    ]
  },
  {
    id: 'bilal-ahmed',
    name: 'Bilal Ahmed Khan',
    title: 'Intellectual Property & Immigration Specialist',
    court: 'Advocate High Court',
    bio: 'Bilal Ahmed is a specialized intellectual property rights enforcement lawyer and foreign immigration expert. He assists local creators, developers, and entrepreneurs secure international patent rights and coordinates investor visas for dual citizens.',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    qualifications: ['LL.B (Hons) - University of Peshawar', 'Postgrad Diploma in IP Law - Germany'],
    experience: 12,
    practiceAreas: ['Intellectual Property', 'Immigration Law', 'Corporate & Business Law'],
    languages: ['English', 'Urdu', 'Pashto'],
    location: 'Office 2, Deans Trade Center, Peshawar',
    consultationFee: 6000,
    rating: 4.8,
    reviews: [
      { id: 'r9', author: 'Tariq Shinwari', rating: 5, comment: 'Registered our software trademark with IPO Pakistan in record time. Excellent service.', date: '2026-04-05' },
      { id: 'r10', author: 'M. Imran', rating: 5, comment: 'Very professional visa refusal appeal assistance. Got my Canadian study visa re-approved on appeal.', date: '2026-06-30' }
    ]
  },
  {
    id: 'aisha-malik',
    name: 'Aisha Malik',
    title: 'Immigration & Consumer Protection Counsel',
    court: 'Advocate High Court',
    bio: 'Aisha Malik specializes in consumer rights litigation, medical malpractice claims, and corporate immigration. She regularly litigates defective product damages suits before district consumer protection courts and advises overseas Pakistanis on visa compliance.',
    photo: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=400',
    qualifications: ['LL.B (Hons) - Bahauddin Zakariya University (Multan)', 'LL.M in Global Law - University of Sydney'],
    experience: 11,
    practiceAreas: ['Immigration Law', 'Consumer Protection', 'Civil Law'],
    languages: ['English', 'Urdu', 'Saraiki'],
    location: '41-C, Officers Colony, Multan',
    consultationFee: 5000,
    rating: 4.9,
    reviews: [
      { id: 'r11', author: 'Dr. Shahzad', rating: 5, comment: 'Filed a defect lawsuit in Multan Consumer Court against an automotive manufacturer and won a substantial settlement.', date: '2026-02-14' },
      { id: 'r12', author: 'Zulqarnain A.', rating: 5, comment: 'Superb consultation. Clear understanding of modern immigration laws and citizenship criteria.', date: '2026-05-20' }
    ]
  }
];

export const LEGAL_ARTICLES: LegalArticle[] = [
  {
    id: 'art-child-custody',
    title: 'Understanding Child Custody Laws in Pakistan',
    category: 'Family Law',
    summary: 'A detailed overview of the "welfare of the minor" doctrine, guardian appointment, visitation rights for parents, and child custody rules under Pakistani law.',
    content: `In Pakistan, child custody disputes are primarily governed by the Guardians and Wards Act, 1890. The overriding consideration of the court is always the "Welfare of the Minor" (Hizanat). 

### Key Principles:
1. **Hizanat (Maternal Custody Rights):** Traditionally, the mother has the right of custody (Hizanat) of a male child up to the age of 7 years, and of a female child up to puberty (usually 12-14 years). This is subject to exceptions if the mother marries a stranger or is proven to lead an unfit lifestyle.
2. **Father\'s Role:** The father is always considered the natural guardian of the child. Even while the child is in the custody of the mother, the father is legally obligated to provide financial maintenance.
3. **Welfare Doctrine:** Modern High Court rulings have repeatedly asserted that custody can be shifted away from traditional defaults if the minor\'s educational, moral, physical, and emotional welfare is better served elsewhere.

### How to Initiate Custody Action:
- File a petition under Section 25 of the Guardians and Wards Act in the Family Court of the city where the minor currently resides.
- The court will establish temporary visitation rights (interim custody) for the non-custodial parent during the pendency of the suit.`,
    urduTitle: 'پاکستان میں بچوں کی حضانت (کسٹڈی) کے قوانین کا فہم',
    urduSummary: 'پاکستانی قانون کے تحت نابالغ کی بہبود کا نظریہ، سرپرست کا تقرر، والدین کے ملاقات کے حقوق اور حضانت کے بنیادی اصولوں پر مفصل جائزہ۔',
    urduContent: `پاکستان میں بچوں کے حقوق اور حضانت (Custody) کے تنازعات بنیادی طور پر گارڈینز اینڈ وارڈز ایکٹ 1890 کے تحت طے کیے جاتے ہیں۔ عدالت کا سب سے اہم فیصلہ ہمیشہ "نابالغ کی بہبود" (Welfare of the Minor) پر مبنی ہوتا ہے۔

### بنیادی اصول:
1۔ **حقِ حضانت (ماں کا حق):** روایتی طور پر، ماں کو 7 سال کی عمر تک بیٹے اور بلوغت (عام طور پر 12-14 سال) تک بیٹی کی حضانت کا بنیادی حق حاصل ہے۔ تاہم، اگر ماں کسی اجنبی سے شادی کر لے یا اس کے غیر موزوں ہونے کے ثبوت ہوں، تو یہ حق ختم ہو سکتا ہے۔
2۔ **باپ کا کردار:** باپ کو ہمیشہ بچے کا حقیقی سرپرست (Natural Guardian) تسلیم کیا جاتا ہے۔ بچہ ماں کی تحویل میں ہونے کے باوجود، باپ قانونی طور پر بچے کے نان نفقہ کا ذمہ دار ہوتا ہے۔
3۔ **بہبود کا نظریہ:** ہائی کورٹ کے جدید فیصلوں کے مطابق، اگر بچے کی تعلیم و تربیت، اخلاقی، جسمانی اور جذباتی بہبود کسی ایک والدین کے پاس بہتر ہو تو روایتی قواعد سے ہٹ کر فیصلہ کیا جا سکتا ہے۔

### کسٹڈی کا مقدمہ دائر کرنے کا طریقہ:
- گارڈینز اینڈ وارڈز ایکٹ کی دفعہ 25 کے تحت فیملی کورٹ میں درخواست دائر کی جاتی ہے جہاں بچہ رہائش پذیر ہو۔
- عدالت مقدمہ کے دوران دوسرے فریق کے لیے عبوری ملاقات کے اوقات (ملاقاتی حقوق) کا تعین کرتی ہے۔`,
    courtProcedure: 'Filing a petition under Section 25 of Guardians & Wards Act 1890 before the Family Judge.',
    relevantLaw: 'Section 25 & 12 of the Guardians and Wards Act, 1890; Muslim Family Laws Ordinance, 1961.'
  },
  {
    id: 'art-peca-cybercrime',
    title: 'The Prevention of Electronic Crimes Act (PECA) 2016 Guide',
    category: 'Cyber Crime Law',
    summary: 'A plain-English guide covering cyber harassment, online blackmail, identity theft, and defamatory content, with procedural steps for filing an FIA complaint.',
    content: `The Prevention of Electronic Crimes Act (PECA) 2016 is the primary legal framework regulating the internet, social media, and electronic communication in Pakistan. Under PECA, the Federal Investigation Agency (FIA) acts as the exclusive investigating agency.

### Common PECA Offenses & Penalties:
1. **Cyber Harassment / Blackmailing (Section 21):** Making, transmitting, or uploading photos/videos of an individual without consent to blackmail or defame them. Imprisonment up to 5 years, or fine up to PKR 5 Million, or both.
2. **Identity Theft (Section 18):** Unauthorized use of another person\'s identity, photos, or name on social media (fake accounts). Imprisonment up to 3 years, or fine up to PKR 1 Million, or both.
3. **Cyber Stalking (Section 24):** Harassing, monitoring, or contacting an individual repeatedly via emails, WhatsApp, or social media despite clear rejection.

### How to File a Cyber Crime Complaint:
- **Online:** Register on the FIA Cyber Crime portal (https://complaint.fia.gov.pk) and upload screenshots, URLs, and video proof.
- **Physical Walk-in:** Visit your nearest FIA Cyber Crime Reporting Center (CCRC) in major cities (Karachi, Lahore, Islamabad, Peshawar, Multan, etc.) with printed evidence.`,
    urduTitle: 'پریوینشن آف الیکٹرانک کرائمز ایکٹ (PECA) 2016 گائیڈ',
    urduSummary: 'سائبر ہراسگی، آن لائن بلیک میلنگ، اور فیک آئی ڈیز کے خلاف قانونی کارروائی اور ایف آئی اے (FIA) میں شکایت درج کرانے کے مراحل۔',
    urduContent: `پریوینشن آف الیکٹرانک کرائمز ایکٹ (PECA) 2016 پاکستان میں انٹرنیٹ، سوشل میڈیا اور الیکٹرانک مواصلات کو باقاعدہ بنانے کا بنیادی قانون ہے۔ اس ایکٹ کے تحت وفاقی تحقیقاتی ایجنسی (FIA) کا سائبر کرائم ونگ واحد تحقیقاتی ادارہ ہے۔

### اہم جرائم اور سزائیں:
1۔ **سائبر ہراسگی اور بلیک میلنگ (دفعہ 21):** بلیک میل یا بدنام کرنے کے لیے رضامندی کے بغیر کسی کی تصویر یا ویڈیو آن لائن اپ لوڈ کرنا۔ اس کی سزا 5 سال تک قید اور 50 لاکھ روپے تک جرمانہ ہے۔
2۔ **شناخت کی چوری (دفعہ 18):** سوشل میڈیا پر کسی دوسرے شخص کی تصویر، نام یا شناخت کا غلط استعمال (فیک پروفائل) کرنا۔ سزا 3 سال تک قید اور 10 لاکھ روپے تک جرمانہ ہے۔
3۔ **سائبر اسٹاکنگ (دفعہ 24):** واضح انکار کے باوجود بار بار کالز، پیغامات یا ای میلز کے ذریعے کسی کو ہراساں کرنا۔

### ایف آئی اے میں سائبر کرائم کی شکایت درج کرانے کا طریقہ:
- **آن لائن:** ایف آئی اے کی آفیشل ویب سائٹ (https://complaint.fia.gov.pk) پر لاگ ان کریں اور سکرین شاٹس، لنکس اور ثبوت اپ لوڈ کریں۔
- **دفتر جانا:** اپنے شہر میں واقع ایف آئی اے سائبر کرائم رپورٹنگ سینٹر کا دورہ کریں اور دستاویزی ثبوت جمع کرائیں۔`,
    courtProcedure: 'Filing a formal complaint at the FIA Cyber Crime Reporting Center, followed by FIA investigation and submission of challan in dedicated PECA Courts.',
    relevantLaw: 'Sections 18, 20, 21, and 24 of the Prevention of Electronic Crimes Act (PECA), 2016.'
  },
  {
    id: 'art-fbr-taxation',
    title: 'How to Become an Active Taxpayer with FBR Pakistan',
    category: 'Tax Law',
    summary: 'Step-by-step instructions on securing your National Tax Number (NTN), filing income tax returns on the IRIS portal, and benefits of being on the Active Taxpayers List (ATL).',
    content: `Filing taxes in Pakistan is vital to avoid high withholding tax rates imposed on non-filers. The Federal Board of Revenue (FBR) manages the taxation database, and being on the Active Taxpayer List (ATL) yields immense financial benefits.

### Benefits of being an Active Taxpayer (Filer):
- Standard withholding tax rates on property purchase (3-5% vs 10-15% for non-filers).
- Halved tax rate on vehicle registration and bank cash transactions.
- Exemption from punitive taxation on imports and exports.

### Step-by-Step Procedure to File Returns:
1. **IRIS Registration:** Visit the FBR IRIS portal (https://iris.fbr.gov.pk) and register with your CNIC and mobile number registered in your name.
2. **Wealth Statement (116):** Declare all local and foreign assets, bank balances, gold, and properties held in your name.
3. **Income Statement (114):** Log your annual salary, business revenue, rentals, or foreign remittances. Submit and sign the declaration.
4. **Surcharge:** If filing late, pay a minimal ATL surcharge (PKR 1,000 for individuals) to immediately appear on the Active list.`,
    urduTitle: 'ایف بی آر (FBR) پاکستان میں ایکٹو ٹیکس پیئر بننے کا طریقہ',
    urduSummary: 'نیشنل ٹیکس نمبر (NTN) کے حصول، آئرس پورٹ پر انکم ٹیکس ریٹرن فائل کرنے اور ایکٹو ٹیکس پیئر لسٹ (ATL) کے فوائد پر تفصیلی رہنمائی۔',
    urduContent: `پاکستان میں ٹیکس فائل کرنا انتہائی ضروری ہے تاکہ نان فائلرز پر لگائے جانے والے بھاری ٹیکسوں سے بچا جا سکے۔ فیڈرل بورڈ آف ریونیو (FBR) ٹیکسیشن کا نظام چلاتا ہے اور ایکٹو ٹیکس پیئر لسٹ (ATL) میں شامل ہونے کے بے شمار معاشی فوائد ہیں۔

### ایکٹو ٹیکس پیئر (فائلر) کے فوائد:
- جائیداد کی خرید و فروخت پر ٹیکس کی انتہائی کم شرح (فائلر کے لیے 3-5% جبکہ نان فائلر کے لیے 10-15%)۔
- گاڑیوں کی رجسٹریشن اور بینک سے نقد لین دین پر ٹیکس آدھا ہو جاتا ہے۔
- منافع اور درآمدات پر اضافی چارجز سے استثنیٰ۔

### ریٹرن فائل کرنے کے مراحل:
1۔ **آئرس پورٹ رجسٹریشن:** ایف بی آر کے آئرس پورٹ (https://iris.fbr.gov.pk) پر اپنے شناختی کارڈ اور ذاتی موبائل نمبر کے ساتھ اکاؤنٹ بنائیں۔
2۔ **ویلتھ اسٹیٹمنٹ (دفعہ 116):** اپنے تمام اثاثے، بینک بیلنس، سونا اور ذاتی جائیدادیں ظاہر کریں۔
3۔ **انکم ٹیکس ریٹرن (دفعہ 114):** سالانہ تنخواہ، کاروباری آمدنی یا بیرونی ممالک سے بھیجی گئی ترسیلاتِ زر کا اندراج کر کے سائن کریں۔
4۔ **ایکٹو سرچارج:** اگر مقررہ تاریخ گزر چکی ہو تو ایک ہزار روپے کاATL سرچارج چالان ادا کر کے نام فوراً ایکٹو لسٹ میں شامل کرائیں۔`,
    courtProcedure: 'Online filing of wealth and income declarations on the FBR IRIS platform; appeal to Commissioner Appeals in case of audits disputes.',
    relevantLaw: 'Sections 114, 116, and Active Taxpayers List rules under the Income Tax Ordinance, 2001.'
  }
];

export const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'rent-agreement',
    title: 'Residential Rent Agreement',
    category: 'Property Law',
    description: 'Standard residential rent deed valid across Punjab, Sindh, KPK, and Islamabad Capital Territory. Includes tenancy terms, monthly rent, and security deposit clauses.',
    fields: [
      { key: 'landlordName', label: 'Landlord (Malik-e-Makaan) Name', placeholder: 'Muhammad Ali', defaultValue: 'Muhammad Ali' },
      { key: 'landlordCnic', label: 'Landlord CNIC Number', placeholder: '37405-1234567-1', defaultValue: '37405-1234567-1' },
      { key: 'tenantName', label: 'Tenant (Kirayadar) Name', placeholder: 'Ahmad Khan', defaultValue: 'Ahmad Khan' },
      { key: 'tenantCnic', label: 'Tenant CNIC Number', placeholder: '35202-7654321-3', defaultValue: '35202-7654321-3' },
      { key: 'propertyAddress', label: 'Property Address', placeholder: 'House No. 12, Street 3, Sector F-6, Islamabad', defaultValue: 'House No. 12, Street 3, Sector F-6, Islamabad' },
      { key: 'monthlyRent', label: 'Monthly Rent (PKR)', placeholder: '45,000', defaultValue: '45,000' },
      { key: 'securityDeposit', label: 'Security Deposit (PKR)', placeholder: '90,000', defaultValue: '90,000' },
      { key: 'agreementDate', label: 'Agreement Start Date', placeholder: '2026-08-01', defaultValue: '2026-08-01' }
    ],
    templateText: `RENT AGREEMENT / KIRAYANAMA

This Tenancy Agreement is entered into on [agreementDate] at Islamabad, Pakistan.

BY AND BETWEEN:
1. [landlordName], holder of CNIC No: [landlordCnic], residing at Islamabad (hereinafter referred to as the "LANDLORD", which expression shall include his heirs and legal representatives) of the FIRST PART.

AND

2. [tenantName], holder of CNIC No: [tenantCnic], permanent resident of Lahore (hereinafter referred to as the "TENANT", which expression shall include his heirs and legal representatives) of the SECOND PART.

WHEREAS the Landlord is the sole and absolute owner of the residential property situated at: [propertyAddress] (hereinafter referred to as the "Premises").

AND WHEREAS the Tenant has requested the Landlord to let out the Premises on rent, and the Landlord has agreed to let out the same on the following terms and conditions:

TERMS AND CONDITIONS:
1. TENANCY PERIOD: The lease shall be for a period of 11 (Eleven) months commencing from [agreementDate] and can be renewed with mutual consent.
2. RENT: The monthly rent of the Premises is agreed at PKR [monthlyRent]/- (Rupees in words), payable in advance by the 5th day of each calendar month.
3. SECURITY DEPOSIT: The Tenant has paid a refundable interest-free security deposit of PKR [securityDeposit]/- to the Landlord, which shall be returned upon peaceful evacuation of the Premises.
4. UTILITIES: The Tenant shall pay all utility bills (Electricity, Gas, Water, Internet, and Waste Management) punctually as per government-issued meters.
5. MAINTENANCE: The Tenant shall keep the Premises in clean, sound, and tenantable condition. Any minor repairs shall be borne by the Tenant, while major structural damages shall be repaired by the Landlord.
6. RESTRICTIONS: The Tenant shall use the Premises strictly for residential purposes only and shall not sub-let the Premises to any third party.

IN WITNESS WHEREOF, both parties have set their hands below on the day and year first mentioned above.


____________________                     ____________________
LANDLORD                                 TENANT
Name: [landlordName]                      Name: [tenantName]
CNIC: [landlordCnic]                      CNIC: [tenantCnic]


Witness 1: _________________             Witness 2: _________________
Name:                                    Name:
CNIC:                                    CNIC:`
  },
  {
    id: 'affidavit-general',
    title: 'General Legal Affidavit (Bayan-e-Hulfee)',
    category: 'Civil Law',
    description: 'A multi-purpose affidavit template commonly utilized for declarations before government institutions, NADRA, passport offices, or educational boards.',
    fields: [
      { key: 'deponentName', label: 'Deponent (Bayan-Kunda) Name', placeholder: 'Muhammad Tariq', defaultValue: 'Muhammad Tariq' },
      { key: 'deponentFather', label: 'Deponent Father/Spouse Name', placeholder: 'Sajid Mahmood', defaultValue: 'Sajid Mahmood' },
      { key: 'deponentCnic', label: 'CNIC Number', placeholder: '37405-9999999-9', defaultValue: '37405-9999999-9' },
      { key: 'deponentAddress', label: 'Residential Address', placeholder: 'Chinar Road, Abbottabad', defaultValue: 'Chinar Road, Abbottabad' },
      { key: 'declarationPurpose', label: 'Purpose of Declaration', placeholder: 'Correction of spelling in Nadra records', defaultValue: 'Correction of spelling in Nadra records' },
      { key: 'factualStatement', label: 'Affidavit Declaration Statement', placeholder: 'My name is correctly spelled as TARIQ but has been wrongly spelled as TARIK on minor educational documents.', defaultValue: 'My name is correctly spelled as TARIQ but has been wrongly spelled as TARIK on minor educational documents.' }
    ],
    templateText: `AFFIDAVIT / BAYAN-E-HULFEE
(To be executed on Stamp Paper of PKR 100/- or above)

I, [deponentName] S/O [deponentFather], bearing CNIC No: [deponentCnic], resident of [deponentAddress], Pakistan, do hereby solemnly affirm and declare on oath as under:

1. That I am the deponent of this affidavit and fully conversant with the facts of the matter.
2. That the purpose of this affidavit is [declarationPurpose].
3. That I declare on oath that: [factualStatement].
4. That I further declare that all information supplied is completely correct, true to the best of my knowledge and belief, and nothing has been concealed or misrepresented.
5. That if any statement is found incorrect, I shall be held legally responsible under the Pakistan Penal Code (PPC) and liable for prosecution.

Signed and verified at Abbottabad, Pakistan on this [date].


____________________________
DEPONENT
Name: [deponentName]
CNIC: [deponentCnic]

VERIFICATION:
Verified on oath at Abbottabad, Pakistan on this day that the contents of this affidavit are true and correct to the best of my knowledge and belief, and no part is false.`
  }
];

export const SITEMAP_NODE = {
  name: 'Pakistan Legal Services Platform',
  children: [
    {
      name: 'Client Facing Portal',
      children: [
        { name: 'Home (Hero, Practice Overview, Reviews, FAQs)' },
        { name: 'Practice Areas Detail (12 major specialties)' },
        { name: 'Lawyer Listings & Online Profiles' },
        { name: 'Legal Resource Hub (Guides, Act Summaries, Templates)' },
        { name: 'Interactive Consultation Desk (Appt Booking, Doc Sandbox)' },
        { name: 'AI Legal Assistant Sandbox (Chatbot, Document Categorizer)' }
      ]
    },
    {
      name: 'Server Side Core API (Express)',
      children: [
        { name: 'POST /api/gemini/chat (Grounding, Legal assistant)' },
        { name: 'POST /api/gemini/categorize (Text parsing, AI recommendations)' },
        { name: 'GET/POST /api/appointments (Consultation database)' },
        { name: 'POST /api/leads (Lead gen, analytics logging)' },
        { name: 'POST /api/newsletter (Mailing list capture)' }
      ]
    }
  ]
};

export const DATABASE_SCHEMA_MODULES = [
  {
    tableName: 'users',
    description: 'Clients, Overseas Pakistanis, and general platform visitors',
    columns: [
      { name: 'id', type: 'UUID (PK)', desc: 'Unique client identifier' },
      { name: 'email', type: 'VARCHAR(255) UNIQUE', desc: 'Client primary contact email' },
      { name: 'phone', type: 'VARCHAR(30)', desc: 'Mobile number with country code' },
      { name: 'name', type: 'VARCHAR(150)', desc: 'Full legal name' },
      { name: 'created_at', type: 'TIMESTAMP', desc: 'Account registration time' }
    ]
  },
  {
    tableName: 'lawyers',
    description: 'Certified Advocates of High Courts / Supreme Court',
    columns: [
      { name: 'id', type: 'VARCHAR(50) (PK)', desc: 'Lawyer system slug/id' },
      { name: 'name', type: 'VARCHAR(150)', desc: 'Advocate name and titles' },
      { name: 'court_standing', type: 'VARCHAR(100)', desc: 'E.g. Advocate High Court, Supreme Court' },
      { name: 'practice_areas', type: 'TEXT[]', desc: 'Array of specialized practice areas' },
      { name: 'languages', type: 'TEXT[]', desc: 'E.g. English, Urdu, Punjabi' },
      { name: 'consultation_fee', type: 'INT', desc: 'Fee in Pakistani Rupees (PKR)' },
      { name: 'location', type: 'TEXT', desc: 'Physical office address in Pakistan' }
    ]
  },
  {
    tableName: 'appointments',
    description: 'Durable consultation slots booked on the platform',
    columns: [
      { name: 'id', type: 'UUID (PK)', desc: 'Unique appointment identifier' },
      { name: 'client_name', type: 'VARCHAR(150)', desc: 'Client full name' },
      { name: 'client_email', type: 'VARCHAR(150)', desc: 'Client email' },
      { name: 'client_phone', type: 'VARCHAR(30)', desc: 'Client mobile number' },
      { name: 'lawyer_id', type: 'VARCHAR(50) (FK)', desc: 'Reference to lawyer' },
      { name: 'date_time', type: 'TIMESTAMP', desc: 'Scheduled date and time' },
      { name: 'practice_area', type: 'VARCHAR(100)', desc: 'Topic of consultation' },
      { name: 'status', type: 'VARCHAR(20)', desc: 'Pending / Confirmed / Cancelled / Completed' },
      { name: 'uploaded_docs', type: 'JSONB', desc: 'Array of attachments with metadata' }
    ]
  },
  {
    tableName: 'leads',
    description: 'Captured free legal evaluations and advice inquiries',
    columns: [
      { name: 'id', type: 'UUID (PK)', desc: 'Inquiry identifier' },
      { name: 'name', type: 'VARCHAR(150)', desc: 'Inquirer name' },
      { name: 'email', type: 'VARCHAR(150)', desc: 'Inquirer email' },
      { name: 'phone', type: 'VARCHAR(30)', desc: 'Inquirer mobile phone' },
      { name: 'subject', type: 'TEXT', desc: 'Primary subject or legal issue' },
      { name: 'message', type: 'TEXT', desc: 'Detailed message body' },
      { name: 'date', type: 'TIMESTAMP', desc: 'Time of submission' },
      { name: 'status', type: 'VARCHAR(20)', desc: 'New / Contacted / Resolved' }
    ]
  }
];

export const TECHNICAL_PLANS = {
  securityPlan: {
    title: 'Enterprise Security Architecture (PakLegal Platform)',
    points: [
      { title: 'Strict HTTPS & TLS 1.3 Encryption', desc: 'All incoming connections are encrypted. Any HTTP attempts are forced to secure endpoints. Data is encrypted in transit and at rest.' },
      { title: 'Server-Side Secret Isolation', desc: 'All API keys (including GEMINI_API_KEY) are completely hidden on the server. The client browser has zero direct access to third-party SDK endpoints, preventing token theft.' },
      { title: 'Role-Based Access Control (RBAC)', desc: 'Strict separation of roles between Clients (view only, booking, chat), Lawyers (confirm bookings, view uploaded case documents), and Administrators (manage platform, view consolidated leads).' },
      { title: 'Comprehensive Input Sanitization', desc: 'Strict regex validation, SQL escape schemas using parameterized statements, and XSS filtering (via Helmet and custom content security headers).' },
      { title: 'Rate Limiting and DDoS Mitigation', desc: 'Express API endpoints rate-limited to 100 requests per 15 minutes per IP. Cloudflare WAF integration intercepts malicious bots and brute-force attempts.' }
    ]
  },
  deploymentPlan: {
    title: 'Cloud Deployment, Infrastructure & CI/CD Pipeline',
    points: [
      { title: 'Containerization with Docker', desc: 'Standard Dockerfile encapsulating Node.js environment, securing isolated dependencies, and building the production-ready application bundle.' },
      { title: 'Serverless Autoscaling (Google Cloud Run)', desc: 'The Docker image is deployed to Google Cloud Run, scaling instantly from zero instances during idle hours to thousands of concurrent nodes under load.' },
      { title: 'GitHub Actions CI/CD Pipeline', desc: 'Automated workflow on every main branch push: lint checking, static analysis compilation, building the Docker image, pushing to Google Artifact Registry, and deploying to Cloud Run.' },
      { title: 'Caching & Edge CDN (Cloudflare)', desc: 'Global content delivery network (CDN) caches static media, styles, and scripts. Edge servers decrease latency for overseas Pakistani users accessing the site.' }
    ]
  }
};
