// Out of date: written for the app before it was redesigned to match the website, so most labels below
// no longer exist. Kept for how reports/screens.md was made.
//
// Presses the app's buttons in its web version, many times each, and records what
// happened. With the API running (DEV_LOGIN=true) and the app's web version open
// (npx expo start --web), clear the site's storage, reload, paste this into the
// browser's console, then run one part per fresh page:
//
//   await gcPress.welcome(100)               the start, joining, staff sign-in, the trial
//   await gcPress.episode(100)               an episode's first question, as a trial
//   await gcPress.pupil(100, 'CLASSCODE')    a pupil's settings (joins, then deletes itself)
//   await gcPress.staff(100, 'password')     the staff screens, as the seeded admin
//   await gcPress.all(100, 'CLASSCODE', 'password')   all four, one after another
//   gcPress.report()                         every button: presses, passes, failures, timings
//
// Each press waits up to 5 seconds for what the button should show, and fails if it
// doesn't. Confirmations are opened and cancelled; nothing on the server is changed
// except the test pupil, who joins and then deletes their own account.

(() => {
  const results = new Map();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const text = () => document.body.innerText;
  const all = () => [...document.querySelectorAll('[role=button],[role=radio],[role=switch]')];
  const label = (el) => (el.getAttribute('aria-label') || el.innerText || '').trim();
  /** A control by its label: exact first, then by its first line. `role` narrows it. */
  const find = (name, role) => {
    const list = all().filter((b) => !role || b.getAttribute('role') === role);
    return list.find((b) => label(b) === name) || list.find((b) => label(b).split('\n')[0] === name);
  };
  const checked = (name) => () => find(name, 'radio')?.getAttribute('aria-checked') === 'true';
  const shows = (s) => () => text().includes(s);
  const gone = (s) => () => !text().includes(s);

  async function until(check, timeout = 5000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      if (check()) return true;
      await wait(20);
    }
    return false;
  }

  /**
   * Presses a control and checks that what it should show appears. `target` finds the
   * control (a label, or a function); `name` is how it's recorded.
   */
  async function press(screen, name, expect, { target = name, role = 'button', record = true } = {}) {
    const key = `${screen}\u0000${name}`;
    const fresh = { screen, button: name, presses: 0, passed: 0, times: [], failures: {} };
    // Presses made only to get somewhere aren't counted.
    const r = record ? (results.get(key) ?? fresh) : fresh;
    if (record) results.set(key, r);
    const fail = (why) => {
      r.presses++;
      r.failures[why] = (r.failures[why] ?? 0) + 1;
      return false;
    };
    const locate = typeof target === 'function' ? target : () => find(target, role);
    if (!(await until(() => locate(), 3000))) return fail('not found');
    const el = locate();
    if (el.getAttribute('aria-disabled') === 'true') return fail('disabled');
    const started = performance.now();
    el.click();
    if (!(await until(typeof expect === 'string' ? shows(expect) : expect))) return fail(`didn't show ${typeof expect === 'string' ? `"${expect}"` : 'what it should'}`);
    r.presses++;
    r.passed++;
    r.times.push(performance.now() - started);
    return true;
  }

  /** Records a check that isn't a press: `ok`, or a failure described by `why`. */
  function check(screen, name, ok, why) {
    const key = `${screen}\u0000${name}`;
    const r = results.get(key) ?? { screen, button: name, presses: 0, passed: 0, times: [], failures: {} };
    results.set(key, r);
    r.presses++;
    if (ok) r.passed++;
    else r.failures[why] = (r.failures[why] ?? 0) + 1;
  }

  /** Types into a text box so the app's state follows, as typing does. */
  async function type(fieldLabel, value) {
    const input = document.querySelector(`input[aria-label="${fieldLabel}"], textarea[aria-label="${fieldLabel}"]`);
    if (!input) throw new Error(`no field ${fieldLabel}`);
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value').set.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await wait(30);
  }

  const WELCOME = 'Practise the call before it counts.';
  const TRIAL_HOME = 'The first episode of each course is open';

  const gc = {
    results,

    async welcome(n = 100) {
      for (let i = 0; i < n; i++) {
        for (const age of ['13 to 15', '16 or 17', '18 or over']) await press('Welcome', `Age: ${age}`, checked(age), { target: age, role: 'radio' });
        await press('Welcome', 'Join my class', 'Join your class');
        for (const age of ['Under 13', '13 to 15', '16 or 17']) await press('Join', `Age: ${age}`, checked(age), { target: age, role: 'radio' });
        await press('Join', 'Join (nothing typed)', 'Fill in the code, your name and your age.', { target: 'Join' });
        await press('Join', 'Back', WELCOME);
        await press('Welcome', 'Teachers and school staff', 'For schools');
        for (const path of ['I have an invitation', 'Register a school', 'I have a reset code', 'Sign in']) {
          await press('For schools', `Choice: ${path}`, checked(path), { target: path, role: 'radio' });
        }
        await press('For schools', 'Sign in (nothing typed)', 'Fill in every field.', { target: 'Sign in' });
        await press('For schools', '‹ Back', WELCOME);
        await press('Welcome', 'Age: 18 or over', checked('18 or over'), { target: '18 or over', role: 'radio', record: false });
        await press('Welcome', 'Try it', TRIAL_HOME);
        await press('Home (trial)', 'Settings', "You're trying Good Call");
        await press('Settings (trial)', 'Back', TRIAL_HOME);
        await press('Home (trial)', 'Settings', "You're trying Good Call", { record: false });
        await press('Settings (trial)', 'Leave the trial', WELCOME);
      }
    },

    async episode(n = 100) {
      await press('Welcome', 'Age: 16 or 17', checked('16 or 17'), { target: '16 or 17', role: 'radio', record: false });
      await press('Welcome', 'Try it', TRIAL_HOME, { record: false });
      const card = () => all().find((b) => (b.getAttribute('aria-label') ?? '').startsWith("Ask, don't assume."));
      for (let i = 0; i < n; i++) {
        await press('Home (trial)', 'An open episode', 'Take a moment', { target: card });
        // During the pause to read, the button can't be pressed, and pressing it does nothing.
        await until(() => find('Take a moment'), 3000);
        const pause = find('Take a moment');
        pause?.click();
        await wait(50);
        check('Episode', 'Take a moment (pressed while reading)', pause?.getAttribute('aria-disabled') === 'true' && text().includes('Take a moment'), 'could be pressed during the pause');
        await until(() => find('Choose an answer'), 4000);
        const options = all().filter((b) => b.getAttribute('role') === 'radio');
        const option = options[i % options.length];
        await press('Episode', 'An answer', () => option.getAttribute('aria-checked') === 'true' && !!find('Make the call'), { target: () => option });
        await press('Episode', 'Make the call', () => !!find('Next') && text().includes('Takeaway'));
        find('Next')?.click();
        await wait(150);
        check('Episode', 'Next, tapped straight after Make the call (a double tap)', text().includes('Takeaway'), 'moved on before the reasons could be read');
        await wait(800);
        await press('Episode', 'Next', gone('Takeaway'));
        await press('Episode', '‹ Courses', TRIAL_HOME);
      }
    },

    async pupil(n = 100, code) {
      await press('Welcome', 'Join my class', 'Join your class', { record: false });
      await type('Class code', code);
      await type('First name and initial', 'Press P');
      await press('Join', 'Age: 13 to 15', checked('13 to 15'), { target: '13 to 15', role: 'radio', record: false });
      await press('Join', 'Join', 'Hi, Press', { record: false });
      for (let i = 0; i < n; i++) {
        await press('Home (pupil)', 'Settings', 'Signed in as Press P');
        await press('Settings (pupil)', 'Download my data', () => true);
        await press('Settings (pupil)', 'Sign out', "You can't sign back in to this account");
        await press('Settings (pupil)', 'Stay signed in', gone("You can't sign back in"));
        await press('Settings (pupil)', 'Delete my account', 'This deletes your account and your answers for good');
        await press('Settings (pupil)', 'Keep my account', gone('This deletes your account'));
        await press('Settings (pupil)', 'Back', 'Hi, Press');
      }
      // The test pupil deletes their own account, so nothing is left behind.
      await press('Home (pupil)', 'Settings', 'Signed in as Press P', { record: false });
      await press('Settings (pupil)', 'Delete my account', 'This deletes your account', { record: false });
      await press('Settings (pupil)', 'Delete my account (confirmed)', WELCOME, { target: () => all().filter((b) => label(b) === 'Delete my account').pop() });
    },

    async staff(n = 100, password) {
      await press('Welcome', 'Teachers and school staff', 'For schools', { record: false });
      await type('Email', 'admin@example.org');
      await type('Password', password);
      await press('For schools', 'Sign in', 'Hi, Admin A', { role: 'button', record: false });
      const classCard = () => all().find((b) => (b.getAttribute('aria-label') ?? '').startsWith('Year 9 PSHE.'));
      for (let i = 0; i < n; i++) {
        await press('Classes', 'Run the school', 'Invite staff');
        await press('Run the school', 'Manage', () => !!find('Close'));
        await press('Run the school', 'Close', () => !find('Close'));
        await press('Run the school', 'Make an invitation code', 'Works once, until');
        await press('Run the school', 'Done (the new code)', gone('Works once, until'), { target: 'Done' });
        await press('Run the school', 'Cancel it (the new invitation)', 'Invitation cancelled.', { target: () => all().find((b) => label(b) === 'Cancel it') });
        await press('Run the school', 'OK (the message)', gone('Invitation cancelled.'), { target: 'OK' });
        if (find('Show more')) await press('Run the school', 'Show more', () => !find('Show more'));
        await press('Run the school', 'Delete the school', 'to confirm');
        await press('Run the school', 'Keep the school', gone('to confirm'));
        await press('Run the school', '‹ Classes', 'New class');
        await press('Classes', 'Safeguarding', "under your school's safeguarding policy");
        await press('Safeguarding', '‹ Classes', 'New class');
        await press('Classes', 'Preview the courses', 'Every episode your school shows');
        await press('Preview', 'Back to classes', 'New class');
        await press('Classes', 'A class (Year 9 PSHE)', 'Class code', { target: classCard });
        await press('Class', 'Rename the class', 'Save the name');
        await press('Class', 'Cancel (renaming)', 'Rename the class', { target: 'Cancel' });
        await press('Class', 'Make a new code', 'The old code stops working at once');
        await press('Class', 'Keep this code', gone('The old code stops working'));
        await press('Class', 'Remove from the class', 'answers for good');
        await press('Class', 'Keep them', gone('answers for good'));
        await press('Class', 'Delete the class', 'This deletes the class');
        await press('Class', 'Keep the class', gone('This deletes the class'));
        await press('Class', '‹ Classes', 'New class');
        await press('Classes', 'Settings', 'Change your password');
        await press('Settings (staff)', 'Delete my account', 'This deletes your account for good');
        await press('Settings (staff)', 'Keep my account', gone('This deletes your account for good'));
        // With nothing typed, the button can't be pressed.
        check('Settings (staff)', 'Change my password (nothing typed)', find('Change my password')?.getAttribute('aria-disabled') === 'true', 'could be pressed with nothing typed');
        await press('Settings (staff)', 'Back', 'New class');
        await press('Classes', 'Make the class (no name)', 'Give the class a name first.', { target: 'Make the class' });
      }
    },

    /** Every part, one after another, from the start screen. */
    async all(n, code, password) {
      await gc.welcome(n);
      await gc.episode(n);
      await press('Home (trial)', 'Settings', "You're trying Good Call", { record: false });
      await press('Settings (trial)', 'Leave the trial', WELCOME, { record: false });
      await gc.pupil(n, code);
      await gc.staff(n, password);
    },

    report() {
      const pct = (xs, p) => (xs.length ? [...xs].sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(xs.length * p))].toFixed(0) : '-');
      return [...results.values()].map((r) => ({
        screen: r.screen,
        button: r.button,
        presses: r.presses,
        passed: r.passed,
        failed: r.presses - r.passed,
        medianMs: pct(r.times, 0.5),
        p95Ms: pct(r.times, 0.95),
        failures: r.failures,
      }));
    },
  };
  window.gcPress = gc;
  return 'gcPress ready';
})();
