/* =========================================================
   i18n + theme — language switcher and dark/light mode.
   Persists preferences in localStorage.
   ========================================================= */

const LANGS = [
  { code: 'en', label: 'English', dir: 'ltr', flag: 'EN' },
  { code: 'fr', label: 'Français', dir: 'ltr', flag: 'FR' },
  { code: 'ar', label: 'العربية', dir: 'rtl', flag: 'AR' }
];

const TRANSLATIONS = {
  en: {
    'brand.name': 'Enfidha Lycée',
    'nav.home': 'Home',
    'nav.2nd-year': '2nd Year', 'nav.3rd-year': '3rd Year', 'nav.4th-year': '4th Year',
    'nav.2nd-year.short': '2nd', 'nav.3rd-year.short': '3rd', 'nav.4th-year.short': '4th',

    'home.eyebrow': 'High School Enfidha Lycée',
    'home.title.before': 'A clean, focused space for your',
    'home.title.gradient': 'courses & exercises',
    'home.title.after': '.',
    'home.subtitle': 'Pick your year to find lessons and practice sheets for Mathematics, Computer Science and Physics — every file is one click away.',
    'home.card.meta': '3 subjects · 6 trimesters',
    'home.tip': 'Tip — every lesson and exercise sheet downloads instantly as a PDF.',

    'year.eyebrow': '{level} · Year Overview',
    'year.title.suffix': ' — choose a subject',
    'year.subtitle': 'Each subject is organized into Courses and Exercises, split across three trimesters.',

    'subject.section.courses': 'Courses',
    'subject.section.courses.desc': 'Lesson notes and reference material.',
    'subject.section.exercises': 'Exercises',
    'subject.section.exercises.desc': 'Practice sheets and problem sets.',
    'subject.trimester.count': 'T{n} · {count} files',
    'subject.badge.pdf': 'PDF',

    'trimester.1': 'Trimester 1', 'trimester.2': 'Trimester 2', 'trimester.3': 'Trimester 3',
    'level.Sophomore': 'Sophomore', 'level.Junior': 'Junior', 'level.Senior': 'Senior',

    'year.2nd-year': '2nd Year', 'year.3rd-year': '3rd Year', 'year.4th-year': '4th Year',

    'subj.mathematics': 'Mathematics',
    'subj.computer-science': 'Computer Science',
    'subj.physics': 'Physics',
    'subj.mathematics.blurb': 'Algebra, analysis and geometry — {level} program.',
    'subj.computer-science.blurb': 'Algorithms, programming and computer systems — {level} program.',
    'subj.physics.blurb': 'Mechanics, electricity and waves — {level} program.',

    'back.home': 'Home',
    'signature': 'By Mohmed Kacem Letaief · Enfidha Lycée',

    'settings.title': 'Settings',
    'settings.language': 'Language',
    'settings.theme': 'Theme',
    'settings.theme.dark': 'Dark',
    'settings.theme.light': 'Light',
    'settings.open': 'Open settings',

    'notfound.title': 'Page not found',
    'notfound.subtitle': 'The page you are looking for does not exist.',
    'notfound.back': '← Back to Home',

    'lesson.numbers-and-calculation': 'Numbers and Calculation',
    'lesson.polynomials-and-factoring': 'Polynomials and Factoring',
    'lesson.linear-equations-and-inequalities': 'Linear Equations and Inequalities',
    'lesson.functions-and-graphs': 'Functions and Graphs',
    'lesson.trigonometry-foundations': 'Trigonometry Foundations',
    'lesson.vectors-in-the-plane': 'Vectors in the Plane',
    'lesson.sequences-and-series': 'Sequences and Series',
    'lesson.introduction-to-derivatives': 'Introduction to Derivatives',
    'lesson.probability-and-statistics': 'Probability and Statistics',
    'lesson.worksheet-1-calculation-drills': 'Worksheet 1 — Calculation Drills',
    'lesson.worksheet-2-polynomial-practice': 'Worksheet 2 — Polynomial Practice',
    'lesson.worksheet-3-equations-lab': 'Worksheet 3 — Equations Lab',
    'lesson.worksheet-4-function-studies': 'Worksheet 4 — Function Studies',
    'lesson.worksheet-5-trig-identities': 'Worksheet 5 — Trig Identities',
    'lesson.worksheet-6-vector-problems': 'Worksheet 6 — Vector Problems',
    'lesson.worksheet-7-sequences-set': 'Worksheet 7 — Sequences Set',
    'lesson.worksheet-8-derivatives-set': 'Worksheet 8 — Derivatives Set',
    'lesson.worksheet-9-probability-mix': 'Worksheet 9 — Probability Mix',
    'lesson.introduction-to-algorithms': 'Introduction to Algorithms',
    'lesson.variables-and-data-types': 'Variables and Data Types',
    'lesson.conditionals-and-loops': 'Conditionals and Loops',
    'lesson.functions-and-modularity': 'Functions and Modularity',
    'lesson.arrays-and-lists': 'Arrays and Lists',
    'lesson.strings-and-text-processing': 'Strings and Text Processing',
    'lesson.sorting-and-searching': 'Sorting and Searching',
    'lesson.introduction-to-oop': 'Introduction to OOP',
    'lesson.files-and-persistence': 'Files and Persistence',
    'lesson.lab-1-first-algorithms': 'Lab 1 — First Algorithms',
    'lesson.lab-2-variables-practice': 'Lab 2 — Variables Practice',
    'lesson.lab-3-control-flow-drills': 'Lab 3 — Control Flow Drills',
    'lesson.lab-4-function-workshop': 'Lab 4 — Function Workshop',
    'lesson.lab-5-array-challenges': 'Lab 5 — Array Challenges',
    'lesson.lab-6-string-puzzles': 'Lab 6 — String Puzzles',
    'lesson.lab-7-sort-search-tasks': 'Lab 7 — Sort & Search Tasks',
    'lesson.lab-8-object-modeling': 'Lab 8 — Object Modeling',
    'lesson.lab-9-file-i-o-exercises': 'Lab 9 — File I/O Exercises',
    'lesson.units-and-measurement': 'Units and Measurement',
    'lesson.kinematics-in-one-dimension': 'Kinematics in One Dimension',
    'lesson.newtons-laws-of-motion': "Newton's Laws of Motion",
    'lesson.energy-and-work': 'Energy and Work',
    'lesson.momentum-and-collisions': 'Momentum and Collisions',
    'lesson.circular-motion': 'Circular Motion',
    'lesson.waves-and-sound': 'Waves and Sound',
    'lesson.introduction-to-electricity': 'Introduction to Electricity',
    'lesson.optics-and-light': 'Optics and Light',
    'lesson.problem-set-1-measurement': 'Problem Set 1 — Measurement',
    'lesson.problem-set-2-motion-graphs': 'Problem Set 2 — Motion Graphs',
    'lesson.problem-set-3-forces': 'Problem Set 3 — Forces',
    'lesson.problem-set-4-energy': 'Problem Set 4 — Energy',
    'lesson.problem-set-5-momentum': 'Problem Set 5 — Momentum',
    'lesson.problem-set-6-circular-motion': 'Problem Set 6 — Circular Motion',
    'lesson.problem-set-7-waves': 'Problem Set 7 — Waves',
    'lesson.problem-set-8-circuits': 'Problem Set 8 — Circuits',
    'lesson.problem-set-9-optics': 'Problem Set 9 — Optics'
  },

  fr: {
    'brand.name': 'Enfidha Lycée',
    'nav.home': 'Accueil',
    'nav.2nd-year': '2ᵉ Année', 'nav.3rd-year': '3ᵉ Année', 'nav.4th-year': '4ᵉ Année',
    'nav.2nd-year.short': '2ᵉ', 'nav.3rd-year.short': '3ᵉ', 'nav.4th-year.short': '4ᵉ',

    'home.eyebrow': "Espace d'études lycée",
    'home.title.before': 'Un espace clair et concentré pour vos',
    'home.title.gradient': 'cours et exercices',
    'home.title.after': '.',
    'home.subtitle': 'Choisissez votre année pour retrouver les leçons et fiches de Mathématiques, Informatique et Physique — chaque fichier en un clic.',
    'home.card.meta': '3 matières · 6 trimestres',
    'home.tip': "Astuce — chaque leçon et fiche d'exercices se télécharge instantanément en PDF.",

    'year.eyebrow': "{level} · Vue d'ensemble",
    'year.title.suffix': ' — choisissez une matière',
    'year.subtitle': 'Chaque matière est organisée en Cours et Exercices, répartis sur trois trimestres.',

    'subject.section.courses': 'Cours',
    'subject.section.courses.desc': 'Notes de leçon et matériel de référence.',
    'subject.section.exercises': 'Exercices',
    'subject.section.exercises.desc': 'Fiches de pratique et séries de problèmes.',
    'subject.trimester.count': 'T{n} · {count} fichiers',
    'subject.badge.pdf': 'PDF',

    'trimester.1': 'Trimestre 1', 'trimester.2': 'Trimestre 2', 'trimester.3': 'Trimestre 3',
    'level.Sophomore': 'Seconde', 'level.Junior': 'Première', 'level.Senior': 'Terminale',

    'year.2nd-year': '2ᵉ Année', 'year.3rd-year': '3ᵉ Année', 'year.4th-year': '4ᵉ Année',

    'subj.mathematics': 'Mathématiques',
    'subj.computer-science': 'Informatique',
    'subj.physics': 'Physique',
    'subj.mathematics.blurb': 'Algèbre, analyse et géométrie — programme {level}.',
    'subj.computer-science.blurb': 'Algorithmes, programmation et systèmes — programme {level}.',
    'subj.physics.blurb': 'Mécanique, électricité et ondes — programme {level}.',

    'back.home': 'Accueil',
    'signature': 'Par Mohamed Kacem Letaief · Enfidha Lycée',

    'settings.title': 'Paramètres',
    'settings.language': 'Langue',
    'settings.theme': 'Thème',
    'settings.theme.dark': 'Sombre',
    'settings.theme.light': 'Clair',
    'settings.open': 'Ouvrir les paramètres',

    'notfound.title': 'Page introuvable',
    'notfound.subtitle': "La page que vous recherchez n'existe pas.",
    'notfound.back': "← Retour à l'accueil",

    'lesson.numbers-and-calculation': 'Nombres et Calcul',
    'lesson.polynomials-and-factoring': 'Polynômes et Factorisation',
    'lesson.linear-equations-and-inequalities': 'Équations et Inéquations Linéaires',
    'lesson.functions-and-graphs': 'Fonctions et Graphes',
    'lesson.trigonometry-foundations': 'Bases de la Trigonométrie',
    'lesson.vectors-in-the-plane': 'Vecteurs dans le Plan',
    'lesson.sequences-and-series': 'Suites et Séries',
    'lesson.introduction-to-derivatives': 'Introduction aux Dérivées',
    'lesson.probability-and-statistics': 'Probabilités et Statistiques',
    'lesson.worksheet-1-calculation-drills': 'Fiche 1 — Exercices de Calcul',
    'lesson.worksheet-2-polynomial-practice': 'Fiche 2 — Pratique des Polynômes',
    'lesson.worksheet-3-equations-lab': 'Fiche 3 — Atelier Équations',
    'lesson.worksheet-4-function-studies': 'Fiche 4 — Étude de Fonctions',
    'lesson.worksheet-5-trig-identities': 'Fiche 5 — Identités Trigonométriques',
    'lesson.worksheet-6-vector-problems': 'Fiche 6 — Problèmes de Vecteurs',
    'lesson.worksheet-7-sequences-set': 'Fiche 7 — Série de Suites',
    'lesson.worksheet-8-derivatives-set': 'Fiche 8 — Série de Dérivées',
    'lesson.worksheet-9-probability-mix': 'Fiche 9 — Mélange Probabilités',
    'lesson.introduction-to-algorithms': 'Introduction aux Algorithmes',
    'lesson.variables-and-data-types': 'Variables et Types de Données',
    'lesson.conditionals-and-loops': 'Conditions et Boucles',
    'lesson.functions-and-modularity': 'Fonctions et Modularité',
    'lesson.arrays-and-lists': 'Tableaux et Listes',
    'lesson.strings-and-text-processing': 'Chaînes et Traitement de Texte',
    'lesson.sorting-and-searching': 'Tris et Recherches',
    'lesson.introduction-to-oop': 'Introduction à la POO',
    'lesson.files-and-persistence': 'Fichiers et Persistance',
    'lesson.lab-1-first-algorithms': 'TP 1 — Premiers Algorithmes',
    'lesson.lab-2-variables-practice': 'TP 2 — Pratique des Variables',
    'lesson.lab-3-control-flow-drills': 'TP 3 — Exercices de Contrôle',
    'lesson.lab-4-function-workshop': 'TP 4 — Atelier Fonctions',
    'lesson.lab-5-array-challenges': 'TP 5 — Défis Tableaux',
    'lesson.lab-6-string-puzzles': 'TP 6 — Énigmes de Chaînes',
    'lesson.lab-7-sort-search-tasks': 'TP 7 — Tris & Recherches',
    'lesson.lab-8-object-modeling': 'TP 8 — Modélisation Objet',
    'lesson.lab-9-file-i-o-exercises': 'TP 9 — Exercices E/S Fichiers',
    'lesson.units-and-measurement': 'Unités et Mesure',
    'lesson.kinematics-in-one-dimension': 'Cinématique à une Dimension',
    'lesson.newtons-laws-of-motion': 'Lois de Newton',
    'lesson.energy-and-work': 'Énergie et Travail',
    'lesson.momentum-and-collisions': 'Quantité de Mouvement et Collisions',
    'lesson.circular-motion': 'Mouvement Circulaire',
    'lesson.waves-and-sound': 'Ondes et Son',
    'lesson.introduction-to-electricity': "Introduction à l'Électricité",
    'lesson.optics-and-light': 'Optique et Lumière',
    'lesson.problem-set-1-measurement': 'Série 1 — Mesure',
    'lesson.problem-set-2-motion-graphs': 'Série 2 — Graphes de Mouvement',
    'lesson.problem-set-3-forces': 'Série 3 — Forces',
    'lesson.problem-set-4-energy': 'Série 4 — Énergie',
    'lesson.problem-set-5-momentum': 'Série 5 — Quantité de Mouvement',
    'lesson.problem-set-6-circular-motion': 'Série 6 — Mouvement Circulaire',
    'lesson.problem-set-7-waves': 'Série 7 — Ondes',
    'lesson.problem-set-8-circuits': 'Série 8 — Circuits',
    'lesson.problem-set-9-optics': 'Série 9 — Optique'
  },

  ar: {
    'brand.name': 'مدرسة النفيضة الثانوية',
    'nav.home': 'الرئيسية',
    'nav.2nd-year': 'السنة الثانية', 'nav.3rd-year': 'السنة الثالثة', 'nav.4th-year': 'السنة الرابعة',
    'nav.2nd-year.short': 'ثانية', 'nav.3rd-year.short': 'ثالثة', 'nav.4th-year.short': 'رابعة',

    'home.eyebrow': 'مركز الدراسة الثانوية',
    'home.title.before': 'فضاء أنيق ومركّز لكل',
    'home.title.gradient': 'دروسك وتمارينك',
    'home.title.after': '.',
    'home.subtitle': 'اختر سنتك للوصول إلى دروس وتمارين الرياضيات والإعلام الآلي والفيزياء — كل ملف على بُعد نقرة واحدة.',
    'home.card.meta': '٣ مواد · ٦ فصول',
    'home.tip': 'ملاحظة — كل درس أو سلسلة تمارين يتم تحميلها فورًا كملف PDF.',

    'year.eyebrow': '{level} · نظرة عامة',
    'year.title.suffix': ' — اختر مادة',
    'year.subtitle': 'كل مادة منظَّمة إلى دروس وتمارين، موزعة على ثلاثة فصول.',

    'subject.section.courses': 'الدروس',
    'subject.section.courses.desc': 'ملخصات الدروس والمراجع.',
    'subject.section.exercises': 'التمارين',
    'subject.section.exercises.desc': 'سلاسل تمارين ومسائل تطبيقية.',
    'subject.trimester.count': 'ف{n} · {count} ملفات',
    'subject.badge.pdf': 'PDF',

    'trimester.1': 'الفصل الأول', 'trimester.2': 'الفصل الثاني', 'trimester.3': 'الفصل الثالث',
    'level.Sophomore': 'السنة الثانية', 'level.Junior': 'السنة الثالثة', 'level.Senior': 'السنة الرابعة',

    'year.2nd-year': 'السنة الثانية', 'year.3rd-year': 'السنة الثالثة', 'year.4th-year': 'السنة الرابعة',

    'subj.mathematics': 'الرياضيات',
    'subj.computer-science': 'الإعلام الآلي',
    'subj.physics': 'الفيزياء',
    'subj.mathematics.blurb': 'الجبر والتحليل والهندسة — برنامج {level}.',
    'subj.computer-science.blurb': 'الخوارزميات والبرمجة وأنظمة الحاسوب — برنامج {level}.',
    'subj.physics.blurb': 'الميكانيكا والكهرباء والأمواج — برنامج {level}.',

    'back.home': 'الرئيسية',
    'signature': 'بواسطة الأستاذ كريم · ستادي هاب',

    'settings.title': 'الإعدادات',
    'settings.language': 'اللغة',
    'settings.theme': 'السمة',
    'settings.theme.dark': 'داكن',
    'settings.theme.light': 'فاتح',
    'settings.open': 'فتح الإعدادات',

    'notfound.title': 'الصفحة غير موجودة',
    'notfound.subtitle': 'الصفحة التي تبحث عنها غير موجودة.',
    'notfound.back': '← العودة إلى الرئيسية',

    'lesson.numbers-and-calculation': 'الأعداد والحساب',
    'lesson.polynomials-and-factoring': 'كثيرات الحدود والتحليل',
    'lesson.linear-equations-and-inequalities': 'المعادلات والمتراجحات الخطية',
    'lesson.functions-and-graphs': 'الدوال والتمثيلات البيانية',
    'lesson.trigonometry-foundations': 'أساسيات حساب المثلثات',
    'lesson.vectors-in-the-plane': 'الأشعة في المستوى',
    'lesson.sequences-and-series': 'المتتاليات والمتسلسلات',
    'lesson.introduction-to-derivatives': 'مدخل إلى المشتقات',
    'lesson.probability-and-statistics': 'الاحتمالات والإحصاء',
    'lesson.worksheet-1-calculation-drills': 'سلسلة 1 — تمارين حسابية',
    'lesson.worksheet-2-polynomial-practice': 'سلسلة 2 — تطبيقات على كثيرات الحدود',
    'lesson.worksheet-3-equations-lab': 'سلسلة 3 — معادلات',
    'lesson.worksheet-4-function-studies': 'سلسلة 4 — دراسة الدوال',
    'lesson.worksheet-5-trig-identities': 'سلسلة 5 — متطابقات مثلثية',
    'lesson.worksheet-6-vector-problems': 'سلسلة 6 — مسائل الأشعة',
    'lesson.worksheet-7-sequences-set': 'سلسلة 7 — متتاليات',
    'lesson.worksheet-8-derivatives-set': 'سلسلة 8 — مشتقات',
    'lesson.worksheet-9-probability-mix': 'سلسلة 9 — احتمالات',
    'lesson.introduction-to-algorithms': 'مدخل إلى الخوارزميات',
    'lesson.variables-and-data-types': 'المتغيرات وأنواع البيانات',
    'lesson.conditionals-and-loops': 'الشروط والحلقات',
    'lesson.functions-and-modularity': 'الدوال والتجزئة',
    'lesson.arrays-and-lists': 'المصفوفات والقوائم',
    'lesson.strings-and-text-processing': 'السلاسل ومعالجة النصوص',
    'lesson.sorting-and-searching': 'الترتيب والبحث',
    'lesson.introduction-to-oop': 'مدخل إلى البرمجة الكائنية',
    'lesson.files-and-persistence': 'الملفات والحفظ الدائم',
    'lesson.lab-1-first-algorithms': 'تطبيق 1 — أولى الخوارزميات',
    'lesson.lab-2-variables-practice': 'تطبيق 2 — تمارين على المتغيرات',
    'lesson.lab-3-control-flow-drills': 'تطبيق 3 — هياكل التحكم',
    'lesson.lab-4-function-workshop': 'تطبيق 4 — ورشة الدوال',
    'lesson.lab-5-array-challenges': 'تطبيق 5 — تحديات المصفوفات',
    'lesson.lab-6-string-puzzles': 'تطبيق 6 — ألغاز السلاسل',
    'lesson.lab-7-sort-search-tasks': 'تطبيق 7 — الترتيب والبحث',
    'lesson.lab-8-object-modeling': 'تطبيق 8 — النمذجة الكائنية',
    'lesson.lab-9-file-i-o-exercises': 'تطبيق 9 — قراءة وكتابة الملفات',
    'lesson.units-and-measurement': 'الوحدات والقياس',
    'lesson.kinematics-in-one-dimension': 'الحركة في بعد واحد',
    'lesson.newtons-laws-of-motion': 'قوانين نيوتن للحركة',
    'lesson.energy-and-work': 'الطاقة والعمل',
    'lesson.momentum-and-collisions': 'كمية الحركة والتصادمات',
    'lesson.circular-motion': 'الحركة الدائرية',
    'lesson.waves-and-sound': 'الأمواج والصوت',
    'lesson.introduction-to-electricity': 'مدخل إلى الكهرباء',
    'lesson.optics-and-light': 'البصريات والضوء',
    'lesson.problem-set-1-measurement': 'سلسلة 1 — القياس',
    'lesson.problem-set-2-motion-graphs': 'سلسلة 2 — منحنيات الحركة',
    'lesson.problem-set-3-forces': 'سلسلة 3 — القوى',
    'lesson.problem-set-4-energy': 'سلسلة 4 — الطاقة',
    'lesson.problem-set-5-momentum': 'سلسلة 5 — كمية الحركة',
    'lesson.problem-set-6-circular-motion': 'سلسلة 6 — الحركة الدائرية',
    'lesson.problem-set-7-waves': 'سلسلة 7 — الأمواج',
    'lesson.problem-set-8-circuits': 'سلسلة 8 — الدارات',
    'lesson.problem-set-9-optics': 'سلسلة 9 — البصريات'
  }
};

