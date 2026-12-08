import campusWalkImg from '../assets/images/missie_campus_walk_4k_1796759155312.jpg';
import chegutuExteriorImg from '../assets/images/missie_chegutu_exterior_4k_1796759156001.jpg';
import scienceLabImg from '../assets/images/missie_science_lab_4k_1796759152010.jpg';
import chapelAssemblyImg from '../assets/images/missie_chapel_assembly_4k_1796759152875.jpg';
import libraryStudyImg from '../assets/images/missie_library_study_4k_1796759151863.jpg';
import principalPortraitImg from '../assets/images/missie_principal_portrait_4k_1796759155586.jpg';

export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'school-life'
  | 'news'
  | 'contact'
  | 'faqs';

export const SCHOOL_IMAGES = {
  officialLogo: './assets/aistudio/missie-full-logo-redesigned_20ef6421.png',
  studentsReception: './assets/aistudio/missie-students-reception_bb47735a.png',
  campusWalk: campusWalkImg,
  chegutuExterior: chegutuExteriorImg,
  scienceLab: scienceLabImg,
  chapelAssembly: chapelAssemblyImg,
  libraryStudy: libraryStudyImg,
  principalPortrait: principalPortraitImg,
} as const;

export const OFFICIAL_VIDEO_URL =
  './assets/aistudio/Missie_Group_of_Christian_Colleges_Best_of_the_Rest_._Chegutu_Branch_is_open_Enrollment_is_in_progress__Zimbabwe__christianeducation_...__EducationMatters__F_e822a635.mp4';

export const SCHOOL_INFO = {
  name: 'Missie Group of Christian Colleges',
  shortName: 'Missie Colleges',
  branch: 'Chegutu Branch',
  address: 'Number 1 Warwick Road, Chegutu, Zimbabwe',
  formsOffered: 'ZIMSEC Forms 1–6',
  phones: ['+263 780 706 904', '+263 777 276 910', '+263 779 170 174'],
  email: 'admissions@missiecolleges.ac.zw',
  officeHours: 'Monday – Friday, 07:30 – 16:30 CAT',
  saturdayHours: 'Saturday, 08:00 – 12:00 CAT (Admissions Desk)',
  motto: 'Best of the Rest · Faith, Discipline & Academic Excellence',
  directorName: 'Mr. Mapondera',
  directorTitle: 'Director, Missie Group of Christian Colleges',
  mediaChannel: 'Missie TV (Facebook · YouTube · TikTok)',
};

export const CAMPUS_NETWORK = [
  {
    region: 'Highfield, Harare',
    count: '3 Campuses',
    detail: 'Including Machipisa Campus No. 1 and Machipisa Campus No. 2.',
  },
  {
    region: 'Southlea Park, Harare',
    count: '1 Campus',
    detail: 'Serving families across southern Harare with ZIMSEC Forms 1–6.',
  },
  {
    region: 'Chegutu, Mashonaland West',
    count: '1 Campus (5th Branch)',
    detail: 'Number 1 Warwick Road, Chegutu — our newest regional branch, now enrolling.',
  },
];

export interface AcademicStage {
  id: 'junior' | 'olevel' | 'alevel';
  label: string;
  forms: string;
  subtitle: string;
  summary: string;
  focus: string;
  streams: {
    name: string;
    subjects: string[];
  }[];
  outcomes: string[];
}

