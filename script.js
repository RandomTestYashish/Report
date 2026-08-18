/* ============================================================
   Gen Z Life Survey — vanilla JS, no dependencies.
   ============================================================ */
(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. SURVEY CONTENT
     Sections: About You · Apps You Use · Tracking Behaviour ·
               Your Management Style · Future Behaviour
     ---------------------------------------------------------- */
  var QUESTIONS = [
    /* ---------- ABOUT YOU ---------- */
    {
      id: 'age', section: 'About You', type: 'single',
      title: 'How old are you?',
      options: ['16–18', '19–21', '22–24', '25–28']
    },
    {
      id: 'situation', section: 'About You', type: 'single',
      title: 'What best describes you right now?',
      options: ['Student', 'Working professional', 'Studying and working', 'Freelancer or creator', 'Between things right now']
    },
    {
      id: 'apps_weekly', section: 'About You', type: 'multi', max: 5,
      title: 'Which of these do you open most in a typical week?',
      help: 'Pick up to five.',
      options: ['Instagram', 'WhatsApp', 'YouTube', 'Spotify', 'Notes app', 'Google Calendar', 'Reddit', 'Snapchat', 'LinkedIn', 'Pinterest']
    },

    /* ---------- APPS YOU USE ---------- */
    {
      id: 'uses_app', section: 'Apps You Use', type: 'single',
      title: 'Do you use any app to manage your day-to-day life?',
      options: ['Yes, regularly', 'Sometimes', 'Tried before, not anymore', 'Never have']
    },
    {
      id: 'tools', section: 'Apps You Use', type: 'multi',
      title: 'What do you actually use to keep track of things?',
      help: 'Select everything that applies.',
      options: ['Notes app', 'Reminders or to-do app', 'Calendar', 'Messages to myself', 'Screenshots', 'Paper or a diary', 'Just my memory', { label: 'Other', other: true }]
    },
    {
      id: 'app_count', section: 'Apps You Use', type: 'single',
      title: 'How many apps do you actively use to stay organised?',
      options: ['None', 'Just one', 'Two or three', 'Four or more']
    },
    {
      id: 'discovery', section: 'Apps You Use', type: 'single',
      title: 'When you download an app to get organised, what usually pulls you in?',
      options: ['A friend recommended it', 'Saw it on social media', 'Searched the app store myself', 'An ad', 'Plain curiosity']
    },
    {
      id: 'deletion', section: 'Apps You Use', type: 'single',
      title: 'And what usually makes you delete it?',
      options: ['Too complicated to set up', 'Too many notifications', 'I forgot it existed', 'It did not feel worth it', 'It asked me to pay']
    },

    /* ---------- TRACKING BEHAVIOUR ---------- */
    {
      id: 'tracks', section: 'Tracking Behaviour', type: 'multi',
      title: 'Which of these do you actively keep track of?',
      help: 'Select everything that applies.',
      options: ['Money and spending', 'Fitness or health', 'Sleep', 'Study or work tasks', 'Habits', 'Subscriptions', 'Warranties and receipts', 'Nothing, really']
    },
    {
      id: 'lending', section: 'Tracking Behaviour', type: 'single',
      title: 'How do you track money you lend to or borrow from friends?',
      options: ['A mental note', 'Notes app', 'A splitting app', 'Screenshot of the payment', 'I do not track it']
    },
    {
      id: 'subs', section: 'Tracking Behaviour', type: 'single',
      title: 'Do you know exactly which subscriptions you are paying for?',
      options: ['All of them', 'Most of them', 'Only the big ones', 'Honestly, no idea']
    },
    {
      id: 'documents', section: 'Tracking Behaviour', type: 'single',
      title: 'Where do receipts, warranties and bills for things you buy end up?',
      options: ['Somewhere in my email', 'My screenshots gallery', 'A physical folder or drawer', 'Sent to myself on chat', 'Gone, basically']
    },
    {
      id: 'review', section: 'Tracking Behaviour', type: 'single',
      title: 'How often do you look back at something you tracked?',
      options: ['Every day', 'Every week', 'Every month', 'Rarely', 'Never']
    },

    /* ---------- YOUR MANAGEMENT STYLE ---------- */
    {
      id: 'style', section: 'Your Management Style', type: 'single',
      title: 'Which of these sounds most like you?',
      options: ['I plan everything in advance', 'I go with the flow', 'I organise only when I panic', 'It depends on the week']
    },
    {
      id: 'slips', section: 'Your Management Style', type: 'single',
      title: 'When life gets busy, what is the first thing to slip?',
      options: ['Sleep', 'Tracking money', 'Replying to people', 'Health and food', 'Chores and errands']
    },
    {
      id: 'priority', section: 'Your Management Style', type: 'single',
      title: 'How do you decide what to do first each day?',
      options: ['A written list', 'A mental list', 'Whatever is most urgent', 'Whatever I feel like']
    },
    {
      id: 'frustration', section: 'Your Management Style', type: 'single',
      title: 'What frustrates you most about staying organised?',
      options: ['Too much typing and manual entry', 'My information sits in too many places', 'I lose motivation', 'I forget to open the app', 'Nothing, I am fine']
    },

    /* ---------- FUTURE BEHAVIOUR ---------- */
    {
      id: 'likelihood', section: 'Future Behaviour', type: 'single',
      title: 'If one app quietly handled all of this in the background, how likely would you be to use it?',
      options: ['Very likely', 'Likely', 'Not sure', 'Unlikely']
    },
    {
      id: 'abandoned', section: 'Future Behaviour', type: 'single',
      title: 'Have you ever downloaded an app to manage something and then stopped using it?',
      options: ['Yes', 'No'],
      followUp: {
        showWhen: 'Yes',
        title: 'If yes, why?',
        type: 'single',
        options: ['I lost interest', 'Too much effort to keep updated', 'I found a simpler way', 'It got too expensive', 'The app was not good enough', { label: 'Other', other: true }]
      }
    },
    {
      id: 'wish', section: 'Future Behaviour', type: 'text',
      title: 'What is ONE thing you wish an app could manage or track for you?',
      help: 'Optional — but this is the answer we learn the most from.',
      placeholder: 'What would you like an app to manage for you?',
      maxLength: 300
    }
  ];

  var TOTAL = QUESTIONS.length;
  var STORAGE_KEY = 'genz-survey-progress';
  var STORAGE_VERSION = 1;

  /* ----------------------------------------------------------
     2. ANALYTICS HOOKS (no provider wired up yet)
     ---------------------------------------------------------- */
  window.surveyEvents = window.surveyEvents || [];
  function trackEvent(name, payload) {
    var evt = { event: name, params: payload || {}, ts: Date.now() };
    window.surveyEvents.push(evt);
    if (window.dataLayer && typeof window.dataLayer.push === 'function') {
      window.dataLayer.push(evt);
    }
  }

  /* ----------------------------------------------------------
     3. STATE
     ---------------------------------------------------------- */
  var state = {
    index: 0,
    answers: {},   // id -> { value | values | text, other, followUp, followUpOther }
    started: false
  };

  /* ----------------------------------------------------------
     4. DOM
     ---------------------------------------------------------- */
  var $ = function (sel) { return document.querySelector(sel); };
  var el = {
    stage: $('#stage'),
    intro: $('#screen-intro'),
    resume: $('#screen-resume'),
    resumeMeta: $('#resume-meta'),
    survey: $('#screen-survey'),
    done: $('#screen-done'),
    qbody: $('#qbody'),
    qform: $('#qform'),
    nav: $('#nav'),
    navNote: $('#nav-note'),
    back: $('#btn-back'),
    next: $('#btn-next'),
    count: $('#progress-count'),
    fill: $('#progress-fill'),
    bar: $('#progress-bar'),
    live: $('#live')
  };

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function normalise(opt) {
    return typeof opt === 'string' ? { label: opt, other: false } : { label: opt.label, other: !!opt.other };
  }
  function isReduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ----------------------------------------------------------
     5. STORAGE
     ---------------------------------------------------------- */
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: STORAGE_VERSION,
        index: state.index,
        answers: state.answers,
        timestamp: Date.now()
      }));
    } catch (e) { /* private mode / quota — the survey still works in memory */ }
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || data.v !== STORAGE_VERSION || !data.answers) return null;
      if (!Object.keys(data.answers).length) return null;
      return data;
    } catch (e) { return null; }
  }
  function clearSaved() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }
  function relativeTime(ts) {
    var mins = Math.round((Date.now() - ts) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return mins + (mins === 1 ? ' minute ago' : ' minutes ago');
    var hrs = Math.round(mins / 60);
    if (hrs < 24) return hrs + (hrs === 1 ? ' hour ago' : ' hours ago');
    var days = Math.round(hrs / 24);
    return days + (days === 1 ? ' day ago' : ' days ago');
  }

  /* ----------------------------------------------------------
     6. SCREENS
     ---------------------------------------------------------- */
  function showScreen(name) {
    [el.intro, el.resume, el.survey, el.done].forEach(function (node) {
      var on = node.id === 'screen-' + name;
      node.hidden = !on;
      node.classList.toggle('is-active', on);
    });
    el.nav.hidden = name !== 'survey';
    document.body.classList.toggle('is-survey', name === 'survey');
  }

  /* ----------------------------------------------------------
     7. RENDERING
     ---------------------------------------------------------- */
  function answerFor(q) {
    if (!state.answers[q.id]) {
      state.answers[q.id] = q.type === 'multi' ? { values: [], other: '' }
        : q.type === 'text' ? { text: '' }
          : { value: null, other: '' };
    }
    return state.answers[q.id];
  }

  function optionRow(q, opt, i, opts) {
    var o = normalise(opt);
    var a = answerFor(q);
    var isMulti = opts.type === 'multi';
    var scope = opts.scope || 'main';
    var name = q.id + (scope === 'followup' ? '-followup' : '');
    var selected = isMulti
      ? a.values.indexOf(o.label) > -1
      : (scope === 'followup' ? a.followUp === o.label : a.value === o.label);

    var full = isMulti && q.max && a.values.length >= q.max && !selected;

    var label = document.createElement('label');
    label.className = 'opt' + (selected ? ' is-selected' : '') + (full ? ' is-disabled' : '');
    label.setAttribute('data-value', o.label);
    label.setAttribute('data-scope', scope);

    var input = document.createElement('input');
    input.type = isMulti ? 'checkbox' : 'radio';
    input.name = name;
    input.value = o.label;
    input.checked = selected;
    /* at the cap, unselected options are dimmed but stay operable: clicking
       one announces the cap instead of failing silently */

    var ctrl = document.createElement('span');
    ctrl.className = 'ctrl ' + (isMulti ? 'ctrl--check' : 'ctrl--radio');
    ctrl.setAttribute('aria-hidden', 'true');

    var text = document.createElement('span');
    text.className = 'opt__label';
    text.textContent = o.label;

    label.appendChild(input);
    label.appendChild(ctrl);
    label.appendChild(text);

    if (i < 9) {
      var key = document.createElement('span');
      key.className = 'opt__key';
      key.setAttribute('aria-hidden', 'true');
      key.textContent = String(i + 1);
      label.appendChild(key);
    }

    input.addEventListener('change', function () { onSelect(q, o, scope); });

    var wrap = document.createElement('div');
    wrap.appendChild(label);

    if (o.other) {
      var other = document.createElement('div');
      other.className = 'other' + (selected ? ' is-open' : '');
      var inner = document.createElement('div');
      inner.className = 'other__inner';
      var field = document.createElement('input');
      field.type = 'text';
      field.className = 'field';
      field.placeholder = 'Tell us what';
      field.maxLength = 120;
      field.setAttribute('aria-label', 'Other — please specify');
      field.value = (scope === 'followup' ? a.followUpOther : a.other) || '';
      field.addEventListener('input', function () {
        if (scope === 'followup') a.followUpOther = field.value; else a.other = field.value;
        save();
      });
      field.addEventListener('focus', keepInView);
      inner.appendChild(field);
      other.appendChild(inner);
      wrap.appendChild(other);
      label._other = other;
      label._otherField = field;
    }
    return wrap;
  }

  function buildOptionList(q, config) {
    var list = document.createElement('div');
    list.className = 'opts';
    config.options.forEach(function (opt, i) {
      list.appendChild(optionRow(q, opt, i, config));
    });
    return list;
  }

  function render(direction) {
    var q = QUESTIONS[state.index];
    var a = answerFor(q);

    var step = document.createElement('div');
    step.className = 'qstep';
    if (direction === 'back' && !isReduced()) step.style.animationName = 'q-in-back';

    /* ---- head column: section, question, helper ---- */
    var head = document.createElement('div');
    head.className = 'qhead';

    var section = document.createElement('p');
    section.className = 'qsection';
    section.textContent = q.section.toUpperCase();
    head.appendChild(section);

    /* the visible heading is decorative — the real label for the control
       group is the fieldset's legend, so nothing is announced twice */
    var heading = document.createElement('h2');
    heading.className = 'qtitle';
    heading.setAttribute('aria-hidden', 'true');
    heading.textContent = q.title;
    head.appendChild(heading);

    if (q.help || q.type === 'multi') {
      var help = document.createElement('p');
      help.className = 'qhelp';
      var helpText = document.createElement('span');
      helpText.textContent = q.help || '';
      help.appendChild(helpText);
      if (q.type === 'multi') {
        var counter = document.createElement('span');
        counter.className = 'qcount';
        counter.id = 'multi-count';
        help.appendChild(counter);
      }
      head.appendChild(help);
    }
    step.appendChild(head);

    /* ---- answer column ---- */
    var col = document.createElement('div');
    col.className = 'qcol';

    var fieldset = document.createElement('fieldset');
    var legend = document.createElement('legend');
    legend.className = 'sr-only';
    legend.id = 'q-title';
    legend.textContent = q.title + (q.help ? ' ' + q.help : '');
    fieldset.appendChild(legend);

    if (q.type === 'text') {
      var ta = document.createElement('textarea');
      ta.className = 'field textarea';
      ta.id = 'q-text';
      ta.placeholder = q.placeholder || '';
      ta.maxLength = q.maxLength || 300;
      ta.rows = 4;
      ta.value = a.text || '';
      ta.setAttribute('aria-label', q.title);
      ta.setAttribute('aria-describedby', 'text-counter');
      var counterEl = document.createElement('p');
      counterEl.className = 'counter';
      counterEl.id = 'text-counter';
      var syncCounter = function () {
        var n = ta.value.length;
        counterEl.textContent = n + ' / ' + ta.maxLength;
        counterEl.classList.toggle('is-max', n >= ta.maxLength);
      };
      ta.addEventListener('input', function () {
        a.text = ta.value;
        syncCounter();
        save();
      });
      ta.addEventListener('focus', keepInView);
      syncCounter();
      fieldset.appendChild(ta);
      fieldset.appendChild(counterEl);
    } else {
      fieldset.appendChild(buildOptionList(q, { type: q.type, options: q.options, scope: 'main' }));
    }
    col.appendChild(fieldset);

    /* conditional follow-up (Q19) */
    if (q.followUp) {
      var host = document.createElement('div');
      host.id = 'followup-host';
      col.appendChild(host);
    }

    var error = document.createElement('p');
    error.className = 'qerror';
    error.id = 'q-error';
    error.hidden = true;
    col.appendChild(error);

    step.appendChild(col);

    el.qbody.innerHTML = '';
    el.qbody.appendChild(step);

    if (q.followUp) syncFollowUp(q);
    syncMultiCounter(q);
    syncNav();
    syncProgress();

    el.qform.scrollTop = 0;
    if (window.matchMedia('(max-width: 767px)').matches) window.scrollTo(0, 0);
    el.live.textContent = 'Question ' + (state.index + 1) + ' of ' + TOTAL + '. ' + q.title;
    trackEvent('question_viewed', { question: state.index + 1, id: q.id });
  }

  function syncFollowUp(q) {
    var host = document.getElementById('followup-host');
    if (!host) return;
    var a = answerFor(q);
    var show = a.value === q.followUp.showWhen;
    if (!show) {
      host.innerHTML = '';
      a.followUp = null;
      a.followUpOther = '';
      return;
    }
    if (host.firstChild) return; // already rendered
    var box = document.createElement('div');
    box.className = 'followup';
    var fs = document.createElement('fieldset');
    var lg = document.createElement('legend');
    lg.className = 'followup__title';
    lg.textContent = q.followUp.title;
    fs.appendChild(lg);
    fs.appendChild(buildOptionList(q, {
      type: q.followUp.type, options: q.followUp.options, scope: 'followup'
    }));
    box.appendChild(fs);
    host.appendChild(box);
  }

  function syncMultiCounter(q) {
    if (q.type !== 'multi') return;
    var node = document.getElementById('multi-count');
    if (!node) return;
    var a = answerFor(q);
    var n = a.values.length;
    if (q.max) {
      node.textContent = n + ' / ' + q.max;
      node.classList.toggle('is-max', n >= q.max);
    } else {
      node.textContent = n === 0 ? 'none selected' : n + ' selected';
      node.classList.remove('is-max');
    }
  }

  function refreshOptionStates(q) {
    var a = answerFor(q);
    var rows = el.qbody.querySelectorAll('.opt');
    Array.prototype.forEach.call(rows, function (row) {
      var scope = row.getAttribute('data-scope');
      var value = row.getAttribute('data-value');
      var selected = q.type === 'multi'
        ? a.values.indexOf(value) > -1
        : (scope === 'followup' ? a.followUp === value : a.value === value);
      row.classList.toggle('is-selected', selected);
      var input = row.querySelector('input');
      input.checked = selected;
      var full = q.type === 'multi' && q.max && a.values.length >= q.max && !selected;
      row.classList.toggle('is-disabled', !!full);
      void full;
      if (row._other) row._other.classList.toggle('is-open', selected);
    });
  }

  function onSelect(q, opt, scope) {
    var a = answerFor(q);
    if (q.type === 'multi') {
      var at = a.values.indexOf(opt.label);
      if (at > -1) {
        a.values.splice(at, 1);
        if (opt.other) a.other = '';
      } else {
        if (q.max && a.values.length >= q.max) {
          refreshOptionStates(q);
          showError('You can pick up to ' + q.max + '. Deselect one to swap it out.', true);
          return;
        }
        a.values.push(opt.label);
      }
    } else if (scope === 'followup') {
      a.followUp = opt.label;
      if (!opt.other) a.followUpOther = '';
    } else {
      a.value = opt.label;
      if (!opt.other) a.other = '';
      if (q.followUp) syncFollowUp(q);
    }

    clearError();
    refreshOptionStates(q);
    syncMultiCounter(q);
    syncNav();
    save();
    trackEvent('answer_selected', { question: state.index + 1, id: q.id, scope: scope });

    /* reveal the inline "Other" field as soon as it opens */
    if (opt.other) {
      var row = el.qbody.querySelector('.opt[data-scope="' + scope + '"][data-value="' + cssEscape(opt.label) + '"]');
      if (row && row.classList.contains('is-selected') && row._otherField) {
        window.setTimeout(function () { row._otherField.focus(); }, 220);
      }
    }
  }

  function cssEscape(str) { return String(str).replace(/"/g, '\\"'); }

  /* ----------------------------------------------------------
     8. VALIDATION
     ---------------------------------------------------------- */
  function validate(q) {
    var a = answerFor(q);
    if (q.type === 'text') return null;                       // optional by design
    if (q.type === 'multi') {
      if (!a.values.length) return 'Pick at least one option to continue.';
      return null;
    }
    if (!a.value) return 'Choose an option to continue.';
    if (q.followUp && a.value === q.followUp.showWhen && !a.followUp) {
      return 'Let us know why, then continue.';
    }
    return null;
  }

  function isAnswered(q) { return validate(q) === null; }

  function showError(message, isHint) {
    var node = document.getElementById('q-error');
    var step = el.qbody.querySelector('.qstep');
    if (!node) return;
    node.textContent = message;
    node.hidden = false;
    node.classList.toggle('is-hint', !!isHint);
    if (step && !isHint) {
      step.classList.remove('is-invalid');
      void step.offsetWidth;
      step.classList.add('is-invalid');
    }
    el.live.textContent = message;
  }
  function clearError() {
    var node = document.getElementById('q-error');
    if (node) { node.hidden = true; node.textContent = ''; node.classList.remove('is-hint'); }
    var step = el.qbody.querySelector('.qstep');
    if (step) step.classList.remove('is-invalid');
  }

  /* ----------------------------------------------------------
     9. NAV + PROGRESS
     ---------------------------------------------------------- */
  function syncProgress() {
    var n = state.index + 1;
    el.count.textContent = pad2(n) + ' / ' + pad2(TOTAL);
    el.fill.style.width = (n / TOTAL * 100) + '%';
    el.bar.setAttribute('aria-valuenow', String(n));
    el.bar.setAttribute('aria-valuetext', 'Question ' + n + ' of ' + TOTAL);
  }

  function syncNav() {
    var q = QUESTIONS[state.index];
    var last = state.index === TOTAL - 1;
    el.back.classList.toggle('is-hidden', state.index === 0);
    el.next.innerHTML = last
      ? 'Submit'
      : 'Continue <span class="arrow" aria-hidden="true">→</span>';
    el.next.classList.toggle('is-muted', !isAnswered(q));
    el.navNote.textContent = q.type === 'multi'
      ? (q.max ? 'Choose up to ' + q.max : 'Choose all that apply')
      : (q.type === 'text' ? 'Optional' : '');
  }

  function goTo(index, direction) {
    state.index = Math.max(0, Math.min(TOTAL - 1, index));
    render(direction);
    save();
  }

  function next() {
    var q = QUESTIONS[state.index];
    var problem = validate(q);
    if (problem) { showError(problem); return; }
    if (state.index === TOTAL - 1) { finish(); return; }
    goTo(state.index + 1, 'forward');
  }

  function back() {
    if (state.index === 0) return;
    goTo(state.index - 1, 'back');
  }

  function finish() {
    trackEvent('survey_completed', { answered: Object.keys(state.answers).length });
    save();
    showScreen('done');
    el.live.textContent = 'Survey complete. Thanks for sharing.';
  }

  /* ----------------------------------------------------------
     10. MOBILE KEYBOARD / VIEWPORT
     ---------------------------------------------------------- */
  function keepInView(event) {
    var target = event.target;
    window.setTimeout(function () {
      if (!target || !target.scrollIntoView) return;
      try {
        target.scrollIntoView({ block: 'center', behavior: isReduced() ? 'auto' : 'smooth' });
      } catch (e) { target.scrollIntoView(false); }
    }, 260);
  }

  var vv = window.visualViewport;
  if (vv) {
    var onViewport = function () {
      var kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty('--vvh', vv.height + 'px');
      document.documentElement.style.setProperty('--kb', kb + 'px');
      document.body.classList.toggle('is-kb', kb > 120);
    };
    vv.addEventListener('resize', onViewport);
    vv.addEventListener('scroll', onViewport);
    onViewport();
  }

  /* ----------------------------------------------------------
     11. KEYBOARD SHORTCUTS
     ---------------------------------------------------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' || /^[1-9]$/.test(e.key)) document.body.classList.add('is-keys');
    if (el.survey.hidden) {
      if (e.key === 'Enter' && !el.intro.hidden) { start(); }
      return;
    }
    var typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement && document.activeElement.tagName)
      && document.activeElement.type !== 'radio' && document.activeElement.type !== 'checkbox';

    if (e.key === 'Enter' && !typing && document.activeElement !== el.back) {
      e.preventDefault();
      next();
      return;
    }
    if (typing) return;

    if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); back(); return; }
    if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); next(); return; }

    if (/^[1-9]$/.test(e.key)) {
      var rows = el.qbody.querySelectorAll('.opt[data-scope="main"]');
      var row = rows[Number(e.key) - 1];
      if (row) {
        e.preventDefault();
        row.querySelector('input').click();
      }
    }
  });

  /* ----------------------------------------------------------
     12. START / RESUME
     ---------------------------------------------------------- */
  function start() {
    state.started = true;
    trackEvent('survey_started', {});
    showScreen('survey');
    render('forward');
  }

  function resume(data) {
    state.answers = data.answers || {};
    state.index = Math.max(0, Math.min(TOTAL - 1, data.index || 0));
    state.started = true;
    trackEvent('survey_resumed', { question: state.index + 1 });
    showScreen('survey');
    render('forward');
  }

  function boot() {
    var saved = load();
    if (saved) {
      var done = Object.keys(saved.answers).length;
      el.resumeMeta.innerHTML = '';
      [pad2(Math.min(saved.index + 1, TOTAL)) + ' / ' + pad2(TOTAL), 'saved ' + relativeTime(saved.timestamp)]
        .forEach(function (bit, i) {
          if (i) { var dot = document.createElement('i'); dot.setAttribute('aria-hidden', 'true'); dot.textContent = '·'; el.resumeMeta.appendChild(dot); }
          var s = document.createElement('span'); s.textContent = bit; el.resumeMeta.appendChild(s);
        });
      void done;
      showScreen('resume');
      document.getElementById('btn-resume').addEventListener('click', function () { resume(saved); });
      document.getElementById('btn-restart').addEventListener('click', function () {
        clearSaved();
        state.answers = {};
        state.index = 0;
        trackEvent('survey_restarted', {});
        showScreen('intro');
      });
    } else {
      showScreen('intro');
    }

    document.getElementById('btn-start').addEventListener('click', start);
    el.next.addEventListener('click', next);
    el.back.addEventListener('click', back);
    document.getElementById('btn-done').addEventListener('click', function () {
      clearSaved();
      state.answers = {};
      state.index = 0;
      showScreen('intro');
    });

    /* focus ring fallback for browsers without :has() */
    el.qbody.addEventListener('focusin', function (e) {
      if (e.target.matches('input[type="radio"],input[type="checkbox"]')) {
        e.target.closest('.opt').classList.add('is-focus');
      }
    });
    el.qbody.addEventListener('focusout', function (e) {
      if (e.target.matches('input[type="radio"],input[type="checkbox"]')) {
        e.target.closest('.opt').classList.remove('is-focus');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* expose a tiny debug surface, useful when wiring analytics later */
  window.GenZSurvey = {
    state: state,
    questions: QUESTIONS,
    trackEvent: trackEvent,
    reset: function () { clearSaved(); location.reload(); }
  };
})();