/* ---------- State + helpers ---------- */
const I18N_KEY = 'Enfidha-Lycée-lang';
const THEME_KEY = 'Enfidha-Lycée-theme';

function detectInitialLang() {
  const saved = localStorage.getItem(I18N_KEY);
  if (saved === 'en' || saved === 'fr' || saved === 'ar') return saved;
  const nav = (navigator.language || '').toLowerCase();
  if (nav.startsWith('fr')) return 'fr';
  if (nav.startsWith('ar')) return 'ar';
  return 'en';
}

function detectInitialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return 'dark';
}

let currentLang = detectInitialLang();
let currentTheme = detectInitialTheme();

function getLang() { return currentLang; }
function getDir() { return currentLang === 'ar' ? 'rtl' : 'ltr'; }
function getTheme() { return currentTheme; }

function format(str, vars) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (_, k) => vars[k] !== undefined ? String(vars[k]) : '{' + k + '}');
}

function t(key, vars) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return format(dict[key] || TRANSLATIONS.en[key] || key, vars);
}

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem(I18N_KEY, lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = getDir();
  // Re-render the whole page
  if (typeof window.__rerender === 'function') window.__rerender();
}

function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem(THEME_KEY, theme);
  document.documentElement.classList.toggle('light', theme === 'light');
  document.documentElement.classList.toggle('dark', theme === 'dark');
  if (typeof window.__rerender === 'function') window.__rerender();
}

/* Apply initial state immediately so the first paint matches */
document.documentElement.lang = currentLang;
document.documentElement.dir = getDir();
document.documentElement.classList.toggle('light', currentTheme === 'light');
document.documentElement.classList.toggle('dark', currentTheme === 'dark');
