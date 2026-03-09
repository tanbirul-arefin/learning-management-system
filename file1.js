const playlists = {
  html: {
    title: "HTML & CSS Fundamentals",
    lessons: ["Introduction to HTML","HTML Tags & Structure","Semantic HTML","CSS Basics","Box Model","Flexbox Layout","CSS Grid","Responsive Design","CSS Variables","Animations & Transitions","Mini Project: Portfolio","Final Assessment"]
  },
  js: {
    title: "JavaScript Mastery",
    lessons: ["JS কী এবং কেন?","Variables & Data Types","Functions & Scope","DOM Manipulation","Events & Listeners","Arrays & Objects","ES6+ Features","Async/Await","Fetch API","Error Handling","Mini Project: Todo App","Advanced Patterns","Closures","Prototypes","Module System","Testing Basics","Performance Tips","Final Project"]
  },
  react: {
    title: "React.js Complete Course",
    lessons: ["React Setup","JSX Basics","Components","Props","State & useState","useEffect Hook","Event Handling","Lists & Keys","Forms in React","Context API","React Router","Custom Hooks","Redux Basics","API Integration","Authentication","Testing React","Deployment","Final Project: Dashboard","Performance Optimization","Best Practices","Code Splitting","TypeScript with React"]
  },
  python: {
    title: "Python for Beginners",
    lessons: ["Python Install & Setup","Variables & Types","Conditionals","Loops","Functions","Lists & Tuples","Dictionaries","File Handling","OOP Basics","Modules & Packages","Error Handling","Mini Project: Calculator","Data Analysis Intro","Automation Script","API with Python","Final Project"]
  },
  figma: {
    title: "Figma UI/UX Design",
    lessons: ["Figma Intro","Frames & Layers","Auto Layout","Components","Variants","Design System","Prototyping","Animations in Figma","Handoff to Dev","Case Study: App Design","User Testing","Accessibility","Final Project","Presentation"]
  },
  color: {
    title: "Color Theory & Typography",
    lessons: ["Color Wheel Basics","Harmony & Contrast","Brand Colors","Font Pairing","Hierarchy","Spacing & Rhythm","Mood Boards","Dark Mode Design","Real Examples","Final Project"]
  },
  ux: {
    title: "UX Research & Thinking",
    lessons: ["UX কী?","User Personas","Journey Mapping","Surveys & Interviews","Usability Testing","Affinity Mapping","Information Architecture","Wireframing","Prototyping","Iteration","Final UX Case Study"]
  },
  spoken: {
    title: "Spoken English A–Z",
    lessons: ["Pronunciation Basics","Greetings & Intros","Daily Conversations","Question Forms","Tenses in Speaking","Formal vs Informal","Phone & Email English","Debate & Discussion","Presentation Skills","Interview English","Storytelling","Idioms & Phrases","Accent Reduction","Confidence Building","Listening Skills","Note-taking","Group Discussion","Public Speaking","Advanced Fluency","Final Assessment"]
  },
  grammar: {
    title: "English Grammar Master",
    lessons: ["Parts of Speech","Tense Overview","Present Tenses","Past Tenses","Future Tenses","Active & Passive","Direct & Indirect","Conditionals","Relative Clauses","Articles","Prepositions","Punctuation","Common Mistakes","Error Correction","Final Test"]
  },
  writing: {
    title: "Academic Writing Skills",
    lessons: ["Paragraph Structure","Essay Writing","Thesis Statements","Argumentative Writing","Report Writing","Email Etiquette","Formal Letter","Referencing & Citation","Editing & Proofreading","Academic Vocabulary","Paraphrasing","Research Summary","Final Essay Project"]
  }
};

const doneCount = {
  html: 7, js: 5, react: 0, python: 1,
  figma: 6, color: 0, ux: 2,
  spoken: 15, grammar: 7, writing: 0
};

function openPlaylist(key) {
  const p = playlists[key];
  const done = doneCount[key] || 0;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('lessonList').innerHTML = p.lessons.map((l, i) => `
    <div class="lesson-item">
      <div class="lesson-num ${i < done ? 'done' : ''}">${i < done ? '✓' : i + 1}</div>
      <div>
        <p class="text-sm ${i < done ? 'text-gray-400' : 'text-white'}" style="${i < done ? 'text-decoration:line-through' : ''}">${l}</p>
        <p class="text-xs text-gray-600">Lesson ${i + 1}</p>
      </div>
    </div>
  `).join('');
  document.getElementById('overlay').classList.add('open');
}

function closePlaylist(e) {
  if (!e || e.target === document.getElementById('overlay')) {
    document.getElementById('overlay').classList.remove('open');
  }
}

function filterCat(cat, btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.course-card').forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'block' : 'none';
  });
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu.style.display === 'flex') {
    menu.style.display = 'none';
  } else {
    menu.style.display = 'flex';
    menu.style.flexDirection = 'column';
  }
}



function setActive(el) {
  document.querySelectorAll('#navLinks a').forEach(a => {
    a.classList.remove('nav-active', 'text-white');
    a.classList.add('text-gray-400');
  });
  el.classList.add('nav-active', 'text-white');
  el.classList.remove('text-gray-400');
}