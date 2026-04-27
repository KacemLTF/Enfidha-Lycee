/* =========================================================
   Curriculum data — slugs and PDF paths.
   Item titles are stored in English as `fallbackTitle` and
   translated via `key` (see i18n.js).
   ========================================================= */

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function buildSections(yearSlug, subjectSlug, courseTitles, exerciseTitles) {
  const make = (type, titles) => ({
    type,
    trimesters: [1, 2, 3].map(t => ({
      trimester: t,
      items: titles[t].map((title, i) => {
        const slug = slugify(title);
        return {
          key: 'lesson.' + slug,
          fallbackTitle: title,
          file: `pdfs/${yearSlug}/${subjectSlug}/${type}/t${t}/${String(i + 1).padStart(2, '0')}-${slug}.pdf`
        };
      })
    }))
  });
  return [make('courses', courseTitles), make('exercises', exerciseTitles)];
}

function mathFor(yearSlug) {
  return {
    slug: 'mathematics',
    nameKey: 'subj.mathematics',
    blurbKey: 'subj.mathematics.blurb',
    sections: buildSections(yearSlug, 'mathematics', {
      1: ['Numbers and Calculation', 'Polynomials and Factoring', 'Linear Equations and Inequalities'],
      2: ['Functions and Graphs', 'Trigonometry Foundations', 'Vectors in the Plane'],
      3: ['Sequences and Series', 'Introduction to Derivatives', 'Probability and Statistics']
    }, {
      1: ['Worksheet 1 — Calculation Drills', 'Worksheet 2 — Polynomial Practice', 'Worksheet 3 — Equations Lab'],
      2: ['Worksheet 4 — Function Studies', 'Worksheet 5 — Trig Identities', 'Worksheet 6 — Vector Problems'],
      3: ['Worksheet 7 — Sequences Set', 'Worksheet 8 — Derivatives Set', 'Worksheet 9 — Probability Mix']
    })
  };
}

function csFor(yearSlug) {
  return {
    slug: 'computer-science',
    nameKey: 'subj.computer-science',
    blurbKey: 'subj.computer-science.blurb',
    sections: buildSections(yearSlug, 'computer-science', {
      1: ['Introduction to Algorithms', 'Variables and Data Types', 'Conditionals and Loops'],
      2: ['Functions and Modularity', 'Arrays and Lists', 'Strings and Text Processing'],
      3: ['Sorting and Searching', 'Introduction to OOP', 'Files and Persistence']
    }, {
      1: ['Lab 1 — First Algorithms', 'Lab 2 — Variables Practice', 'Lab 3 — Control Flow Drills'],
      2: ['Lab 4 — Function Workshop', 'Lab 5 — Array Challenges', 'Lab 6 — String Puzzles'],
      3: ['Lab 7 — Sort & Search Tasks', 'Lab 8 — Object Modeling', 'Lab 9 — File I/O Exercises']
    })
  };
}

function physicsFor(yearSlug) {
  return {
    slug: 'physics',
    nameKey: 'subj.physics',
    blurbKey: 'subj.physics.blurb',
    sections: buildSections(yearSlug, 'physics', {
      1: ['Units and Measurement', 'Kinematics in One Dimension', "Newton's Laws of Motion"],
      2: ['Energy and Work', 'Momentum and Collisions', 'Circular Motion'],
      3: ['Waves and Sound', 'Introduction to Electricity', 'Optics and Light']
    }, {
      1: ['Problem Set 1 — Measurement', 'Problem Set 2 — Motion Graphs', 'Problem Set 3 — Forces'],
      2: ['Problem Set 4 — Energy', 'Problem Set 5 — Momentum', 'Problem Set 6 — Circular Motion'],
      3: ['Problem Set 7 — Waves', 'Problem Set 8 — Circuits', 'Problem Set 9 — Optics']
    })
  };
}

const CURRICULUM = [
  {
    slug: '2nd-year', nameKey: 'year.2nd-year', level: 'Sophomore',
    subjects: [mathFor('2nd-year'), csFor('2nd-year'), physicsFor('2nd-year')]
  },
  {
    slug: '3rd-year', nameKey: 'year.3rd-year', level: 'Junior',
    subjects: [mathFor('3rd-year'), csFor('3rd-year'), physicsFor('3rd-year')]
  },
  {
    slug: '4th-year', nameKey: 'year.4th-year', level: 'Senior',
    subjects: [mathFor('4th-year'), csFor('4th-year'), physicsFor('4th-year')]
  }
];

function getYear(slug) {
  return CURRICULUM.find(y => y.slug === slug);
}

function getSubject(yearSlug, subjectSlug) {
  const year = getYear(yearSlug);
  if (!year) return null;
  const subject = year.subjects.find(s => s.slug === subjectSlug);
  if (!subject) return null;
  return { year, subject };
}

function trimesterKey(n) {
  return 'trimester.' + n;
}
