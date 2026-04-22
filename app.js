const interests = ['Consulting', 'Product', 'Finance', 'Startups', 'Marketing', 'Design', 'Tech'];
const skills = ['Writing', 'Research', 'Excel', 'Coding', 'Design', 'Public speaking', 'Sales'];

const templates = {
  Consulting: {
    title: 'Campus Consulting Track',
    proof: 'Publish one teardown of a local business with problem, insight, and recommendation.',
    actions: ['Map 10 campus or local businesses', 'Write one 1-page business teardown', 'Ask two seniors for feedback'],
  },
  Product: {
    title: 'Product Builder Track',
    proof: 'Ship a small product spec and clickable prototype for a student pain point.',
    actions: ['Interview 5 students about one problem', 'Write a PRD with success metrics', 'Make a clickable prototype'],
  },
  Finance: {
    title: 'Finance Operator Track',
    proof: 'Create one investment memo or sector map with clear reasoning.',
    actions: ['Pick one sector and list 15 companies', 'Build a simple comparison sheet', 'Write one 700-word memo'],
  },
  Startups: {
    title: 'Campus Startup Track',
    proof: 'Launch a tiny experiment and get 10 real user responses.',
    actions: ['Choose one painful student workflow', 'Make a landing page or form', 'Talk to 10 likely users'],
  },
  Marketing: {
    title: 'Growth Track',
    proof: 'Run one campaign and publish the numbers.',
    actions: ['Pick one campus event or page', 'Write 3 post angles', 'Measure reach, clicks, and replies'],
  },
  Design: {
    title: 'UX Design Track',
    proof: 'Redesign one broken student workflow with before and after screens.',
    actions: ['Audit one app students use weekly', 'Sketch 3 improved screens', 'Test with 3 classmates'],
  },
  Tech: {
    title: 'Technical Builder Track',
    proof: 'Build a small tool that saves students time every week.',
    actions: ['Pick one repeated campus task', 'Build the smallest working version', 'Record a 60-second demo'],
  },
};

const fallback = {
  title: 'Generalist Operator Track',
  proof: 'Complete one visible project that proves taste, speed, and follow-through.',
  actions: ['Pick one student problem', 'Make one useful artifact', 'Share it with 5 people'],
};

const state = loadState();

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
  sidebarProgress: document.querySelector('#sidebarProgress'),
  sidebarMeter: document.querySelector('#sidebarMeter'),
  streakBadge: document.querySelector('#streakBadge'),
  regenerateButton: document.querySelector('#regenerateButton'),
  resetButton: document.querySelector('#resetButton'),
  buildForm: document.querySelector('#buildForm'),
  profileName: document.querySelector('#profileName'),
  profileSummary: document.querySelector('#profileSummary'),
  profileTags: document.querySelector('#profileTags'),
  buildList: document.querySelector('#buildList'),
  buildCount: document.querySelector('#buildCount'),
  copyProfileButton: document.querySelector('#copyProfileButton'),
};

const titles = {
  onboarding: 'Find the next right move',
  roadmap: 'Choose a direction',
  week: 'Execute this week',
  profile: 'Turn progress into proof',
};

function loadState() {
  const saved = localStorage.getItem('campus-operator-state');
  if (saved) return JSON.parse(saved);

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
    goals: [],
    builds: [],
    streak: 0,
  };
}

function saveState() {
  localStorage.setItem('campus-operator-state', JSON.stringify(state));
}

function renderChips(target, items, selected, onToggle) {
  target.innerHTML = '';
  items.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `chip ${selected.includes(item) ? 'selected' : ''}`;
    button.textContent = item;
    button.addEventListener('click', () => onToggle(item));
    target.appendChild(button);
  });
}

function toggle(list, item) {
  if (list.includes(item)) return list.filter((entry) => entry !== item);
  return [...list, item];
}

