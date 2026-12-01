// CodeSetu Prototype — Interactive State & Logic

const state = {
  xp: 1250,
  streak: 7,
  verifiedNotesCount: 3,
  modules: [
    {
      id: 1,
      title: 'Variables, Data Types & Memory',
      desc: 'Samjhein variables RAM me kaise store hote hain aur data types kyun zaroori hain.',
      status: 'done',
      xpReward: 200,
      lesson: 'Variable ek labeled box ki tarah hai jo RAM me data store karta hai. `int` whole numbers ke liye, `float` decimals ke liye, aur `char` single character ke liye hota hai.'
    },
    {
      id: 2,
      title: 'Loops & Control Flow',
      desc: 'for, while aur do-while loops ka practical use aur dry-run logic.',
      status: 'active',
      xpReward: 250,
      lesson: 'Loop tab use hota hai jab ek hi kaam baar-baar karna ho. `for` loop tab jab count pata ho; `while` jab condition par rukna ho; `do-while` kam se kam ek baar zaroor chalta hai.'
    },
    {
      id: 3,
      title: 'Functions & Recursion',
      desc: 'Code ko modular banana aur function ka khud ko call karne ka magic.',
      status: 'locked',
      xpReward: 300,
      lesson: 'Function ek mini-machine hai jo input leti hai aur output deti hai. Recursion me function khud ko call karta hai jab tak base condition na aa jaye.'
    },
    {
      id: 4,
      title: 'Arrays & Pointers',
      desc: 'Contiguous memory, indexing aur memory addresses ko directly handle karna.',
      status: 'locked',
      xpReward: 350,
      lesson: 'Array ek line me rakhe same type ke boxes hain. Pointer ek special variable hai jo kisi doosre variable ka memory address store karta hai.'
    }
  ],
  quizQuestions: [
    {
      level: 1,
      levelTitle: 'Level 1: Concept Recall',
      question: 'Kaunsa loop condition false hone par bhi kam se kam EK baar zaroor execute hota hai?',
      code: '',
      options: ['for loop', 'while loop', 'do-while loop', 'nested if'],
      answerIndex: 2,
      explanation: 'Sahi jawab! `do-while` ek exit-controlled loop hai — pehle body run hoti hai, fir condition check hoti hai.'
    },
    {
      level: 2,
      levelTitle: 'Level 2: Code Dry-Run',
      question: 'Is C code ka exact output kya hoga?',
      code: 'int i = 1, sum = 0;\nwhile (i <= 3) {\n  sum += i;\n  i++;\n}\nprintf("%d", sum);',
      options: ['3', '6', '10', 'Infinite loop'],
      answerIndex: 1,
      explanation: 'Bilkul sahi! Loop i=1, 2, 3 ke liye chalega: 1 + 2 + 3 = 6.'
    },
    {
      level: 3,
      levelTitle: 'Level 3: Applied Logic',
      question: 'Agar aapko 1 se 100 tak sirf EVEN numbers print karne hain bina `if` lagaye, to `for` loop ka update step kya hoga?',
      code: 'for (int i = 2; i <= 100; /* YAHAN KYA AAYEGA? */)',
      options: ['i++', 'i += 2', 'i *= 2', 'i--'],
      answerIndex: 1,
      explanation: 'Awesome! `i += 2` har step par 2 add karega (2, 4, 6, ... 100), bina extra `if` check ke!'
    }
  ],
  currentQuizIdx: 0,
  quizLocked: false
};

// Navigation
const navButtons = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');
const pageTitle = document.getElementById('page-title');
const pageSubtitle = document.getElementById('page-subtitle');

const viewMeta = {
  dashboard: ['Learning Path — C & Logic Building', 'Master concepts step-by-step. No shortcuts without proving your skill.'],
  quiz: ['3-Level Mastery Quiz', 'Pass all 3 levels (Recall → Dry-Run → Logic) to unlock the next module.'],
  notes: ['AI Handwritten Notes Verifier', 'Upload your own handwritten notes to prove genuine concept understanding.'],
  tutor: ['Saathi AI — Friendly Doubt Solver', 'Ask any coding doubt in simple Hinglish or English, zero judgement.'],
  leaderboard: ['Profile & Monthly Rewards', 'Top performers win Council Certificates & Monthly Tech Rewards.']
};

