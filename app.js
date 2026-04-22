// ============================================================
// CONSTANTS
// ============================================================

const INTERESTS = ['Consulting', 'Product', 'Finance', 'Startups', 'Marketing', 'Design', 'Tech'];
const SKILLS = ['Writing', 'Research', 'Excel', 'Coding', 'Design', 'Public speaking', 'Sales'];

const PATH_TEMPLATES = {
  Consulting: {
    title: 'Campus Consulting Track',
    proof: 'Publish one teardown of a local business with problem, insight, and recommendation.',
    weeks: [
      {
        outcome: 'Pick a narrow problem and map the landscape.',
        actions: ['Map 10 campus or local businesses', 'Write one 1-page business teardown', 'Ask two seniors for feedback'],
      },
      {
        outcome: 'Get feedback from real people.',
        actions: ['Present teardown to 3 people', 'Record 5 objections you heard', 'Revise with one clear insight added'],
      },
      {
        outcome: 'Publish the improved version.',
        actions: ['Polish the teardown to 2 pages', 'Post on LinkedIn or campus forum', 'Ask for 3 specific critiques'],
      },
      {
        outcome: 'Turn proof into opportunity.',
        actions: ['Write a short case study', 'Update your profile with this project', 'Send it to 5 relevant people'],
      },
    ],
  },
  Product: {
    title: 'Product Builder Track',
    proof: 'Ship a small product spec and clickable prototype for a student pain point.',
    weeks: [
      {
        outcome: 'Identify and validate a real student pain.',
        actions: ['Interview 5 students about one problem', 'Write a PRD with success metrics', 'Make a clickable prototype'],
      },
      {
        outcome: 'Test your solution with real users.',
        actions: ['Run 3 usability tests on your prototype', 'List the top 3 failure points', 'Fix the most critical flow'],
      },
      {
        outcome: 'Publish a public case study.',
        actions: ['Write a 500-word problem to solution write-up', 'Include 2–3 screenshots', 'Post it on LinkedIn or a portfolio'],
      },
      {
        outcome: 'Pitch and distribute.',
        actions: ['Pitch the idea to one product manager', 'Collect written feedback', 'Update your profile with learnings'],
      },
    ],
  },
  Finance: {
    title: 'Finance Operator Track',
    proof: 'Create one investment memo or sector map with clear reasoning.',
    weeks: [
      {
        outcome: 'Pick one sector and understand the landscape.',
        actions: ['Pick one sector and list 15 companies', 'Build a simple comparison sheet', 'Write one 700-word memo'],
      },
      {
        outcome: 'Go deeper on one company.',
        actions: ['Build a simple 3-statement model', 'Write a 1-page bear vs bull case', 'Ask a finance senior to review it'],
      },
      {
        outcome: 'Package the work.',
        actions: ['Create a 5-slide deck version', 'Record a 3-minute walkthrough', 'Share in one relevant community'],
      },
      {
        outcome: 'Turn it into proof.',
        actions: ['Write a LinkedIn post summarizing your thesis', 'Send the memo to 3 finance contacts', 'Apply to one relevant opportunity with it'],
      },
    ],
  },
  Startups: {
    title: 'Campus Startup Track',
    proof: 'Launch a tiny experiment and get 10 real user responses.',
    weeks: [
      {
        outcome: 'Choose and validate a painful student workflow.',
        actions: ['Choose one painful student workflow', 'Make a landing page or form', 'Talk to 10 likely users'],
      },
      {
        outcome: 'Build the smallest working version.',
        actions: ['Ship a Notion or Google Form MVP', 'Get 5 people to use it once', 'Write down what broke'],
      },
      {
        outcome: 'Iterate and measure.',
        actions: ['Fix the number one failure point', 'Get 10 total users', 'Track one metric for the week'],
      },
      {
        outcome: 'Publish your learnings.',
        actions: ['Write a "what I learned building this" post', 'Mention traction numbers', 'Share in one campus community'],
      },
    ],
  },
  Marketing: {
    title: 'Growth Track',
    proof: 'Run one campaign and publish the numbers.',
    weeks: [
      {
        outcome: 'Pick one campus event or page to grow.',
        actions: ['Pick one campus event or page', 'Write 3 post angles', 'Measure reach, clicks, and replies'],
      },
      {
        outcome: 'Run a small growth experiment.',
        actions: ['Post 3 pieces of content using your angles', 'Track engagement daily', 'Identify the highest-performing format'],
      },
      {
        outcome: 'Double down on what worked.',
        actions: ['Create 3 more posts in the winning format', 'Collaborate with one other creator', 'Measure week-over-week change'],
      },
      {
        outcome: 'Document and share the case study.',
        actions: ['Write up the campaign results', 'Include before and after numbers', 'Post as a portfolio piece'],
      },
    ],
  },
  Design: {
    title: 'UX Design Track',
    proof: 'Redesign one broken student workflow with before and after screens.',
    weeks: [
      {
        outcome: 'Audit one app students use weekly.',
        actions: ['Audit one app students use weekly', 'Sketch 3 improved screens', 'Test with 3 classmates'],
      },
      {
        outcome: 'Build higher-fidelity mockups.',
        actions: ['Create 5 screens in Figma', 'Run a 15-min usability test with 2 students', 'List the top 3 confusion points'],
      },
      {
        outcome: 'Finalize and document.',
        actions: ['Revise screens based on feedback', 'Write a 200-word design rationale', 'Export and prepare for portfolio'],
      },
      {
        outcome: 'Publish your work.',
        actions: ['Post the before and after on Behance or LinkedIn', 'Write a post about your process', 'DM 3 designers for feedback'],
      },
    ],
  },
  Tech: {
    title: 'Technical Builder Track',
    proof: 'Build a small tool that saves students time every week.',
    weeks: [
      {
        outcome: 'Define and scope the tool.',
        actions: ['Pick one repeated campus task', 'Build the smallest working version', 'Record a 60-second demo'],
      },
      {
        outcome: 'Get real users.',
        actions: ['Share with 5 students', 'Watch 2 people use it', 'Fix the first broken thing'],
      },
      {
        outcome: 'Polish and document.',
        actions: ['Add error handling for the main flow', 'Write a README', 'Deploy or share a working link'],
      },
      {
        outcome: 'Promote and reflect.',
        actions: ['Post about it on LinkedIn or GitHub', 'Write what you learned technically', 'Add it to your portfolio'],
      },
    ],
  },
};

