const pulseState = {
  selectedLevel: null,
  subjects: {
    'c-pointers': {
      name: 'C Programming — Pointers & Memory',
      clear: 22,
      partial: 10,
      lost: 6
    },
    'dbms-norm': {
      name: 'DBMS — 2NF & 3NF Normalization',
      clear: 31,
      partial: 5,
      lost: 2
    },
    'web-flex': {
      name: 'Web Design — CSS Flexbox & Grid',
      clear: 28,
      partial: 7,
      lost: 3
    }
  },
  doubts: [
    { subject: 'C Programming', text: '*ptr aur &x ka difference dry-run me samajh nahi aaya', time: '2m ago' },
    { subject: 'C Programming', text: 'Pointer to array ka syntax confusing lag raha hai', time: '5m ago' },
    { subject: 'DBMS', text: 'Transitive dependency 3NF me kaise check karte hain?', time: '12m ago' }
  ],
  mentorSessions: [
    {
      id: 1,
      topic: 'Pointers & Memory Addresses (Hinglish Practical)',
      studentsWaiting: 16,
      slot: 'Tomorrow 10:15 AM (Before Next C Lecture)',
      claimedBy: null
    },
    {
      id: 2,
      topic: '2NF vs 3NF Quick Table Walkthrough',
      studentsWaiting: 7,
      slot: 'Today 4:00 PM (Lab 2 / Online)',
      claimedBy: 'Aarav Kumar (Council)'
    }
  ]
};

// Navigation
const navBtns = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');
const pageTitle = document.getElementById('page-title');
const pageSubtitle = document.getElementById('page-subtitle');

const meta = {
  'exit-ticket': ['60-Second End-of-Class Exit Ticket', 'Har class ke end me 1-minute check — taaki aaj ka doubt kal ka "Lost Loop" na bane.'],
  'faculty-dash': ['Live Class Clarity Heatmap', 'Real-time clarity tracking across lectures with automatic Lost-Loop risk detection.'],
  'peer-queue': ['Peer Mentor Action Queue', 'Council seniors & top coders claim flagged topics for 10-min Hinglish recaps.']
};

function switchView(name) {
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.view === name));
  views.forEach(v => v.classList.toggle('active', v.id === `view-${name}`));
  pageTitle.textContent = meta[name][0];
  pageSubtitle.textContent = meta[name][1];
}

navBtns.forEach(b => b.addEventListener('click', () => switchView(b.dataset.view)));

// Exit Ticket Selection
document.querySelectorAll('.pulse-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pulse-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    pulseState.selectedLevel = btn.dataset.level;
  });
});

document.getElementById('submit-pulse-btn').addEventListener('click', () => {
  if (!pulseState.selectedLevel) {
    alert('Pehle apna Concept Clarity Level select karein (Clear / Thoda Doubt / Samajh Nahi Aaya).');
    return;
  }

  const subjKey = document.getElementById('subject-select').value;
  const doubtText = document.getElementById('doubt-input').value.trim();
  const subj = pulseState.subjects[subjKey];

  subj[pulseState.selectedLevel] += 1;
  if (doubtText) {
    pulseState.doubts.unshift({
      subject: subj.name.split('—')[0].trim(),
      text: doubtText,
      time: 'Just now'
    });
  }

  const submittedBox = document.getElementById('pulse-submitted-box');
  const titleEl = document.getElementById('submitted-title');
  const descEl = document.getElementById('submitted-desc');

  if (pulseState.selectedLevel === 'clear') {
    titleEl.textContent = 'Awesome! Aapka topic crystal clear hai 🎉';
    descEl.textContent = 'Aap CodeSetu par is topic ka 3-Level Quiz try karke +50 XP earn kar sakte hain.';
  } else {
    titleEl.textContent = 'Koi baat nahi — Aapka doubt priority queue me add ho gaya hai! 🤝';
    descEl.textContent = 'Next class se pehle 10-min Hinglish Peer Recap aur CodeSetu Saathi AI link aapko mil jayega.';
  }

  document.getElementById('pulse-idle-info').classList.add('hidden');
  submittedBox.classList.remove('hidden');
  document.getElementById('doubt-input').value = '';

  renderHeatmap();
  renderDoubts();
});

document.getElementById('view-heatmap-after-btn').addEventListener('click', () => switchView('faculty-dash'));

// Heatmap Render
function renderHeatmap() {
  const grid = document.getElementById('heatmap-grid');
  grid.innerHTML = '';

  Object.entries(pulseState.subjects).forEach(([key, subj]) => {
    const total = subj.clear + subj.partial + subj.lost;
    const clearPct = Math.round((subj.clear / total) * 100);
    const isRisk = clearPct < 70;

    if (key === 'c-pointers') {
      document.getElementById('alert-pct').textContent = `${clearPct}%`;
      document.getElementById('lost-loop-banner').classList.toggle('hidden', !isRisk);
    }

    const card = document.createElement('div');
    card.className = 'heat-card';
    card.innerHTML = `
      <div class="heat-top">
        <span class="tag-pill">${isRisk ? '⚠️ Lost Loop Risk' : '✅ Healthy'}</span>
        <span class="heat-pct ${isRisk ? 'pct-risk' : 'pct-good'}">${clearPct}%</span>
      </div>
      <h3 style="font-size:16px;">${subj.name}</h3>
      <div class="bar-track">
        <div class="bar-fill" style="width:${clearPct}%; background:${isRisk ? '#f59e0b' : '#10b981'};"></div>
      </div>
      <p class="muted" style="font-size:12px;">
        😄 Clear: ${subj.clear} • 🤔 Doubt: ${subj.partial} • 😵 Lost: ${subj.lost} (Total ${total})
      </p>
    `;
    grid.appendChild(card);
  });
}

function renderDoubts() {
  const feed = document.getElementById('doubt-feed');
  feed.innerHTML = '';
  pulseState.doubts.slice(0, 6).forEach(d => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span><strong>[${d.subject}]</strong> ${d.text}</span>
      <span class="muted" style="font-size:12px; white-space:nowrap;">${d.time}</span>
    `;
    feed.appendChild(li);
  });
}

function renderMentorQueue() {
  const list = document.getElementById('mentor-list');
  list.innerHTML = '';
  pulseState.mentorSessions.forEach(item => {
    const div = document.createElement('div');
    div.className = 'mentor-item';
    div.innerHTML = `
      <div>
        <strong>${item.topic}</strong>
        <p class="muted" style="font-size:13px;">${item.studentsWaiting} students flagged • ${item.slot}</p>
      </div>
      <div>
        ${
          item.claimedBy
            ? `<span class="tag-pill" style="margin:0;">Claimed by ${item.claimedBy}</span>`
            : `<button class="btn btn-primary btn-sm" onclick="claimSession(${item.id})">Claim as Peer Mentor</button>`
        }
      </div>
    `;
    list.appendChild(div);
  });
}

window.claimSession = function (id) {
  const s = pulseState.mentorSessions.find(x => x.id === id);
  if (s) {
    s.claimedBy = 'You (Council Mentor)';
    renderMentorQueue();
  }
};

document.getElementById('trigger-recap-btn').addEventListener('click', () => {
  switchView('peer-queue');
});

renderHeatmap();
renderDoubts();
renderMentorQueue();
