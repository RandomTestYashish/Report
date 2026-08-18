# Gen Z Life Survey

A 20-question survey about how Gen Z manages everyday life, apps, habits and
personal belongings. Vanilla HTML, CSS and JavaScript — no build step, no
dependencies. Open `index.html` and it runs.

```
index.html    markup shell: background layers, window chrome, four screens
style.css     mobile-first design system; the desktop window starts at 768px
script.js     questionnaire data, state, validation, storage, analytics hooks
assets/       favicon (the background is pure CSS)
```

## Design

The visual language comes from the supplied reference video — a floating
macOS-style application window over a blurred blue sky. Colours were sampled
from the reference frames: sky `#6f9ac6` fading to haze `#c9cbd2`, a near-white
translucent surface, hairline `rgba(18,38,63,.10)` borders, a single restrained
blue accent `#2f6fdc`, and a 10px window radius.

- **Desktop (≥768px)** — a floating frosted window, `min(1000px, 94vw)` wide,
  with a title bar and decorative traffic lights. At ≥1024px the question reads
  in the left column and the controls answer it on the right, so long option
  lists stay above the fold.
- **Mobile (<768px)** — no window frame. A full-bleed frosted sheet fills the
  viewport (`100dvh` with `100svh`/`100vh` fallbacks), the document scrolls, and
  the navigation sticks to the bottom with `env(safe-area-inset-bottom)` padding.
  When the virtual keyboard opens, `visualViewport` shrinks the shell so the CTA
  stays above it instead of behind it.
- The sky is drawn entirely in CSS — gradients plus blurred radial shapes. No
  images, no video, no animation libraries. Total page weight is under 50 KB.
- Motion is 150–250ms and functional only; everything collapses under
  `prefers-reduced-motion`.

## Behaviour

- **Progress** — `04 / 20` plus a 3px bar, wired to `role="progressbar"`.
- **Multi-select** — Q3 caps at five with a `3 / 5` counter; the remaining
  options dim but stay operable, and clicking one explains the cap rather than
  failing silently. Uncapped multi-selects show `3 selected`.
- **Conditional logic** — Q19 reveals "If yes, why?" inline only when the answer
  is *Yes*, and clears it again on *No*. Continue is blocked until it is answered.
- **Other** — selecting *Other* expands a text field inline and focuses it.
- **Validation** — choice questions require an answer; Q20 is optional.
- **Resume** — progress is written to `localStorage` under
  `genz-survey-progress` on every change. Returning visitors get
  *Continue your survey?* with Continue / Start over.
- **Keyboard** — `1`–`9` pick an option, `Enter` continues, `Alt+←/→` navigate,
  and the native radio/checkbox arrow behaviour is left intact.
- **Accessibility** — real `<fieldset>`/`<legend>`/`<label>` with real radios and
  checkboxes, live-region announcements per question, visible focus rings, and
  AA-contrast text.

## Analytics

`trackEvent()` in `script.js` is the single hook — it pushes to
`window.surveyEvents` and to `window.dataLayer` when one exists. No provider is
wired up. Events emitted: `survey_started`, `survey_resumed`, `survey_restarted`,
`question_viewed`, `answer_selected`, `survey_completed`.

Submission is not wired to a backend either; `finish()` is where a POST would go.

## Note on the questionnaire

The brief refers to a survey PDF as the source of truth for question wording,
but no PDF reached this session — only the reference video. The 20 questions in
`script.js` were therefore written to the structure the brief describes (About
You · Apps You Use · Tracking Behaviour · Your Management Style · Future
Behaviour), including the Q3 five-item cap, the Q19 conditional follow-up and
the Q20 open text with a 300-character counter.

**Replace them with the PDF's exact wording before fielding the survey.** All
content lives in the `QUESTIONS` array at the top of `script.js`; nothing else
needs to change, and question count, sections and progress are all derived from
that array.

## Verified

Automated Chromium pass across 320×568, 360×800, 375×812, 390×844, 414×896,
430×932, 768×1024, 1366×768, 1440×900 and 1920×1080, checking for horizontal
scroll, console errors, tap-target height, the CTA never covering the last
option, the multi-select cap, back behaviour, the Q19 conditional, the inline
Other field, the character counter, and localStorage resume / start-over.