function generatePaths() {
  const selected = state.profile.interests.length ? state.profile.interests : ['Product', 'Startups'];
  const top = selected.slice(0, 3);

  state.paths = top.map((interest, index) => {
    const base = templates[interest] || fallback;
    const weekOneActions = base.actions.slice(0, 3);
    const intensity = state.profile.hours < 6 ? 'Light' : state.profile.hours > 12 ? 'Aggressive' : 'Focused';

    return {
      id: `${interest.toLowerCase()}-${Date.now()}-${index}`,
      title: base.title,
      fit: fitReason(interest),
      proof: base.proof,
      difficulty: intensity,
      weeks: [
        {
          outcome: 'Pick a narrow problem and create first proof.',
          actions: weekOneActions,
        },
        {
          outcome: 'Get feedback from real people.',
          actions: ['Talk to 5 students or seniors', 'Record objections', 'Revise your artifact'],
        },
        {
          outcome: 'Publish the improved version.',
          actions: ['Polish the artifact', 'Post it publicly', 'Ask for 3 specific critiques'],
        },
        {
          outcome: 'Turn proof into opportunity.',
          actions: ['Write a short case study', 'Update your profile', 'Send it to 5 relevant people'],
        },
      ],
    };
  });

  if (!state.paths.length) {
    state.paths = [{
      id: `general-${Date.now()}`,
      title: fallback.title,
      fit: 'You need a broad first project before specializing.',
      proof: fallback.proof,
      difficulty: 'Focused',
      weeks: [{ outcome: 'Create first proof.', actions: fallback.actions }],
    }];
  }
}

function fitReason(interest) {
  const skillText = state.profile.skills.length ? state.profile.skills.join(', ') : 'your current skills';
  const confidence = {
    low: 'The plan removes ambiguity and gives you a small first win.',
    medium: 'The plan gives you enough pressure without turning into busywork.',
    high: 'The plan channels your energy into visible proof.',
  }[state.profile.confidence];

  return `${interest} fits because it compounds ${skillText}. ${confidence}`;
}

function choosePath(pathId) {
  state.chosenPathId = pathId;
  const path = state.paths.find((item) => item.id === pathId);
  state.goals = (path?.weeks[0]?.actions || []).slice(0, 3).map((title, index) => ({
    id: `${pathId}-goal-${index}`,
    title,
    completed: false,
  }));
  state.streak = 0;
  saveState();
  render();
  switchView('week');
}

function currentPath() {
  return state.paths.find((path) => path.id === state.chosenPathId);
}

function completedGoals() {
  return state.goals.filter((goal) => goal.completed).length;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderPaths() {
  if (!state.paths.length) {
    els.pathGrid.innerHTML = '<div class="empty">Complete the intake to generate your first 2-3 paths.</div>';
    return;
  }

  els.pathGrid.innerHTML = '';
  state.paths.forEach((path) => {
    const card = document.createElement('article');
    card.className = 'path-card';
    card.innerHTML = `
      <span class="badge">${path.difficulty}</span>
      <h3>${escapeHtml(path.title)}</h3>
      <p>${escapeHtml(path.fit)}</p>
      <strong>Best proof-of-work</strong>
      <p>${escapeHtml(path.proof)}</p>
      <div class="roadmap">
        ${path.weeks.map((week, index) => `
          <div class="week-row">
            <strong>Week ${index + 1}</strong>
            <span>${escapeHtml(week.outcome)}</span>
          </div>
        `).join('')}
      </div>
      <button class="primary-button" type="button">${state.chosenPathId === path.id ? 'Selected' : 'Choose this path'}</button>
    `;
    card.querySelector('button').addEventListener('click', () => choosePath(path.id));
    els.pathGrid.appendChild(card);
  });
}

function renderWeek() {
  const path = currentPath();
  if (!path) {
    els.weeklyPanel.innerHTML = '<div class="empty">Generate and choose a path first.</div>';
    return;
  }

  if (!state.goals.length) {
    state.goals = path.weeks[0].actions.slice(0, 3).map((title, index) => ({
      id: `${path.id}-goal-${index}`,
      title,
      completed: false,
    }));
  }

  els.weeklyPanel.innerHTML = `
    <span class="label">${escapeHtml(path.title)}</span>
    <h3>${escapeHtml(path.weeks[0].outcome)}</h3>
    ${state.goals.map((goal) => `
      <label class="goal-row ${goal.completed ? 'done' : ''}">
        <input type="checkbox" data-goal="${goal.id}" ${goal.completed ? 'checked' : ''}>
        <span>${escapeHtml(goal.title)}</span>
      </label>
    `).join('')}
  `;

  els.weeklyPanel.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.addEventListener('change', () => {
      const goal = state.goals.find((item) => item.id === input.dataset.goal);
      goal.completed = input.checked;
      state.streak = completedGoals() === 3 ? Math.max(state.streak, 1) : 0;
      saveState();
      render();
    });
  });
}