export const ACADEMIC_STAGES: AcademicStage[] = [
  {
    id: 'junior',
    label: 'Junior Secondary',
    forms: 'Forms 1–2',
    subtitle: 'ZIMSEC Foundational Literacy, Numeracy & Christian Formation',
    summary:
      'Forms 1 and 2 build disciplined study habits, strong English and Mathematics foundations, and early exposure to laboratory sciences, computing, and practical arts.',
    focus: 'Structured transition from primary schooling into full ZIMSEC secondary scholarship.',
    streams: [
      {
        name: 'Core Foundation Subjects',
        subjects: [
          'English Language',
          'Mathematics',
          'Shona',
          'Combined Science',
          'Religious & Moral Education',
        ],
      },
      {
        name: 'Humanities & Practical Studies',
        subjects: [
          'Geography',
          'History',
          'Computer Science',
          'Agriculture',
          'Principles of Accounting',
        ],
      },
    ],
    outcomes: [
      'Diagnostic literacy and numeracy tracking each term',
      'Weekly supervised laboratory and computer practicals',
      'Morning chapel devotion and Scripture Union mentorship',
    ],
  },
  {
    id: 'olevel',
    label: 'Ordinary Level',
    forms: 'Forms 3–4',
    subtitle: 'ZIMSEC Ordinary Level Examination Preparation',
    summary:
      'Students select specialised pathways across Pure Sciences, Commercials, and Humanities while maintaining core proficiency in English Language, Mathematics, and Christian Ethics.',
    focus: 'Rigorous ZIMSEC syllabus mastery, past-paper clinics, and practical coursework.',
    streams: [
      {
        name: 'Sciences Pathway',
        subjects: [
          'Mathematics',
          'Physics',
          'Chemistry',
          'Biology',
          'Computer Science',
        ],
      },
      {
        name: 'Commercials & Humanities',
        subjects: [
          'Principles of Accounting',
          'Commerce & Business Studies',
          'History',
          'Geography',
          'Divinity & Literature in English',
        ],
      },
    ],
    outcomes: [
      'Bi-weekly subject tutorials and structured revision schedules',
      'Dedicated science lab practical assessments for Physics, Chemistry, and Biology',
      'Individual academic progress reviews with parents each term',
    ],
  },
  {
    id: 'alevel',
    label: 'Advanced Level',
    forms: 'Forms 5–6',
    subtitle: 'ZIMSEC Sixth Form University Entrance & Leadership',
    summary:
      'Our Sixth Form prepares young men and women for university admission through small seminar classes, independent library research, and senior student leadership.',
    focus: 'Specialised three-subject combinations with career and university guidance.',
    streams: [
      {
        name: 'Pure Sciences & Mathematics',
        subjects: [
          'Pure Mathematics',
          'Physics',
          'Chemistry',
          'Biology',
          'Computer Science',
        ],
      },
      {
        name: 'Commercials & Arts',
        subjects: [
          'Accounting',
          'Business Studies',
          'Economics',
          'Divinity',
          'History & Literature in English',
        ],
      },
    ],
    outcomes: [
      'Small-group seminar instruction and university readiness workshops',
      'Senior prefectship and peer mentoring responsibilities',
      'Extended quiet study hours in the Sixth Form library',
    ],
  },
];

export interface WhyChoosePillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    number: '01',
    title: 'Christian Values & Daily Discipline',
    summary:
      'We give every learner the discipline and Christian values they need to succeed in life and leadership.',
    detail:
      'Daily devotions, neat uniform standards, and accountable mentorship shape respectful young men and women.',
  },
  {
    number: '02',
    title: 'Complete ZIMSEC Forms 1–6 Education',
    summary:
      'A unified secondary pathway from Form 1 through Form 6 ensures complete ZIMSEC preparation under consistent faculty oversight.',
    detail:
      'Learners progress smoothly from Junior Secondary foundations to O-Level and A-Level university pathways.',
  },
  {
    number: '03',
    title: 'CCTV-Monitored Campus & Pastoral Care',
    summary:
      'Classrooms and campus grounds are actively monitored with CCTV security alongside attentive staff supervision.',
    detail:
      'Parents have peace of mind knowing their children learn in a safe, orderly, and distraction-free environment.',
  },
  {
    number: '04',
    title: 'Proven 5-Campus Network in Chegutu',
    summary:
      'Backed by three Highfield campuses and Southlea Park, our fifth branch at Number 1 Warwick Road brings the Missie blueprint to Chegutu.',
    detail:
      'Families benefit from established academic leadership while enjoying convenient local access in Chegutu.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Academics' | 'Chapel & Faith' | 'Campus';
  caption: string;
  image: string;
  aspectClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'missie-reception-students',
    title: 'Welcome to Missie Chegutu Branch',
    category: 'Campus',
    caption:
      'Missie students in full navy blazers with red piping, crested hats, and striped ties at the Chegutu Branch reception.',
    image: SCHOOL_IMAGES.studentsReception,
  },
  {
    id: 'missie-campus-walk',
    title: 'Morning Courtyard & Uniform Pride',
    category: 'Campus',
    caption:
      'Learners walking between classes in official Missie navy-and-red blazers, tartan skirts, trousers, and crested sun hats.',
    image: SCHOOL_IMAGES.campusWalk,
  },
  {
    id: 'missie-chegutu-exterior',
    title: 'Chegutu Branch Reception Courtyard',
    category: 'Campus',
    caption:
      'Students gathering outside the royal-blue and red Chegutu reception block in full college uniform.',
    image: SCHOOL_IMAGES.chegutuExterior,
  },
  {
    id: 'science-practicals',
    title: 'Senior Biology & Chemistry Practicals',
    category: 'Academics',
    caption:
      'O-Level and A-Level science students conducting guided microscopy and titration sessions in the science laboratory.',
    image: SCHOOL_IMAGES.scienceLab,
  },
  {
    id: 'morning-chapel',
    title: 'Weekly Chapel Devotion',
    category: 'Chapel & Faith',
    caption:
      'Students gathering in the assembly chapel for scripture reading, prayer, and Christian leadership teaching.',
    image: SCHOOL_IMAGES.chapelAssembly,
  },
  {
    id: 'sixth-form-library',
    title: 'Sixth Form Research & Reading Room',
    category: 'Academics',
    caption:
      'Forms 5 and 6 scholars collaborating on past-paper tutorials and textbook research inside the school library.',
    image: SCHOOL_IMAGES.libraryStudy,
  },
];