const FALLBACK_TEMPLATE = {
  title: 'Generalist Operator Track',
  proof: 'Complete one visible project that proves taste, speed, and follow-through.',
  weeks: [
    { outcome: 'Create first proof.', actions: ['Pick one student problem', 'Make one useful artifact', 'Share it with 5 people'] },
    { outcome: 'Get feedback.', actions: ['Present to 3 people', 'Record objections', 'Revise based on top feedback'] },
    { outcome: 'Publish.', actions: ['Polish the artifact', 'Post publicly', 'Ask for 3 specific critiques'] },
    { outcome: 'Distribute.', actions: ['Write a case study', 'Update your profile', 'Send to 5 relevant people'] },
  ],
};

const POD_DEMO_MEMBERS = [
  { id: 'pod-1', name: 'Arjun M.', initials: 'AM' },
  { id: 'pod-2', name: 'Priya N.', initials: 'PN' },
  { id: 'pod-3', name: 'Kabir S.', initials: 'KS' },
  { id: 'pod-4', name: 'Sneha R.', initials: 'SR' },
  { id: 'pod-5', name: 'Dev P.', initials: 'DP' },
];

// ============================================================
// STATE
// ============================================================

const state = loadState();

function loadState() {
  const raw = localStorage.getItem('campus-operator-v2');
  if (raw) {
    try { return JSON.parse(raw); } catch {}
  }
  return defaultState();
}

function defaultState() {
  return {
    profile: {
      name: '',
      goal: 'internship',
      interests: ['Product', 'Startups'],
      skills: ['Writing', 'Research'],
      hours: 7,
      confidence: 'medium',
    },
    paths: [],
    chosenPathId: null,
    currentWeek: 1,
    weekGoals: {},
    checkIns: {},
    builds: [],
    streak: 0,
  };
}

function saveState() {
  localStorage.setItem('campus-operator-v2', JSON.stringify(state));
}

// ============================================================
// ELEMENT REFS
// ============================================================

