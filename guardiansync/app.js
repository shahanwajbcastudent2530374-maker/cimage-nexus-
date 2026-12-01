const gsState = {
  callsSent: 1,
  callLang: 'hi',
  filter: 'all',
  students: [
    {
      id: 1,
      name: 'Rahul Kumar',
      roll: 'BCA-2026-014',
      parentName: 'Mr. Suresh Kumar',
      parentPhone: '+91 98XXXXXX12',
      attendance: 61,
      codeSetuXp: 210,
      verifiedNotes: 1,
      creditPending: 12,
      risk: true
    },
    {
      id: 2,
      name: 'Aarav Kumar',
      roll: 'BCA-2026-004',
      parentName: 'Mr. Rajesh Kumar',
      parentPhone: '+91 97XXXXXX45',
      attendance: 89,
      codeSetuXp: 1400,
      verifiedNotes: 4,
      creditPending: 0,
      risk: false
    },
    {
      id: 3,
      name: 'Vikash Yadav',
      roll: 'BCA-2026-031',
      parentName: 'Mrs. Sunita Devi',
      parentPhone: '+91 99XXXXXX88',
      attendance: 68,
      codeSetuXp: 340,
      verifiedNotes: 1,
      creditPending: 8,
      risk: true
    },
    {
      id: 4,
      name: 'Sneha Kumari',
      roll: 'BCA-2026-019',
      parentName: 'Mr. Manoj Singh',
      parentPhone: '+91 96XXXXXX03',
      attendance: 54,
      codeSetuXp: 150,
      verifiedNotes: 0,
      creditPending: 18,
      risk: true
    },
    {
      id: 5,
      name: 'Priya Sharma',
      roll: 'BCA-2026-001',
      parentName: 'Mr. Anil Sharma',
      parentPhone: '+91 94XXXXXX21',
      attendance: 94,
      codeSetuXp: 1940,
      verifiedNotes: 12,
      creditPending: 0,
      risk: false
    }
  ]
};

// Navigation
const navBtns = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');
const pageTitle = document.getElementById('page-title');
const pageSubtitle = document.getElementById('page-subtitle');

const viewMeta = {
  radar: ['Student Accountability Radar', 'Track attendance, CodeSetu learning, and trigger automated parent updates before exam-form blocks.'],
  'report-card': ['Monthly Parent Report Card', 'Auto-generated visual summary combining attendance, coding XP, and verified notes.'],
  'auto-call': ['Automated Parent Voice Call', 'AI/IVR voice call system in Hindi & English for students below 75% attendance.']
};

function switchView(name) {
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.view === name));
  views.forEach(v => v.classList.toggle('active', v.id === `view-${name}`));
  pageTitle.textContent = viewMeta[name][0];
  pageSubtitle.textContent = viewMeta[name][1];
}

navBtns.forEach(b => b.addEventListener('click', () => switchView(b.dataset.view)));

// Render Radar Table
function renderTable() {
  const tbody = document.getElementById('students-tbody');
  tbody.innerHTML = '';

  const filtered = gsState.students.filter(s => {
    if (gsState.filter === 'risk') return s.risk;
    if (gsState.filter === 'safe') return !s.risk;
    return true;
  });

  filtered.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <strong>${s.name}</strong>
        <div class="muted" style="font-size:12px;">${s.roll}</div>
      </td>
      <td>
        <strong style="color:${s.attendance < 75 ? '#fca5a5' : '#6ee7b7'};">${s.attendance}%</strong>
        <div class="muted" style="font-size:11px;">${s.creditPending > 0 ? `${s.creditPending} credit pages due` : 'No credit due'}</div>
      </td>
      <td>${s.codeSetuXp} XP • ${s.verifiedNotes} notes</td>
      <td>
        <span class="badge ${s.risk ? 'badge-risk' : 'badge-safe'}">
          ${s.risk ? 'At Risk (<75%)' : 'On Track'}
        </span>
      </td>
      <td>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn btn-outline btn-xs" onclick="openReportFor(${s.id})">Report</button>
          ${s.risk ? `<button class="btn btn-warning btn-xs" onclick="openCallFor(${s.id})">Auto Call</button>` : ''}
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('at-risk-count').textContent = gsState.students.filter(s => s.risk).length;
  document.getElementById('calls-sent-count').textContent = gsState.callsSent;
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gsState.filter = btn.dataset.filter;
    renderTable();
  });
});