function renderProgress() {
  const done = completedGoals();
  els.sidebarProgress.textContent = `${done} of ${state.goals.length || 3} done`;
  els.sidebarMeter.style.width = `${Math.round((done / 3) * 100)}%`;
  els.streakBadge.textContent = `${state.streak} week streak`;
}

function renderProfile() {
  const path = currentPath();
  const name = state.profile.name || 'Student Operator';
  els.profileName.textContent = name;
  els.profileSummary.textContent = path
    ? `${name} is following the ${path.title}, focused on ${path.proof.toLowerCase()}`
    : 'Generate a roadmap to create your profile.';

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
      ${build.link ? `<p><a href="${escapeHtml(build.link)}" target="_blank" rel="noreferrer">${escapeHtml(build.link)}</a></p>` : ''}
    `;
    els.buildList.appendChild(item);
  });
}

function renderIntake() {
  document.querySelector('#name').value = state.profile.name;
  document.querySelector('#goal').value = state.profile.goal;
  document.querySelector('#confidence').value = state.profile.confidence;
  els.hours.value = state.profile.hours;
  els.hoursValue.textContent = `${state.profile.hours} hours`;

  renderChips(els.interestChips, interests, state.profile.interests, (item) => {
    state.profile.interests = toggle(state.profile.interests, item);
    saveState();
    renderIntake();
  });

  renderChips(els.skillChips, skills, state.profile.skills, (item) => {
    state.profile.skills = toggle(state.profile.skills, item);
    saveState();
    renderIntake();
  });
}

function render() {
  renderIntake();
  renderPaths();
  renderWeek();
  renderProgress();
  renderProfile();
}

function switchView(view) {
  els.tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.view === view));
  els.views.forEach((panel) => panel.classList.toggle('active', panel.id === view));
  els.title.textContent = titles[view];
}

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
  state.goals = [];
  saveState();
  render();
  switchView('roadmap');
});

els.regenerateButton.addEventListener('click', () => {
  generatePaths();
  state.chosenPathId = null;
  state.goals = [];
  saveState();
  render();
});

els.resetButton.addEventListener('click', () => {
  localStorage.removeItem('campus-operator-state');
  window.location.reload();
});

els.buildForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = document.querySelector('#buildTitle').value.trim();
  const link = document.querySelector('#buildLink').value.trim();
  const note = document.querySelector('#buildNote').value.trim();
  if (!title) return;

  state.builds.unshift({
    title,
    link,
    note,
    createdAt: new Date().toISOString(),
  });

  document.querySelector('#buildTitle').value = '';
  document.querySelector('#buildLink').value = '';
  document.querySelector('#buildNote').value = '';
  saveState();
  render();
  switchView('profile');
});

els.copyProfileButton.addEventListener('click', async () => {
  const path = currentPath();
  const text = `${state.profile.name || 'Student Operator'}\n${path?.title || 'Campus Operator'}\n${state.builds.map((build) => `- ${build.title}`).join('\n')}`;
  await navigator.clipboard.writeText(text);
  els.copyProfileButton.textContent = 'Copied';
  setTimeout(() => {
    els.copyProfileButton.textContent = 'Copy profile text';
  }, 1200);
});

render();
