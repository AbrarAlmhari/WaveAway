// Stress check: a full page with 10 questions, scored 0-4 each (0-40 in total).
// The first-visit flow (onboarding.js) decides when to offer it; it can also be opened
// from the sidebar, the More page and Settings (#stress-check).
// Saved keys: stressTestCompleted, stressScore, stressCategory.
(function () {
  const questions = [
    {
      question: "How often have you felt overwhelmed by your responsibilities in the past week?",
      options: [
        { text: "Never", value: 0 },
        { text: "Rarely", value: 1 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 3 },
        { text: "Very often", value: 4 }
      ]
    },
    {
      question: "How difficult has it been to relax or unwind at the end of the day?",
      options: [
        { text: "Not difficult at all", value: 0 },
        { text: "Slightly difficult", value: 1 },
        { text: "Moderately difficult", value: 2 },
        { text: "Very difficult", value: 3 },
        { text: "Extremely difficult", value: 4 }
      ]
    },
    {
      question: "How often have you felt irritable or short-tempered recently?",
      options: [
        { text: "Never", value: 0 },
        { text: "Rarely", value: 1 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 3 },
        { text: "Very often", value: 4 }
      ]
    },
    {
      question: "How would you rate your quality of sleep in the past week?",
      options: [
        { text: "Excellent", value: 0 },
        { text: "Good", value: 1 },
        { text: "Fair", value: 2 },
        { text: "Poor", value: 3 },
        { text: "Very poor", value: 4 }
      ]
    },
    {
      question: "How often have you had difficulty concentrating on tasks?",
      options: [
        { text: "Never", value: 0 },
        { text: "Rarely", value: 1 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 3 },
        { text: "Very often", value: 4 }
      ]
    },
    {
      question: "How frequently have you experienced physical symptoms of stress (headaches, muscle tension, etc.)?",
      options: [
        { text: "Never", value: 0 },
        { text: "Rarely", value: 1 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 3 },
        { text: "Very often", value: 4 }
      ]
    },
    {
      question: "How often have you felt unable to cope with all the things you needed to do?",
      options: [
        { text: "Never", value: 0 },
        { text: "Rarely", value: 1 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 3 },
        { text: "Very often", value: 4 }
      ]
    },
    {
      question: "How difficult has it been to find time for yourself to relax or do things you enjoy?",
      options: [
        { text: "Not difficult at all", value: 0 },
        { text: "Slightly difficult", value: 1 },
        { text: "Moderately difficult", value: 2 },
        { text: "Very difficult", value: 3 },
        { text: "Extremely difficult", value: 4 }
      ]
    },
    {
      question: "How often have you felt anxious or worried about the future?",
      options: [
        { text: "Never", value: 0 },
        { text: "Rarely", value: 1 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 3 },
        { text: "Very often", value: 4 }
      ]
    },
    {
      question: "How would you rate your overall stress level at this moment?",
      options: [
        { text: "Very low", value: 0 },
        { text: "Low", value: 1 },
        { text: "Moderate", value: 2 },
        { text: "High", value: 3 },
        { text: "Very high", value: 4 }
      ]
    }
  ];

  // Stress level categories
  const stressCategories = [
    {
      range: [0, 10],
      title: "Minimal Stress",
      description: "You're managing stress well right now. Keep up the good work!",
      affirmation: "I am calm like the gentle waves, peaceful and in control of my thoughts and feelings.",
      recommendations: [
        "Mood Tracker to maintain awareness of your emotional state",
        "Relaxing Audio to enhance your peaceful state",
        "Mini Bubble Game for brief moments of fun",
        "Journaling to reflect on your positive experiences"
      ]
    },
    {
      range: [11, 20],
      title: "Mild Stress",
      description: "You're experiencing some stress but handling it relatively well.",
      affirmation: "I release tension with each breath, like waves washing away footprints on the shore.",
      recommendations: [
        "Breathing Exercises to maintain your calm",
        "Quran Reading/Listening for spiritual comfort",
        "Relaxing Audio to help you unwind",
        "Journaling to express your thoughts"
      ]
    },
    {
      range: [21, 30],
      title: "Moderate Stress",
      description: "Your stress levels are elevated. It's a good time to focus on self-care.",
      affirmation: "I am stronger than the current of stress. Like the ocean, I adapt and find my balance.",
      recommendations: [
        { text: "Breathing Exercises to reduce your stress", highlight: true },
        "Mood Tracker to monitor your emotional patterns",
        "Relaxing Audio to calm your mind",
        "Mini Bubble Game for stress relief",
        "Journaling to process your feelings"
      ]
    },
    {
      range: [31, 40],
      title: "High Stress",
      description: "You're experiencing significant stress. It's important to take active steps to manage it.",
      affirmation: "Even in stormy seas, I can find moments of calm. I have the power to navigate through difficult times.",
      recommendations: [
        { text: "Venting Chatbot to express your feelings", highlight: true },
        { text: "Breathing Exercises for immediate relief", highlight: true },
        "Quran Reading/Listening for spiritual guidance",
        "Relaxing Audio to soothe your mind",
        "Journaling to release your thoughts"
      ]
    }
  ];

  // Which page each recommendation opens
  const FEATURE_VIEWS = [
    [/mood tracker/i, 'mood-tracker'],
    [/relaxing audio/i, 'audio-player'],
    [/bubble game/i, 'bubble-game'],
    [/journal/i, 'journal'],
    [/breathing/i, 'breathe'],
    [/quran/i, 'quran'],
    [/chatbot/i, 'chat'],
  ];

  // Answer lines: flat for the first answer, rougher for each one after
  const LINES = [
    'M8 40H192',
    'M8.00 34.00C24.75 34.00 37.25 46.00 54.00 46.00C70.75 46.00 83.25 34.00 100.00 34.00C116.75 34.00 129.25 46.00 146.00 46.00C162.75 46.00 175.25 34.00 192.00 34.00',
    'M8.00 27.00C24.75 27.00 37.25 53.00 54.00 53.00C70.75 53.00 83.25 27.00 100.00 27.00C116.75 27.00 129.25 53.00 146.00 53.00C162.75 53.00 175.25 27.00 192.00 27.00',
    'M8.00 20.00C19.17 20.00 27.50 60.00 38.67 60.00C49.84 60.00 58.16 20.00 69.33 20.00C80.50 20.00 88.83 60.00 100.00 60.00C111.17 60.00 119.50 20.00 130.67 20.00C141.84 20.00 150.16 60.00 161.33 60.00C172.50 60.00 180.83 20.00 192.00 20.00',
    'M8.00 12.00C16.38 12.00 22.62 68.00 31.00 68.00C39.38 68.00 45.62 12.00 54.00 12.00C62.38 12.00 68.62 68.00 77.00 68.00C85.38 68.00 91.62 12.00 100.00 12.00C108.38 12.00 114.62 68.00 123.00 68.00C131.38 68.00 137.62 12.00 146.00 12.00C154.38 12.00 160.62 68.00 169.00 68.00C177.38 68.00 183.62 12.00 192.00 12.00',
  ];

  const MAX_SCORE = questions.length * 4;
  let currentQuestionIndex = 0;
  let answers = Array(questions.length).fill(null);
  let root = null;

  function lineSvg(level) {
    return `<svg class="stress-line" viewBox="0 0 200 80" aria-hidden="true"><path d="${LINES[level]}"/></svg>`;
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function header(withSkip) {
    const head = el('div', 'stress-top');
    head.innerHTML = '<svg class="logo" role="img" aria-label="WaveAway"><use href="assets/brand/waveaway-logo.svg#logo"/></svg>';
    if (withSkip) {
      const skip = el('button', 'link-btn stress-skip', 'Skip test');
      skip.type = 'button';
      skip.addEventListener('click', skipTest);
      head.appendChild(skip);
    }
    return head;
  }

  function focusHeading() {
    const h = root.querySelector('h1');
    if (h) h.focus({ preventScroll: true });
  }

  /* ---------- Questions ---------- */

  function loadQuestion(index) {
    const q = questions[index];
    root.innerHTML = '';
    const inner = el('div', 'stress-inner');

    const top = el('div', 'stress-head');
    top.appendChild(header(true));
    const progress = el('div', 'stress-progress');
    const count = el('p', 'stress-count', `Question ${index + 1} of ${questions.length}`);
    count.id = 'stress-count';
    const bar = el('div', 'stress-bar');
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-labelledby', 'stress-count');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', String(questions.length));
    bar.setAttribute('aria-valuenow', String(index + 1));
    const fill = el('span');
    fill.style.width = `${((index + 1) / questions.length) * 100}%`;
    bar.appendChild(fill);
    progress.append(count, bar);
    top.appendChild(progress);

    const title = el('h1', 'stress-question', q.question);
    title.id = 'stress-question';
    title.tabIndex = -1;

    const group = el('div', 'stress-answers');
    group.setAttribute('role', 'radiogroup');
    group.setAttribute('aria-labelledby', 'stress-question');
    q.options.forEach((option, optionIndex) => {
      const btn = el('button', 'stress-answer');
      btn.type = 'button';
      btn.setAttribute('role', 'radio');
      const selected = answers[index] === optionIndex;
      btn.setAttribute('aria-checked', String(selected));
      // One tab stop for the group; arrow keys move between answers
      btn.tabIndex = selected || (answers[index] === null && optionIndex === 0) ? 0 : -1;
      btn.innerHTML = lineSvg(optionIndex);
      btn.appendChild(el('span', '', option.text));
      btn.addEventListener('click', () => selectAnswer(index, optionIndex));
      group.appendChild(btn);
    });
    group.addEventListener('keydown', (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      const buttons = [...group.querySelectorAll('.stress-answer')];
      const from = buttons.indexOf(document.activeElement);
      const to = (Math.max(0, from) + keys[e.key] + buttons.length) % buttons.length;
      selectAnswer(index, to);
      buttons[to].focus();
    });

    const actions = el('div', 'stress-actions');
    const prev = el('button', 'btn btn-outline', 'Previous');
    prev.type = 'button';
    prev.disabled = index === 0;
    prev.addEventListener('click', goToPreviousQuestion);
    const last = index === questions.length - 1;
    const next = el('button', 'btn btn-primary stress-next', last ? 'See results' : 'Next');
    next.type = 'button';
    next.id = 'stress-test-next';
    // The last question needs an answer before the results
    next.disabled = last && answers[index] === null;
    next.addEventListener('click', goToNextQuestion);
    actions.append(prev, next);

    inner.append(top, title, group, actions);
    root.appendChild(inner);
  }

  function selectAnswer(questionIndex, optionIndex) {
    answers[questionIndex] = optionIndex;
    root.querySelectorAll('.stress-answer').forEach((btn, i) => {
      btn.setAttribute('aria-checked', String(i === optionIndex));
      btn.tabIndex = i === optionIndex ? 0 : -1;
    });
    if (questionIndex === questions.length - 1) root.querySelector('#stress-test-next').disabled = false;
  }

  function goToPreviousQuestion() {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      loadQuestion(currentQuestionIndex);
      focusHeading();
    }
  }

  function goToNextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
      currentQuestionIndex++;
      loadQuestion(currentQuestionIndex);
      focusHeading();
    } else {
      showResults();
    }
  }

  /* ---------- Results ---------- */

  function calculateStressScore() {
    let score = 0;
    answers.forEach((answerIndex, questionIndex) => {
      if (answerIndex !== null) score += questions[questionIndex].options[answerIndex].value;
    });
    return score;
  }

  function getStressCategory(score) {
    for (const category of stressCategories) {
      if (score >= category.range[0] && score <= category.range[1]) return category;
    }
    return stressCategories[stressCategories.length - 1];
  }

  function showResults() {
    const score = calculateStressScore();
    const category = getStressCategory(score);

    localStorage.setItem('stressTestCompleted', 'true');
    localStorage.setItem('stressScore', score);
    localStorage.setItem('stressCategory', category.title);

    root.innerHTML = '';
    const inner = el('div', 'stress-inner stress-results');
    const top = el('div', 'stress-head');
    top.appendChild(header(false));

    const intro = el('div', 'stress-result-head');
    intro.appendChild(el('p', 'stress-count', 'Your result'));
    const title = el('h1', 'stress-question', category.title);
    title.tabIndex = -1;
    intro.appendChild(title);
    intro.appendChild(el('p', 'stress-desc', category.description));

    const grid = el('div', 'stress-result-grid');

    const left = el('div', 'stress-result-main');
    const scoreCard = el('div', 'stress-score-card');
    scoreCard.innerHTML = lineSvg(Math.round((score / MAX_SCORE) * 4));
    const scoreText = el('p', 'stress-score');
    scoreText.append('Your stress level: ');
    scoreText.appendChild(el('strong', '', `${score}/${MAX_SCORE}`));
    const meter = el('div', 'stress-bar stress-meter');
    meter.setAttribute('role', 'meter');
    meter.setAttribute('aria-label', 'Stress level');
    meter.setAttribute('aria-valuemin', '0');
    meter.setAttribute('aria-valuemax', String(MAX_SCORE));
    meter.setAttribute('aria-valuenow', String(score));
    const fill = el('span');
    fill.style.width = `${(score / MAX_SCORE) * 100}%`;
    meter.appendChild(fill);
    scoreCard.append(scoreText, meter);
    const affirmation = el('blockquote', 'stress-affirmation', category.affirmation);
    left.append(scoreCard, affirmation);

    const right = el('section', 'stress-recs');
    right.setAttribute('aria-labelledby', 'stress-recs-title');
    const recTitle = el('h2', 'section-title', 'Recommended WaveAway features');
    recTitle.id = 'stress-recs-title';
    const list = el('ul', 'link-list stress-rec-list');
    category.recommendations.forEach((rec) => {
      const text = typeof rec === 'object' ? rec.text : rec;
      const view = (FEATURE_VIEWS.find(([re]) => re.test(text)) || [])[1];
      const li = el('li');
      const link = el('a');
      link.href = view ? `#${view}` : '#mood-tracker';
      const label = el('span', 'link-text');
      label.appendChild(el('span', 'link-title', text));
      if (typeof rec === 'object' && rec.highlight) {
        li.classList.add('highlight');
        label.appendChild(el('span', 'link-sub', 'Try this first'));
      }
      link.appendChild(label);
      link.insertAdjacentHTML('beforeend', '<svg class="chev" aria-hidden="true"><use href="assets/icons.svg#i-chevron-right"/></svg>');
      li.appendChild(link);
      list.appendChild(li);
    });
    right.append(recTitle, list);
    grid.append(left, right);

    const actions = el('div', 'stress-actions');
    const retake = el('button', 'btn btn-outline', 'Retake test');
    retake.type = 'button';
    retake.addEventListener('click', restartTest);
    const finish = el('button', 'btn btn-primary stress-next', 'Continue to WaveAway');
    finish.type = 'button';
    finish.addEventListener('click', finishTest);
    actions.append(retake, finish);

    inner.append(top, intro, grid, actions);
    root.appendChild(inner);
    root.scrollTop = 0;
    focusHeading();
  }

  /* ---------- Open, leave ---------- */

  function restartTest() {
    currentQuestionIndex = 0;
    answers = Array(questions.length).fill(null);
    loadQuestion(0);
    root.scrollTop = 0;
    focusHeading();
  }

  function skipTest() {
    localStorage.setItem('stressTestCompleted', 'true');
    leave();
  }

  function finishTest() { leave(); }

  function leave() {
    if (window.WaveAway && window.WaveAway.goBack) window.WaveAway.goBack();
    else hideStressTest();
  }

  // Called by the router when #stress-check opens
  function showStressTest() {
    root = document.getElementById('stress-check');
    if (!root) return;
    const app = document.querySelector('.app');
    if (app) { app.inert = true; app.setAttribute('aria-hidden', 'true'); }
    document.documentElement.classList.add('stress-open');
    root.hidden = false;
    restartTest();
  }

  // Called by the router when the user leaves #stress-check
  function hideStressTest() {
    const section = document.getElementById('stress-check');
    if (section) { section.hidden = true; section.innerHTML = ''; }
    const app = document.querySelector('.app');
    if (app) { app.inert = false; app.removeAttribute('aria-hidden'); }
    document.documentElement.classList.remove('stress-open');
  }

  // Offered once after the tour: only if it was never taken or skipped
  function maybeShowStressTest() {
    if (localStorage.getItem('stressTestCompleted')) return;
    if (window.WaveAway && window.WaveAway.switchTab) window.WaveAway.switchTab('stress-check');
  }

  function retakeStressTest() {
    localStorage.removeItem('stressTestCompleted');
    if (window.WaveAway && window.WaveAway.switchTab) window.WaveAway.switchTab('stress-check');
  }

  window.showStressTest = showStressTest;
  window.hideStressTest = hideStressTest;
  window.retakeStressTest = retakeStressTest;
  window.maybeShowStressTest = maybeShowStressTest;
})();