// Populate Dropdowns
function populateSelects() {
  const rcSelect = document.getElementById('rc-student-select');
  const callSelect = document.getElementById('call-student-select');
  rcSelect.innerHTML = '';
  callSelect.innerHTML = '';

  gsState.students.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.name} (${s.attendance}% Attendance)`;
    rcSelect.appendChild(opt);

    if (s.risk) {
      const opt2 = document.createElement('option');
      opt2.value = s.id;
      opt2.textContent = `${s.name} — ${s.attendance}% Attendance`;
      callSelect.appendChild(opt2);
    }
  });
}

function renderReportCard(studentId) {
  const s = gsState.students.find(x => x.id === Number(studentId)) || gsState.students[0];
  const sheet = document.getElementById('report-sheet');
  const remark = s.risk
    ? `Attendance ${s.attendance}% hai (75% se kam). Exam form block hone se bachane ke liye regular classes aur CodeSetu modules complete karna zaroori hai.`
    : `Excellent consistency! ${s.attendance}% attendance ke saath CodeSetu par ${s.verifiedNotes} verified notes complete kiye hain.`;

  sheet.innerHTML = `
    <div class="rc-header">
      <div>
        <span class="tag-pill" style="margin-bottom:4px;">CIMAGE College • Monthly Report</span>
        <h3>${s.name}</h3>
        <small class="muted">${s.roll} • Parent: ${s.parentName}</small>
      </div>
      <span class="badge ${s.risk ? 'badge-risk' : 'badge-safe'}">${s.risk ? 'Needs Attention' : 'Good Standing'}</span>
    </div>
    <div class="rc-metrics">
      <div class="rc-box">
        <small>Class Attendance</small>
        <strong style="color:${s.attendance < 75 ? '#f59e0b' : '#10b981'};">${s.attendance}%</strong>
      </div>
      <div class="rc-box">
        <small>CodeSetu Mastery XP</small>
        <strong>${s.codeSetuXp} XP</strong>
      </div>
      <div class="rc-box">
        <small>AI Verified Notes</small>
        <strong>${s.verifiedNotes} Topics</strong>
      </div>
      <div class="rc-box">
        <small>Pending Credit Pages</small>
        <strong>${s.creditPending} Pages</strong>
      </div>
    </div>
    <div class="rc-box">
      <small>Council &amp; Mentor Remark</small>
      <p style="font-size:13px; margin-top:4px; color:#cbd5e1;">${remark}</p>
    </div>
  `;
}

document.getElementById('rc-student-select').addEventListener('change', e => renderReportCard(e.target.value));

window.openReportFor = function (id) {
  document.getElementById('rc-student-select').value = id;
  renderReportCard(id);
  switchView('report-card');
};

window.openCallFor = function (id) {
  document.getElementById('call-student-select').value = id;
  switchView('auto-call');
};

function showDispatchToast(channel) {
  const s = gsState.students.find(x => x.id === Number(document.getElementById('rc-student-select').value));
  const toast = document.getElementById('rc-dispatch-status');
  toast.textContent = `✅ Monthly Report Card for ${s.name} sent to ${s.parentName} (${s.parentPhone}) via ${channel}!`;
  toast.classList.remove('hidden');
}

document.getElementById('send-whatsapp-btn').addEventListener('click', () => showDispatchToast('WhatsApp'));
document.getElementById('send-email-btn').addEventListener('click', () => showDispatchToast('Email'));

// Automated Call Simulator
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gsState.callLang = btn.dataset.lang;
  });
});

function getCallScript(s, lang) {
  if (lang === 'hi') {
    return `Namaste ${s.parentName} ji. Yeh CIMAGE College Student Accountability System se automated call hai. Aapke ward ${s.name} ki is mahine ki attendance ${s.attendance}% hai, jo mandatory 75% se kam hai. Kripya unhe regular class aur CodeSetu learning modules complete karne ke liye motivate karein. Dhanyawad.`;
  }
  return `Hello ${s.parentName}. This is an automated update from CIMAGE College Student Accountability System. Your ward ${s.name}'s attendance this month is ${s.attendance}%, which is below the mandatory 75% requirement. Please encourage them to attend regular classes and complete their CodeSetu modules. Thank you.`;
}

document.getElementById('start-call-btn').addEventListener('click', () => {
  const s = gsState.students.find(x => x.id === Number(document.getElementById('call-student-select').value));
  if (!s) return;

  document.getElementById('call-idle').classList.add('hidden');
  document.getElementById('call-live-box').classList.remove('hidden');

  const badge = document.getElementById('call-status-badge');
  const transcript = document.getElementById('call-transcript');
  const script = getCallScript(s, gsState.callLang);

  badge.textContent = `📞 Dialing ${s.parentName} (${s.parentPhone})...`;
  transcript.innerHTML = `<div>⏳ Connecting automated IVR bridge...</div>`;

  setTimeout(() => {
    badge.textContent = '🟢 Connected — Delivering Automated Update';
    transcript.innerHTML += `<div><strong>AI Voice (${gsState.callLang === 'hi' ? 'Hindi' : 'English'}):</strong> "${script}"</div>`;
  }, 900);

  setTimeout(() => {
    badge.textContent = '✅ Call Completed & Logged';
    transcript.innerHTML += `<div style="color:#6ee7b7;">✔ Parent pressed 1 to acknowledge. Monthly report card queued on WhatsApp.</div>`;
    gsState.callsSent += 1;
    renderTable();
  }, 2100);
});

document.getElementById('speak-call-btn').addEventListener('click', () => {
  const s = gsState.students.find(x => x.id === Number(document.getElementById('call-student-select').value));
  if (!s || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(getCallScript(s, gsState.callLang));
  utter.lang = gsState.callLang === 'hi' ? 'hi-IN' : 'en-IN';
  window.speechSynthesis.speak(utter);
});

// Init
populateSelects();
renderTable();
renderReportCard(gsState.students[0].id);