const els = {
  tabs: document.querySelectorAll('.tab'),
  views: document.querySelectorAll('.view'),
  title: document.querySelector('#viewTitle'),
  intakeForm: document.querySelector('#intakeForm'),
  interestChips: document.querySelector('#interestChips'),
  skillChips: document.querySelector('#skillChips'),
  hours: document.querySelector('#hours'),
  hoursValue: document.querySelector('#hoursValue'),
  pathGrid: document.querySelector('#pathGrid'),
  weeklyPanel: document.querySelector('#weeklyPanel'),
  checkInPanel: document.querySelector('#checkInPanel'),
  podPanel: document.querySelector('#podPanel'),
  sidebarProgress: document.querySelector('#sidebarProgress'),
  sidebarMeter: document.querySelector('#sidebarMeter'),
  streakBadge: document.querySelector('#streakBadge'),
  weekStreakBadge: document.querySelector('#weekStreakBadge'),
  weekBadge: document.querySelector('#weekBadge'),
  regenerateButton: document.querySelector('#regenerateButton'),
  resetButton: document.querySelector('#resetButton'),
  buildForm: document.querySelector('#buildForm'),
  profileName: document.querySelector('#profileName'),
  profileSummary: document.querySelector('#profileSummary'),
  profileStats: document.querySelector('#profileStats'),
  profileTags: document.querySelector('#profileTags'),
  buildList: document.querySelector('#buildList'),
  buildCount: document.querySelector('#buildCount'),
  copyProfileButton: document.querySelector('#copyProfileButton'),
};

// ============================================================
// NAVIGATION
// ============================================================

const VIEW_TITLES = {
  onboarding: 'Find the next right move',
  roadmap: 'Choose a direction',
  week: 'Execute this week',
  pods: 'Your accountability pod',
  profile: 'Turn progress into proof',
};

function switchView(view) {
  els.tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.view === view));
  els.views.forEach((panel) => panel.classList.toggle('active', panel.id === view));
  els.title.textContent = VIEW_TITLES[view] || '';
}

// ============================================================
// UTILITIES
// ============================================================

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function toggle(list, item) {
  return list.includes(item) ? list.filter((e) => e !== item) : [...list, item];
}

function statusLabel(status) {
  return { done: 'Done', partial: 'Partial', not_done: 'Struggling', pending: 'Pending' }[status] || 'Pending';
}

function podMemberStatus(memberId, week) {
  const seed = memberId.charCodeAt(memberId.length - 1) * 3 + week * 7;
  const options = ['done', 'done', 'partial', 'done', 'not_done'];
  return options[seed % options.length];
}