export interface SchoolNotice {
  id: string;
  title: string;
  category: 'Admissions' | 'Academics' | 'Events';
  date: string;
  readTime: string;
  summary: string;
  body: string[];
  featured?: boolean;
}

export const INITIAL_NOTICES: SchoolNotice[] = [
  {
    id: 'notice-admissions-2027',
    title: 'Chegutu Branch Open: 2027 Form 1 & Forms 1–6 Enrolment in Progress',
    category: 'Admissions',
    date: '04 December 2026',
    readTime: '3 min read',
    featured: true,
    summary:
      'Our fifth branch at Number 1 Warwick Road, Chegutu is open and enrolling learners across ZIMSEC Forms 1–6, with 2027 Form 1 registration now underway.',
    body: [
      'Missie Group of Christian Colleges has officially expanded to Chegutu as our fifth campus—joining our three campuses in Highfield and one in Southlea Park.',
      'Located at Number 1 Warwick Road, Chegutu, the branch offers complete ZIMSEC secondary education from Form 1 up to Form 6, uniting academic excellence, character development, and Christian discipline.',
      '2027 Form 1 registration and Forms 1–6 placement enquiries are currently open. Parents may submit an online enquiry or contact our admissions team directly on +263 780 706 904, +263 777 276 910, or +263 779 170 174.',
      'Visit Number 1 Warwick Road during office hours to tour our CCTV-monitored classrooms and verify fee schedules and uniform requirements.',
    ],
  },
  {
    id: 'notice-academic-orientation',
    title: 'ZIMSEC O-Level & A-Level Subject Consultation Schedule',
    category: 'Academics',
    date: '28 November 2026',
    readTime: '2 min read',
    summary:
      'Dates and check-in windows for parents collecting term syllabi, lab safety handbooks, and ZIMSEC examination registration checklists.',
    body: [
      'All parents and guardians of returning and newly admitted students are invited to attend the upcoming Term Orientation briefings at Number 1 Warwick Road.',
      'During the session, Heads of Department for Sciences, Commercials, and Humanities will outline continuous assessment calendars, supervised afternoon study expectations, and ZIMSEC examination timelines.',
      'Please bring your student registration slip to collect updated textbook and stationery schedules.',
    ],
  },
  {
    id: 'notice-scripture-union',
    title: 'Annual Christian Leadership & Scripture Union Week',
    category: 'Events',
    date: '19 November 2026',
    readTime: '2 min read',
    summary:
      'Students across Forms 1–6 participated in five days of chapel teaching, community service outreach, and choir ministry.',
    body: [
      'Missie Colleges recently concluded its annual Scripture Union and Christian Leadership Week under the theme of service, diligence, and integrity.',
      'Morning assemblies featured guest pastors, student-led choral music, and practical discussions on balancing academic ambition with servant leadership.',
      'Follow highlights of school assemblies and student achievements on Missie TV across Facebook, YouTube, and TikTok.',
    ],
  },
  {
    id: 'notice-science-fair',
    title: 'Inter-Campus Science & Innovation Exhibition Highlights',
    category: 'Academics',
    date: '06 November 2026',
    readTime: '2 min read',
    summary:
      'Junior and Senior Science students presented water filtration, solar circuit, and agricultural soil-testing demonstrations.',
    body: [
      'The Science Department hosted our annual Inter-Form Exhibition in the main laboratory wing, highlighting applied physics, chemistry, and agricultural science.',
      'Student teams researched practical community challenges—from low-cost water purification to energy-efficient lighting—and defended their methodology before faculty judges.',
    ],
  },
];

export interface AdmissionsEnquiry {
  id: string;
  referenceCode: string;
  parentName: string;
  phone: string;
  email: string;
  studentName: string;
  intendedForm: string;
  enrolmentType: 'Day Scholar' | 'Boarding Enquiry';
  previousSchool: string;
  message: string;
  submittedAt: string;
}