function switchView(viewName) {
  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewName));
  views.forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
  const [title, sub] = viewMeta[viewName];
  pageTitle.textContent = title;
  pageSubtitle.textContent = sub;
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

// XP & Header Update
function updateHeaderStats() {
  document.getElementById('xp-count').textContent = `${state.xp.toLocaleString()} XP`;
  document.getElementById('streak-count').textContent = `${state.streak} Days`;
  const doneCount = state.modules.filter(m => m.status === 'done').length;
  const pct = Math.round((doneCount / state.modules.length) * 100);
  document.getElementById('overall-progress-text').textContent = `${pct}%`;
  renderLeaderboard();
}

// Render Learning Modules
function renderModules() {
  const grid = document.getElementById('modules-grid');
  grid.innerHTML = '';

  state.modules.forEach(mod => {
    const card = document.createElement('div');
    card.className = `module-card ${mod.status === 'locked' ? 'locked' : ''}`;

    const badgeClass =
      mod.status === 'done' ? 'status-done' : mod.status === 'active' ? 'status-active' : 'status-locked';
    const badgeText =
      mod.status === 'done' ? '✓ Mastered' : mod.status === 'active' ? '● In Progress' : '🔒 Locked';

    const btnLabel =
      mod.status === 'done' ? 'Revise Concept' : mod.status === 'active' ? 'Continue & Take Quiz' : 'Skip? Take 3-Level Quiz';

    card.innerHTML = `
      <div>
        <div class="module-top">
          <span class="module-num">MODULE 0${mod.id}</span>
          <span class="status-badge ${badgeClass}">${badgeText}</span>
        </div>
        <h3>${mod.title}</h3>
        <p class="muted">${mod.desc}</p>
      </div>
      <div>
        <div class="module-meta">Reward: +${mod.xpReward} XP • Notes + 3-Level Quiz</div>
        <button class="btn ${mod.status === 'locked' ? 'btn-outline' : 'btn-primary'}" style="width:100%; margin-top:12px;" onclick="handleModuleClick(${mod.id})">
          ${btnLabel}
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Modal Logic
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
document.getElementById('modal-close-btn').addEventListener('click', () => modalOverlay.classList.add('hidden'));

window.handleModuleClick = function (id) {
  const mod = state.modules.find(m => m.id === id);
  if (!mod) return;

  if (mod.status === 'locked') {
    modalContent.innerHTML = `
      <span class="tag-pill">Zero-Skip Rule Triggered</span>
      <h2 style="margin-bottom:10px;">Module 0${mod.id} Locked hai! 🔒</h2>
      <p class="muted" style="margin-bottom:16px;">
        CodeSetu par aap bina samjhe aage skip nahi kar sakte. Agar aapko <strong>${mod.title}</strong> pehle se aata hai, to apni skill prove karne ke liye <strong>3-Level Challenge Quiz</strong> pass karein!
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="startQuizFromModal()">Take 3-Level Quiz ⚡</button>
        <button class="btn btn-secondary" onclick="closeModal()">Go Back</button>
      </div>
    `;
  } else {
    modalContent.innerHTML = `
      <span class="tag-pill">Module 0${mod.id} Concept Byte</span>
      <h2 style="margin-bottom:10px;">${mod.title}</h2>
      <p style="margin-bottom:16px; color:#cbd5e1;">${mod.lesson}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="startQuizFromModal()">Attempt 3-Level Quiz ⚡</button>
        <button class="btn btn-outline" onclick="goToNotesFromModal()">Upload Handwritten Notes 📝</button>
      </div>
    `;
  }
  modalOverlay.classList.remove('hidden');
};

window.closeModal = function () {
  modalOverlay.classList.add('hidden');
};

window.startQuizFromModal = function () {
  closeModal();
  switchView('quiz');
  resetQuiz();
};

window.goToNotesFromModal = function () {
  closeModal();
  switchView('notes');
};

// 3-Level Quiz Engine
function renderQuizQuestion() {
  const q = state.quizQuestions[state.currentQuizIdx];
  state.quizLocked = false;

  document.getElementById('quiz-level-title').textContent = q.levelTitle;
  document.getElementById('quiz-question-text').textContent = q.question;

  const codeEl = document.getElementById('quiz-code-block');
  if (q.code) {
    codeEl.textContent = q.code;
    codeEl.classList.remove('hidden');
  } else {
    codeEl.classList.add('hidden');
  }

  // Update step indicators
  [1, 2, 3].forEach(lvl => {
    const dot = document.getElementById(`step-${lvl}`);
    dot.classList.remove('active', 'passed');
    if (lvl < q.level) dot.classList.add('passed');
    if (lvl === q.level) dot.classList.add('active');
  });

  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(idx, btn));
    optionsEl.appendChild(btn);
  });

  document.getElementById('quiz-feedback').classList.add('hidden');
  document.getElementById('quiz-next-btn').classList.add('hidden');
  document.getElementById('quiz-retry-btn').classList.add('hidden');
}

function handleAnswer(selectedIdx, clickedBtn) {
  if (state.quizLocked) return;
  state.quizLocked = true;

  const q = state.quizQuestions[state.currentQuizIdx];
  const allBtns = document.querySelectorAll('.option-btn');
  allBtns.forEach(b => (b.disabled = true));

  const feedbackEl = document.getElementById('quiz-feedback');
  feedbackEl.classList.remove('hidden', 'ok', 'err');

  if (selectedIdx === q.answerIndex) {
    clickedBtn.classList.add('correct');
    feedbackEl.classList.add('ok');
    feedbackEl.textContent = `✅ ${q.explanation}`;
    state.xp += 50;
    updateHeaderStats();

    if (state.currentQuizIdx < state.quizQuestions.length - 1) {
      document.getElementById('quiz-next-btn').textContent = 'Next Level →';
      document.getElementById('quiz-next-btn').classList.remove('hidden');
    } else {
      // Passed all 3 levels! Unlock next module
      document.getElementById('step-3').classList.add('passed');
      const activeMod = state.modules.find(m => m.status === 'active');
      if (activeMod) activeMod.status = 'done';
      const nextLocked = state.modules.find(m => m.status === 'locked');
      if (nextLocked) nextLocked.status = 'active';
      state.xp += 100;
      renderModules();
      updateHeaderStats();

      feedbackEl.innerHTML = `🎉 <strong>All 3 Levels Cleared!</strong> Next module unlock ho gaya hai aur aapko +100 Bonus XP mile!`;
      document.getElementById('quiz-next-btn').textContent = 'Back to Learning Path';
      document.getElementById('quiz-next-btn').classList.remove('hidden');
    }
  } else {
    clickedBtn.classList.add('wrong');
    allBtns[q.answerIndex].classList.add('correct');
    feedbackEl.classList.add('err');
    feedbackEl.textContent = `❌ Galat jawab! Saathi AI se help lein ya dobara try karein.`;
    document.getElementById('quiz-retry-btn').classList.remove('hidden');
  }
}

document.getElementById('quiz-next-btn').addEventListener('click', () => {
  if (state.currentQuizIdx < state.quizQuestions.length - 1) {
    state.currentQuizIdx++;
    renderQuizQuestion();
  } else {
    switchView('dashboard');
  }
});

function resetQuiz() {
  state.currentQuizIdx = 0;
  renderQuizQuestion();
}

document.getElementById('quiz-retry-btn').addEventListener('click', resetQuiz);

// AI Handwritten Notes Verifier
const fileInput = document.getElementById('note-file-input');
const previewBox = document.getElementById('note-preview-box');
const sampleRender = document.getElementById('sample-handwriting-render');
const uploadedImg = document.getElementById('uploaded-img-preview');
const noteFilename = document.getElementById('note-filename');

document.getElementById('browse-note-btn').addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  noteFilename.textContent = file.name;
  sampleRender.classList.add('hidden');
  uploadedImg.src = URL.createObjectURL(file);
  uploadedImg.classList.remove('hidden');
  previewBox.classList.remove('hidden');
  resetScanPanel();
});

document.getElementById('sample-note-btn').addEventListener('click', () => {
  noteFilename.textContent = 'sample_loops_notes.jpg';
  uploadedImg.classList.add('hidden');
  sampleRender.classList.remove('hidden');
  previewBox.classList.remove('hidden');
  resetScanPanel();
});

function resetScanPanel() {
  document.getElementById('ai-scan-idle').classList.remove('hidden');
  document.getElementById('ai-scan-running').classList.add('hidden');
  document.getElementById('ai-scan-result').classList.add('hidden');
}

document.getElementById('verify-note-btn').addEventListener('click', () => {
  document.getElementById('ai-scan-idle').classList.add('hidden');
  document.getElementById('ai-scan-result').classList.add('hidden');
  const runningEl = document.getElementById('ai-scan-running');
  const statusText = document.getElementById('scan-status-text');
  runningEl.classList.remove('hidden');

  statusText.textContent = 'Step 1/3: Reading handwriting via Vision OCR...';
  setTimeout(() => {
    statusText.textContent = 'Step 2/3: Matching keywords with Loops & Control Flow...';
  }, 800);
  setTimeout(() => {
    statusText.textContent = 'Step 3/3: Verifying originality & clarity...';
  }, 1600);
  setTimeout(() => {
    runningEl.classList.add('hidden');
    document.getElementById('ai-scan-result').classList.remove('hidden');
    state.xp += 150;
    state.verifiedNotesCount += 1;
    updateHeaderStats();
  }, 2300);
});

// Saathi AI Friendly Tutor
const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

const tutorKnowledge = [
  {
    keywords: ['recursion', 'recursive'],
    reply:
      'Recursion ko ek **Russian Doll** (ya mirror ke saamne mirror) ki tarah samjho! Ek bada box kholo, uske andar chhota box, fir uske andar aur chhota — jab tak sabse chhota box (Base Case) na aa jaye. Code me jab ek function khud ko call karta hai chhote input ke saath, wahi Recursion hai!'
  },
  {
    keywords: ['for', 'while', 'loop'],
    reply:
      'Simple rule yaad rakho: Jab aapko **exact count** pata ho (jaise 1 se 10 tak print karna), tab `for` loop best hai. Jab aapko sirf **condition** pata ho (jaise "jab tak user sahi password na daale"), tab `while` loop use karo!'
  },
  {
    keywords: ['pointer', 'pointers', 'address'],
    reply:
      'Maan lo aapke dost ka ghar ek **Variable** hai jisme wo rehta hai (Value). Us ghar ka **Google Maps link** ek **Pointer** hai! Pointer khud value nahi rakhta, balki kisi doosre variable ka memory address store karta hai.'
  }
];

function appendMessage(text, sender) {
  const wrap = document.createElement('div');
  wrap.className = `msg ${sender}`;
  wrap.innerHTML = `<div class="msg-bubble">${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>`;
  chatWindow.appendChild(wrap);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function replyFromSaathi(userText) {
  const lower = userText.toLowerCase();
  const match = tutorKnowledge.find(item => item.keywords.some(k => lower.includes(k)));
  const response = match
    ? match.reply
    : 'Bahut achha sawal hai! 👍 Is concept ko samajhne ke liye pehle iska ek chhota real-life example sochte hain, fir 4 line ka dry-run code likhenge. Kya aap chahte ho main iska ek 3-step visual breakdown banaun?';

  setTimeout(() => appendMessage(response, 'bot'), 450);
}

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  appendMessage(text, 'user');
  chatInput.value = '';
  replyFromSaathi(text);
});

document.querySelectorAll('.chip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const prompt = btn.dataset.prompt;
    appendMessage(prompt, 'user');
    replyFromSaathi(prompt);
  });
});

// Leaderboard
function renderLeaderboard() {
  const students = [
    { name: 'Priya Sharma', batch: 'BCA Sem 4', notes: 12, xp: 1940, me: false },
    { name: 'Rohan Verma', batch: 'BCA Sem 2', notes: 10, xp: 1680, me: false },
    { name: 'Ananya Singh', batch: 'BCA Sem 4', notes: 9, xp: 1510, me: false },
    { name: 'Aarav Kumar (You)', batch: 'BCA Sem 2', notes: state.verifiedNotesCount, xp: state.xp, me: true },
    { name: 'Vikash Yadav', batch: 'BCA Sem 1', notes: 4, xp: 980, me: false }
  ].sort((a, b) => b.xp - a.xp);

  const tbody = document.getElementById('leaderboard-body');
  tbody.innerHTML = '';
  students.forEach((s, idx) => {
    const tr = document.createElement('tr');
    if (s.me) tr.className = 'me-row';
    const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
    tr.innerHTML = `
      <td><strong>${medal}</strong></td>
      <td>${s.name}</td>
      <td>${s.batch}</td>
      <td>${s.notes}</td>
      <td><strong>${s.xp.toLocaleString()} XP</strong></td>
    `;
    tbody.appendChild(tr);
  });
}

// Init
renderModules();
renderQuizQuestion();
updateHeaderStats();