function userInitials() {
  const name = (state.profile.name || 'You').trim();
  const parts = name.split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

// ============================================================
// PATH GENERATION
// ============================================================

function fitReason(interest) {
  const skillText = state.profile.skills.length ? state.profile.skills.join(', ') : 'your current skills';
  const confidence = {
    low: 'The plan removes ambiguity and gives you a small first win.',
    medium: 'The plan gives you enough pressure without turning into busywork.',
    high: 'The plan channels your energy into visible proof.',
  }[state.profile.confidence] || '';
  return `${interest} fits because it compounds ${skillText}. ${confidence}`;
}

function generatePaths() {
  const selected = state.profile.interests.length ? state.profile.interests : ['Product', 'Startups'];
  const top = selected.slice(0, 3);
  const intensity = state.profile.hours < 6 ? 'Light' : state.profile.hours > 12 ? 'Aggressive' : 'Focused';

  state.paths = top.map((interest, i) => {
    const base = PATH_TEMPLATES[interest] || FALLBACK_TEMPLATE;
    return {
      id: `${interest.toLowerCase()}-${Date.now()}-${i}`,
      title: base.title,
      fit: fitReason(interest),
      proof: base.proof,
      difficulty: intensity,
      weeks: base.weeks,
    };
  });

  if (!state.paths.length) {
    state.paths = [{
      id: `general-${Date.now()}`,
      ...FALLBACK_TEMPLATE,
      fit: 'You need a broad first project before specializing.',
      difficulty: 'Focused',
    }];
  }
}

// ============================================================
// WEEK MANAGEMENT
// ============================================================

function currentPath() {
  return state.paths.find((p) => p.id === state.chosenPathId);
}

function goalsForWeek(weekNum) {
  return state.weekGoals[String(weekNum)] || [];
}

function initWeekGoals(weekNum, path) {
  const weekData = path.weeks[weekNum - 1] || path.weeks[path.weeks.length - 1];
  state.weekGoals[String(weekNum)] = weekData.actions.slice(0, 3).map((title, i) => ({
    id: `w${weekNum}-g${i}`,
    title,
    completed: false,
    skipped: false,
  }));
}

function choosePath(pathId) {
  state.chosenPathId = pathId;
  state.currentWeek = 1;
  state.weekGoals = {};
  state.checkIns = {};
  state.streak = 0;

  const path = state.paths.find((p) => p.id === pathId);
  if (path) initWeekGoals(1, path);

  saveState();
  render();
  switchView('week');
}

function completedCount(weekNum) {
  return goalsForWeek(weekNum).filter((g) => g.completed && !g.skipped).length;
}

function activeCount(weekNum) {
  return goalsForWeek(weekNum).filter((g) => !g.skipped).length;
}

function submitCheckIn(status, win, blocker) {
  const week = state.currentWeek;
  state.checkIns[String(week)] = {
    status,
    win: win.trim(),
    blocker: blocker.trim(),
    submittedAt: new Date().toISOString(),
  };

  if (status === 'done' || status === 'partial') {
    state.streak += 1;
  } else {
    state.streak = 0;
  }

  const path = currentPath();
  if (path && week < 4) {
    state.currentWeek = week + 1;
    if (!state.weekGoals[String(state.currentWeek)]) {
      initWeekGoals(state.currentWeek, path);
    }
  }

  saveState();
  render();
}

// ============================================================
// RENDER — INTAKE
// ============================================================

function renderIntake() {
  document.querySelector('#name').value = state.profile.name;
  document.querySelector('#goal').value = state.profile.goal;
  document.querySelector('#confidence').value = state.profile.confidence;
  els.hours.value = state.profile.hours;
  els.hoursValue.textContent = `${state.profile.hours} hours`;

  renderChips(els.interestChips, INTERESTS, state.profile.interests, (item) => {
    state.profile.interests = toggle(state.profile.interests, item);
    saveState();
    renderIntake();
  });

  renderChips(els.skillChips, SKILLS, state.profile.skills, (item) => {
    state.profile.skills = toggle(state.profile.skills, item);
    saveState();
    renderIntake();
  });
}

function renderChips(target, items, selected, onToggle) {
  target.innerHTML = '';
  items.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip${selected.includes(item) ? ' selected' : ''}`;
    btn.textContent = item;
    btn.addEventListener('click', () => onToggle(item));
    target.appendChild(btn);
  });
}

// ============================================================
// RENDER — PATHS
// ============================================================

function renderPaths() {
  if (!state.paths.length) {
    els.pathGrid.innerHTML = '<div class="empty">Complete the intake to generate your first 2–3 paths.</div>';
    return;
  }

  els.pathGrid.innerHTML = '';
  state.paths.forEach((path) => {
    const isActive = state.chosenPathId === path.id;
    const card = document.createElement('article');
    card.className = `path-card${isActive ? ' path-card--active' : ''}`;
    card.innerHTML = `
      <span class="badge">${escapeHtml(path.difficulty)}</span>
      <h3>${escapeHtml(path.title)}</h3>
      <p>${escapeHtml(path.fit)}</p>
      <strong>Proof of work</strong>
      <p>${escapeHtml(path.proof)}</p>
      <div class="roadmap">
        ${path.weeks.map((week, i) => `
          <div class="week-row">
            <strong>Week ${i + 1}</strong>
            <span>${escapeHtml(week.outcome)}</span>
          </div>
        `).join('')}
      </div>
      <button class="primary-button" type="button">
        ${isActive ? 'Active path' : 'Choose this path'}
      </button>
    `;
    card.querySelector('button').addEventListener('click', () => choosePath(path.id));
    els.pathGrid.appendChild(card);
  });
}

// ============================================================
// RENDER — WEEK
// ============================================================

function renderWeek() {
  const path = currentPath();
  const week = state.currentWeek;
  const checkedIn = Boolean(state.checkIns[String(week)]);

  els.weekBadge.textContent = `Week ${week} of 4`;
  els.weekStreakBadge.textContent = `${state.streak} week streak`;

  if (!path) {
    els.weeklyPanel.innerHTML = '<div class="empty">Generate and choose a path first.</div>';
    els.checkInPanel.innerHTML = '';
    return;
  }

  // Track fully completed
  if (week === 4 && checkedIn) {
    els.weeklyPanel.innerHTML = `
      <div class="track-complete">
        <p class="eyebrow">Track complete</p>
        <h3>${escapeHtml(path.title)}</h3>
        <p class="track-proof">${escapeHtml(path.proof)}</p>
        <p class="muted-text">4 weeks done. Log your final proof-of-work below and copy your profile.</p>
        <button class="primary-button" id="goProfileBtn" type="button">View profile</button>
      </div>
    `;
    els.checkInPanel.innerHTML = '';
    document.querySelector('#goProfileBtn')?.addEventListener('click', () => switchView('profile'));
    return;
  }

  const weekData = path.weeks[week - 1];
  const goals = goalsForWeek(week);
  const done = completedCount(week);
  const active = activeCount(week);

  els.weeklyPanel.innerHTML = `
    <div class="week-outcome">
      <span class="label">${escapeHtml(path.title)}</span>
      <h3>${escapeHtml(weekData.outcome)}</h3>
    </div>
    <div class="goal-list">
      ${goals.map((goal) => `
        <div class="goal-row${goal.completed ? ' done' : ''}${goal.skipped ? ' skipped' : ''}">
          <input
            type="checkbox"
            data-goal="${goal.id}"
            ${goal.completed ? 'checked' : ''}
            ${goal.skipped ? 'disabled' : ''}
            aria-label="${escapeHtml(goal.title)}"
          >
          <span class="goal-text">${escapeHtml(goal.title)}</span>
          <button
            class="skip-btn"
            data-skip="${goal.id}"
            type="button"
            title="${goal.skipped ? 'Restore task' : 'Skip this task'}"
          >${goal.skipped ? 'Restore' : 'Skip'}</button>
        </div>
      `).join('')}
    </div>
    <p class="week-tally">${done} of ${active} active task${active !== 1 ? 's' : ''} done</p>
  `;

  els.weeklyPanel.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.addEventListener('change', () => {
      const goal = goals.find((g) => g.id === input.dataset.goal);
      if (goal) {
        goal.completed = input.checked;
        saveState();
        render();
      }
    });
  });

  els.weeklyPanel.querySelectorAll('.skip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goal = goals.find((g) => g.id === btn.dataset.skip);
      if (goal) {
        goal.skipped = !goal.skipped;
        if (goal.skipped) goal.completed = false;
        saveState();
        render();
      }
    });
  });

  if (!checkedIn) renderCheckIn(week, done, active);
  else els.checkInPanel.innerHTML = '';
}

function renderCheckIn(week, done, active) {
  const autoStatus = done === active && active > 0 ? 'done' : done > 0 ? 'partial' : 'not_done';

  els.checkInPanel.innerHTML = `
    <div class="checkin-panel">
      <h3>Weekly check-in</h3>
      <p class="muted-text">Submit to advance to Week ${week < 4 ? week + 1 : 4} complete. Be honest — this is for you.</p>
      <div class="status-options">
        <label class="status-option${autoStatus === 'done' ? ' selected' : ''}">
          <input type="radio" name="ciStatus" value="done" ${autoStatus === 'done' ? 'checked' : ''}>
          <span class="status-label status-done">Done — hit all tasks</span>
        </label>
        <label class="status-option${autoStatus === 'partial' ? ' selected' : ''}">
          <input type="radio" name="ciStatus" value="partial" ${autoStatus === 'partial' ? 'checked' : ''}>
          <span class="status-label status-partial">Partial — made progress</span>
        </label>
        <label class="status-option${autoStatus === 'not_done' ? ' selected' : ''}">
          <input type="radio" name="ciStatus" value="not_done" ${autoStatus === 'not_done' ? 'checked' : ''}>
          <span class="status-label status-notdone">Struggling — need reset</span>
        </label>
      </div>
      <div class="checkin-fields">
        <label>
          Win this week <span class="optional">(optional)</span>
          <input id="ciWin" placeholder="What moved forward?">
        </label>
        <label>
          Blocker <span class="optional">(optional)</span>
          <input id="ciBlocker" placeholder="What got in the way?">
        </label>
      </div>
      <button id="submitCheckIn" class="primary-button" type="button">
        ${week < 4 ? `Submit and move to Week ${week + 1}` : 'Submit and complete track'}
      </button>
    </div>
  `;

  els.checkInPanel.querySelectorAll('input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      els.checkInPanel.querySelectorAll('.status-option').forEach((opt) => {
        opt.classList.toggle('selected', opt.querySelector('input').checked);
      });
    });
  });

  document.querySelector('#submitCheckIn').addEventListener('click', () => {
    const statusInput = document.querySelector('input[name="ciStatus"]:checked');
    const status = statusInput ? statusInput.value : 'partial';
    const win = document.querySelector('#ciWin').value;
    const blocker = document.querySelector('#ciBlocker').value;
    submitCheckIn(status, win, blocker);
  });
}

// ============================================================
// RENDER — PODS
// ============================================================

function renderPods() {
  const path = currentPath();

  if (!path) {
    els.podPanel.innerHTML = '<div class="empty">Choose a path first to join an accountability pod.</div>';
    return;
  }

  const week = state.currentWeek;
  const userCheckIn = state.checkIns[String(week)];
  const userStatus = userCheckIn ? userCheckIn.status : 'pending';
  const weeksCompleted = Object.keys(state.checkIns).length;

  const memberRows = POD_DEMO_MEMBERS.map((member) => {
    const status = podMemberStatus(member.id, week);
    const memberWeeksCompleted = Math.max(0, week - 1);
    return `
      <div class="pod-member">
        <div class="pod-avatar">${escapeHtml(member.initials)}</div>
        <div class="pod-info">
          <strong>${escapeHtml(member.name)}</strong>
          <span class="muted-text">${memberWeeksCompleted} week${memberWeeksCompleted !== 1 ? 's' : ''} completed</span>
        </div>
        <span class="status-pill status-${status}">${statusLabel(status)}</span>
      </div>
    `;
  }).join('');

  const youRow = `
    <div class="pod-member pod-member--you">
      <div class="pod-avatar pod-avatar--you">${escapeHtml(userInitials())}</div>
      <div class="pod-info">
        <strong>${escapeHtml(state.profile.name || 'You')} <span class="you-tag">you</span></strong>
        <span class="muted-text">${weeksCompleted} week${weeksCompleted !== 1 ? 's' : ''} completed</span>
      </div>
      <span class="status-pill status-${userStatus}">${statusLabel(userStatus)}</span>
    </div>
  `;

  const checkInState = userCheckIn
    ? `<div class="pod-checkin-done">
        <p class="status-done-text">Week ${week} checked in as <strong>${statusLabel(userStatus)}</strong></p>
        ${userCheckIn.win ? `<p class="muted-text">Win: ${escapeHtml(userCheckIn.win)}</p>` : ''}
        ${userCheckIn.blocker ? `<p class="muted-text">Blocker: ${escapeHtml(userCheckIn.blocker)}</p>` : ''}
       </div>`
    : `<div class="pod-nudge">
        <p>You haven't checked in for Week ${week} yet. Your pod is waiting.</p>
        <button class="primary-button" id="podGoWeekBtn" type="button">Go to weekly check-in</button>
       </div>`;

  els.podPanel.innerHTML = `
    <div class="pod-header">
      <p class="eyebrow">Pod — Week ${week} of 4</p>
      <h2>Your accountability group</h2>
      <p class="muted-text">Check in weekly so your pod can see your progress. No chat. Just accountability.</p>
    </div>
    <div class="pod-list">
      ${youRow}
      ${memberRows}
    </div>
    ${checkInState}
  `;

  document.querySelector('#podGoWeekBtn')?.addEventListener('click', () => switchView('week'));
}

// ============================================================
// RENDER — PROGRESS (SIDEBAR)
// ============================================================

function renderProgress() {
  const week = state.currentWeek;
  const done = completedCount(week);
  const active = activeCount(week) || 3;
  els.sidebarProgress.textContent = `${done} of ${active} done`;
  els.sidebarMeter.style.width = `${Math.round((done / active) * 100)}%`;
  els.streakBadge.textContent = `${state.streak} week streak`;
}

// ============================================================
// RENDER — PROFILE
// ============================================================

function renderProfile() {
  const path = currentPath();
  const name = state.profile.name || 'Student Operator';
  const weeksCompleted = Object.keys(state.checkIns).length;
  const totalTasks = Object.values(state.weekGoals).flat().filter((g) => g.completed).length;

  els.profileName.textContent = name;
  els.profileSummary.textContent = path
    ? `${name} is on the ${path.title} — Week ${state.currentWeek} of 4.`
    : 'Generate a roadmap to create your profile.';

  els.profileStats.innerHTML = path ? `
    <div class="stat-row">
      <span class="stat"><strong>${weeksCompleted}</strong> weeks done</span>
      <span class="stat"><strong>${totalTasks}</strong> tasks completed</span>
      <span class="stat"><strong>${state.streak}</strong> week streak</span>
    </div>
  ` : '';

  els.profileTags.innerHTML = '';
  [...state.profile.interests, ...state.profile.skills].slice(0, 8).forEach((tag) => {
    const el = document.createElement('span');
    el.className = 'tag';
    el.textContent = tag;
    els.profileTags.appendChild(el);
  });

  els.buildCount.textContent = `${state.builds.length} ${state.builds.length === 1 ? 'entry' : 'entries'}`;
  els.buildList.innerHTML = state.builds.length
    ? ''
    : '<div class="empty">No proof logged yet. Complete one action and add it here.</div>';

  state.builds.forEach((build) => {
    const item = document.createElement('article');
    item.className = 'build-item';
    item.innerHTML = `
      <h3>${escapeHtml(build.title)}</h3>
      <p>${escapeHtml(build.note || 'Progress logged.')}</p>
      ${build.link ? `<a class="build-link" href="${escapeHtml(build.link)}" target="_blank" rel="noreferrer">${escapeHtml(build.link)}</a>` : ''}
      <span class="build-date">${new Date(build.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
    `;
    els.buildList.appendChild(item);
  });
}

// ============================================================
// RENDER — ALL
// ============================================================

function render() {
  renderIntake();
  renderPaths();
  renderWeek();
  renderProgress();
  renderProfile();
  renderPods();
}

// ============================================================
// EVENT LISTENERS
// ============================================================

els.tabs.forEach((tab) => {
  tab.addEventListener('click', () => switchView(tab.dataset.view));
});

els.hours.addEventListener('input', () => {
  state.profile.hours = Number(els.hours.value);
  els.hoursValue.textContent = `${state.profile.hours} hours`;
  saveState();
});

els.intakeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  state.profile.name = document.querySelector('#name').value.trim();
  state.profile.goal = document.querySelector('#goal').value;
  state.profile.confidence = document.querySelector('#confidence').value;
  generatePaths();
  state.chosenPathId = null;
  state.currentWeek = 1;
  state.weekGoals = {};
  state.checkIns = {};
  saveState();
  render();
  switchView('roadmap');
});

els.regenerateButton.addEventListener('click', () => {
  generatePaths();
  state.chosenPathId = null;
  state.currentWeek = 1;
  state.weekGoals = {};
  state.checkIns = {};
  saveState();
  render();
});

els.resetButton.addEventListener('click', () => {
  if (confirm('Reset all progress? This cannot be undone.')) {
    localStorage.removeItem('campus-operator-v2');
    window.location.reload();
  }
});

els.buildForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = document.querySelector('#buildTitle').value.trim();
  const link = document.querySelector('#buildLink').value.trim();
  const note = document.querySelector('#buildNote').value.trim();
  if (!title) return;

  state.builds.unshift({ title, link, note, createdAt: new Date().toISOString() });
  document.querySelector('#buildTitle').value = '';
  document.querySelector('#buildLink').value = '';
  document.querySelector('#buildNote').value = '';
  saveState();
  render();
  switchView('profile');
});

els.copyProfileButton.addEventListener('click', async () => {
  const path = currentPath();
  const weeksCompleted = Object.keys(state.checkIns).length;
  const totalTasks = Object.values(state.weekGoals).flat().filter((g) => g.completed).length;
  const lines = [
    state.profile.name || 'Student Operator',
    path ? `Track: ${path.title}` : '',
    `Week ${state.currentWeek} of 4 · ${weeksCompleted} weeks completed · ${totalTasks} tasks done`,
    state.builds.length ? '\nProof of work:' : '',
    ...state.builds.map((b) => `- ${b.title}${b.link ? ` (${b.link})` : ''}`),
  ].filter(Boolean).join('\n');

  await navigator.clipboard.writeText(lines);
  els.copyProfileButton.textContent = 'Copied';
  setTimeout(() => { els.copyProfileButton.textContent = 'Copy profile text'; }, 1400);
});

// ============================================================
// INIT
// ============================================================

render();