export type FaqCategory =
  | 'Admissions & Fees'
  | 'Academics & ZIMSEC'
  | 'Uniform & Campus'
  | 'Faith & Safety';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const SCHOOL_FAQS: FaqItem[] = [
  {
    id: 'faq-forms-curriculum',
    category: 'Academics & ZIMSEC',
    question: 'Which forms and examination board does the Chegutu Branch offer?',
    answer:
      'Missie Group of Christian Colleges — Chegutu Branch offers complete secondary education across ZIMSEC Forms 1–6: Junior Secondary (Forms 1–2), Ordinary Level (Forms 3–4), and Advanced Level / Sixth Form (Forms 5–6) in Sciences, Commercials, and Humanities.',
  },
  {
    id: 'faq-2027-enrolment',
    category: 'Admissions & Fees',
    question: 'Are 2027 Form 1 registrations and Forms 1–6 placements currently open?',
    answer:
      'Yes. Enrolment across Forms 1–6 is in progress, and 2027 Form 1 registration is open. Parents can submit an online enquiry on the Admissions page or contact our admissions team directly on +263 780 706 904, +263 777 276 910, or +263 779 170 174.',
  },
  {
    id: 'faq-required-documents',
    category: 'Admissions & Fees',
    question: 'What documents are needed when applying for admission?',
    answer:
      'Applicants should bring a certified copy of the student Birth Certificate, their most recent school progress report or ZIMSEC/Cambridge results slip (Grade 7 for Form 1; O-Level results for Form 5), two recent passport-size photographs, a copy of the Parent or Guardian National ID, and an official transfer letter for Forms 2–4 or Form 6 transfers.',
  },
  {
    id: 'faq-fees-verification',
    category: 'Admissions & Fees',
    question: 'How do parents verify tuition fee schedules and payment terms?',
    answer:
      'Current term fee schedules, registration fees, and payment plans are issued directly by our Bursar and Admissions Office. Please call +263 780 706 904, +263 777 276 910, or +263 779 170 174, or visit Reception at Number 1 Warwick Road, Chegutu.',
  },
  {
    id: 'faq-location-network',
    category: 'Uniform & Campus',
    question: 'Where is the Chegutu campus located, and is it part of the Missie Group?',
    answer:
      'Our Chegutu Branch is located at Number 1 Warwick Road, Chegutu, Mashonaland West. It is the fifth campus of Missie Group of Christian Colleges—joining our three campuses in Highfield (including Machipisa Campus No. 1 and No. 2) and one in Southlea Park, Harare.',
  },
  {
    id: 'faq-official-uniform',
    category: 'Uniform & Campus',
    question: 'What does the official Missie College uniform consist of?',
    answer:
      'Students wear the dark navy tailored blazer with bright red piping on the lapels and pocket, horizontal red sleeve band, and embroidered Missie shield crest; dark navy V-neck sweater with red-and-white neckline trim; white collared shirt; navy-red-white striped tie; red-and-navy tartan pleated skirt (girls) or dark navy trousers (boys); and the matching navy wide-brim sun hat with red brim edging outdoors.',
  },
  {
    id: 'faq-cctv-safety',
    category: 'Faith & Safety',
    question: 'What security and supervision measures are in place on campus?',
    answer:
      'Classrooms and campus grounds at Number 1 Warwick Road are actively monitored with CCTV security alongside dedicated supervision by form masters and teaching staff, ensuring a safe, orderly, and focused learning environment.',
  },
  {
    id: 'faq-christian-ethos',
    category: 'Faith & Safety',
    question: 'How are Christian values integrated into daily school life?',
    answer:
      'Guided by our motto "Best of the Rest," every school week includes morning chapel devotions, scripture teaching, Scripture Union fellowships, praise choir, and firm pastoral mentorship centred on integrity, reverence, and respect.',
  },
  {
    id: 'faq-science-library',
    category: 'Academics & ZIMSEC',
    question: 'Are practical science laboratories and Sixth Form study spaces available?',
    answer:
      'Yes. O-Level and A-Level learners engage in regular supervised Physics, Chemistry, and Biology practical sessions, Computer Science instruction, and quiet library and past-paper tutorial sessions.',
  },
  {
    id: 'faq-office-hours',
    category: 'Uniform & Campus',
    question: 'When can parents visit the campus for tours or placement interviews?',
    answer:
      'The Chegutu Administration Block is open Monday to Friday from 07:30 to 16:30 CAT, and on Saturdays from 08:00 to 12:00 CAT for admissions enquiries and campus visits.',
  },
];
