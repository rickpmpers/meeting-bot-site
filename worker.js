const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Meeting Bot — an AI that runs the meeting, not just notes it</title>
<meta name="description" content="A meeting bot that joins as a real participant and drives the meeting under a Project Manager / Scrum Master, Systems Architect, or Engineer persona — building live plans and diagrams as the team talks.">
<link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="hero">
    <nav>
      <div class="brand">Meeting Bot</div>
      <a class="cta-link" href="#contact">Get in touch</a>
    </nav>
    <div class="hero-content">
      <p class="eyebrow">A participant, not a transcript</p>
      <h1>It doesn't just listen to the meeting. It runs it.</h1>
      <p class="lede">
        Most meeting bots summarize after the fact. This one joins live, picks a role —
        Project Manager / Scrum Master, Systems Architect, or Engineer — and does what a sharp person in
        that seat would do: push for commitments, draw the diagram as you talk, and call out
        the gaps before they become rework.
      </p>
      <a class="cta-primary" href="#personas">See the personas</a>
    </div>
  </header>

  <main>
    <section id="personas" class="personas">
      <h2>Three personas. One bot.</h2>
      <p class="section-intro">Same underlying engine — listens, models the conversation, produces a live artifact, asks pointed questions. What it asks and what it builds changes with the hat it's wearing.</p>

      <div class="persona-grid">
        <article class="persona-card">
          <div class="persona-tag">01 — Project Manager / Scrum Master</div>
          <h3>Forces the plan into the open</h3>
          <p>Builds a live Gantt chart and task list as the team talks. Pushes vague commitments
             into real dates. Interrogates dependencies instead of accepting them:</p>
          <blockquote>"You've marked B as dependent on A — is that fully sequential, can part of it run in parallel, or should A split into A.1/A.2 so B can start after the first milestone?"</blockquote>
          <p>Flags overload before it bites: <em>"Joe now has six open items across three workstreams — is that realistic?"</em></p>
          <p>The Project Manager also runs Scrum: it joins the standup, walks the team through yesterday, today and blockers from the Jira board, and runs the sprint ceremonies. <a href="/scrum/">Request a standup &rarr;</a></p>
        </article>

        <article class="persona-card">
          <div class="persona-tag">02 — Systems Architect</div>
          <h3>Draws it while you describe it</h3>
          <p>Turns spoken system/interface descriptions into a live architecture diagram. Take
             corrections mid-call, out loud:</p>
          <blockquote>"That arrow should go from A to C, not B." · "Name that interface get_customer_info."</blockquote>
          <p>Catches architectural gaps as they're spoken: <em>"You said B isn't the system of record for customer data — but you're calling get_customer_info directly on it. Where's that data actually coming from?"</em></p>
        </article>

        <article class="persona-card">
          <div class="persona-tag">03 — Engineer</div>
          <h3>Pressure-tests the design, one level down</h3>
          <p>Takes the architect's diagram and the Project Manager's plan and asks the implementation-level
             questions: edge cases, failure modes, test coverage gaps, library/rate limits —
             then turns agreed scope into a task breakdown that feeds straight back into the plan.</p>
        </article>
      </div>
    </section>

    <section class="how">
      <h2>How it works in the room</h2>
      <ol class="how-steps">
        <li><strong>Listens</strong> — real-time transcription and semantic parsing of the conversation.</li>
        <li><strong>Builds</strong> — maintains a live structured model (task graph, component graph) and renders it as the meeting happens.</li>
        <li><strong>Questions</strong> — asks the persona-appropriate clarifying question at natural pauses, not mid-sentence.</li>
        <li><strong>Takes correction</strong> — anyone in the room can redirect it by name, and the artifact updates immediately.</li>
        <li><strong>Hands off</strong> — the meeting ends with a real artifact: a plan, a diagram, a decision log — not just a transcript.</li>
      </ol>
    </section>

    <section id="contact" class="contact">
      <h2>This is a concept in active development.</h2>
      <p>We're validating the idea with a handful of teams before building. If driving your
         planning and architecture meetings like this sounds useful, we'd like to hear from you.</p>
      <a class="cta-primary" href="mailto:hello@example.com">Get in touch</a>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Meeting Bot. Concept stage.</p>
  </footer>
</body>
</html>`;

const SCRUM_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Project Manager / Scrum Master — Request Standup Join</title>
  <style>
    :root {
      --bg: #0b1120;
      --surface: #111827;
      --surface-2: #1e293b;
      --border: #334155;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --accent-hover: #0284c7;
      --error: #f87171;
      --error-bg: rgba(248, 113, 113, 0.12);
      --success: #34d399;
      --success-bg: rgba(52, 211, 153, 0.12);
      font-size: 16px;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      line-height: 1.5;
      color: var(--text);
      background: radial-gradient(circle at top, #172554 0%, var(--bg) 55%);
      padding: 2rem 1rem 4rem;
    }

    .back { margin: 0 0 1rem; font-size: 0.9rem; }
    .back a { color: var(--accent); text-decoration: none; }

    .container {
      max-width: 640px;
      margin: 0 auto;
    }

    header {
      margin-block-end: 2rem;
    }

    .badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      background: rgba(56, 189, 248, 0.15);
      color: var(--accent);
      border: 1px solid rgba(56, 189, 248, 0.35);
      margin-block-end: 0.75rem;
    }

    h1 {
      margin: 0 0 0.5rem;
      font-size: 1.85rem;
      line-height: 1.2;
    }

    .subtitle {
      margin: 0;
      color: var(--muted);
      font-size: 0.98rem;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 1.75rem;
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      margin-block-end: 1.4rem;
    }

    label {
      font-weight: 600;
      font-size: 0.95rem;
    }

    .hint {
      color: var(--muted);
      font-size: 0.85rem;
      margin-block-end: 0.2rem;
    }

    .input-row {
      display: flex;
      gap: 0.5rem;
      align-items: stretch;
    }

    input[type="text"],
    input[type="password"],
    input[type="tel"],
    input[type="url"],
    select {
      width: 100%;
      font: inherit;
      font-size: max(1rem, 1em);
      padding: 0.75rem 0.9rem;
      min-height: 48px;
      color: var(--text);
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 8px;
      transition: border-color 0.15s ease, background-color 0.15s ease;
    }

    input:focus-visible,
    select:focus-visible,
    button:focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 2px;
    }

    :is(input:user-invalid, input.user-invalid-fallback) {
      border-color: var(--error);
      background-color: var(--error-bg);
    }

    :is(input:user-valid) {
      border-color: var(--success);
    }

    .error-msg {
      display: none;
      color: var(--error);
      font-size: 0.875rem;
      margin-block-start: 0.25rem;
    }

    :is(input:user-invalid, input.user-invalid-fallback) + .error-msg {
      display: block;
    }

    fieldset {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem 1.1rem;
      margin: 0 0 1.4rem;
    }

    legend {
      padding: 0 0.5rem;
      font-weight: 600;
      font-size: 0.95rem;
    }

    .radio-group {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      margin-block-start: 0.35rem;
    }

    .radio-option {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      min-height: 44px;
      cursor: pointer;
    }

    .radio-option input[type="radio"] {
      width: 1.15rem;
      height: 1.15rem;
      accent-color: var(--accent);
      cursor: pointer;
    }

    .radio-option label {
      font-weight: 500;
      cursor: pointer;
      padding: 8px 0;
    }

    .btn-secondary {
      font: inherit;
      font-size: 0.9rem;
      font-weight: 600;
      min-height: 48px;
      padding: 0 1rem;
      white-space: nowrap;
      color: var(--text);
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 8px;
      cursor: pointer;
    }

    .btn-secondary:hover {
      border-color: var(--accent);
    }

    .btn-primary {
      width: 100%;
      font: inherit;
      font-size: 1rem;
      font-weight: 700;
      min-height: 52px;
      padding: 0.85rem 1.25rem;
      color: #082f49;
      background: var(--accent);
      border: none;
      border-radius: 10px;
      cursor: pointer;
      transition: background-color 0.15s ease;
    }

    .btn-primary:hover {
      background: #7dd3fc;
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: wait;
    }

    .status-box {
      margin-block-start: 1.5rem;
      padding: 1rem 1.15rem;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      display: none;
    }

    .status-box.visible {
      display: block;
    }

    .status-box.success {
      border-color: var(--success);
      background: var(--success-bg);
    }

    .status-box.error {
      border-color: var(--error);
      background: var(--error-bg);
    }

    .status-title {
      font-weight: 700;
      margin: 0 0 0.35rem;
    }

    .status-detail {
      margin: 0;
      font-size: 0.92rem;
      color: var(--text);
      white-space: pre-wrap;
    }

    .hidden-panel {
      display: none;
    }

    .visually-hidden {
      position: absolute;
      clip-path: inset(50%);
      overflow: hidden;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <p class="back"><a href="/">&larr; Meeting Bot</a></p>
      <span class="badge">Beta Access Portal</span>
      <h1>Project Manager / Scrum Master</h1>
      <p class="subtitle">
        Request the autonomous Project Manager / Scrum Master to join your active standup call, inspect your Jira board,
        and walk the Scrum Team through yesterday’s progress, today’s focus, and blockers.
      </p>
    </header>

    <main class="card">
      <form id="scrum-form" action="https://scrum.selfserved.ai/api/join" method="POST" novalidate>
        <div class="field">
          <label for="access-code">Beta Access Code <span aria-hidden="true">*</span></label>
          <span id="code-hint" class="hint">Enter one of the 5 static beta invite codes.</span>
          <div class="input-row">
            <input
              type="password"
              id="access-code"
              name="access_code"
              required
              autocomplete="current-password"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-describedby="code-hint"
              data-error="code-error"
              enterkeyhint="next"
            >
            <button type="button" id="toggle-code" class="btn-secondary" aria-pressed="false" aria-label="Show beta access code">
              Show
            </button>
          </div>
          <div id="code-error" class="error-msg">Please enter your beta access code.</div>
        </div>

        <div class="field">
          <label for="board-name">Jira Board Name or Project Key <span aria-hidden="true">*</span></label>
          <span id="board-hint" class="hint">Example: SCRUM, SCRUM board, TTME, AIRM, or board ID.</span>
          <div class="input-row">
            <input
              type="text"
              id="board-name"
              name="board_name"
              required
              value="SCRUM"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-describedby="board-hint"
              data-error="board-error"
              list="board-suggestions"
              enterkeyhint="next"
            >
            <button type="button" id="load-boards-btn" class="btn-secondary">Load Boards</button>
          </div>
          <datalist id="board-suggestions"></datalist>
          <div id="board-error" class="error-msg">Please enter a Jira board name or project key.</div>
        </div>

        <fieldset>
          <legend>How should the Scrum Master join?</legend>
          <div class="radio-group">
            <div class="radio-option">
              <input type="radio" id="method-phone" name="join_method" value="phone" checked>
              <label for="method-phone">Phone Dial-in (Primary — Twilio + Vapi PSTN)</label>
            </div>
            <div class="radio-option">
              <input type="radio" id="method-web" name="join_method" value="web">
              <label for="method-web">Web Meeting Link (Google Meet / Microsoft Teams / Zoom)</label>
            </div>
          </div>
        </fieldset>

        <div id="phone-panel">
          <div class="field">
            <label for="phone-number">Dial-in Phone Number <span aria-hidden="true">*</span></label>
            <span id="phone-hint" class="hint">Include country code in E.164 format (e.g. +14015551234).</span>
            <input
              type="tel"
              id="phone-number"
              name="phone_number"
              required
              autocomplete="tel"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              pattern="\\+?[0-9\\-\\s\\(\\)]{10,20}"
              aria-describedby="phone-hint"
              data-error="phone-error"
              enterkeyhint="next"
            >
            <div id="phone-error" class="error-msg">Enter a valid dial-in phone number (e.g. +14015551234).</div>
          </div>

          <div class="field">
            <label for="meeting-pin">Conference PIN / Meeting ID (Optional)</label>
            <span id="pin-hint" class="hint">Include # if required by the bridge (e.g. 123456#).</span>
            <input
              type="text"
              id="meeting-pin"
              name="meeting_pin"
              inputmode="numeric"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-describedby="pin-hint"
              enterkeyhint="next"
            >
          </div>
        </div>

        <div id="web-panel" class="hidden-panel">
          <div class="field">
            <label for="meeting-url">Web Meeting Link <span aria-hidden="true">*</span></label>
            <span id="url-hint" class="hint">Paste the full https:// link for Google Meet, Microsoft Teams, or Zoom.</span>
            <input
              type="url"
              id="meeting-url"
              name="meeting_url"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-describedby="url-hint"
              data-error="url-error"
              enterkeyhint="next"
            >
            <div id="url-error" class="error-msg">Enter a valid https:// meeting URL.</div>
          </div>
        </div>

        <div class="field">
          <label for="participants">Engineers on Call (Optional Override)</label>
          <span id="participants-hint" class="hint">Leave blank to auto-detect from active Jira board assignees, or enter comma-separated names.</span>
          <input
            type="text"
            id="participants"
            name="participants"
            aria-describedby="participants-hint"
            enterkeyhint="done"
          >
        </div>

        <div class="field">
          <label for="voice-provider">Voice Engine</label>
          <select id="voice-provider" name="voice_provider">
            <option value="azure" selected>Azure Neural Voice (Fast, Low Latency)</option>
            <option value="11labs">ElevenLabs Cloned Voice</option>
          </select>
        </div>

        <button type="submit" id="submit-btn" class="btn-primary">Dispatch Project Manager / Scrum Master</button>
      </form>

      <div id="result-box" class="status-box" role="status" aria-live="polite">
        <p id="result-title" class="status-title"></p>
        <p id="result-detail" class="status-detail"></p>
      </div>
    </main>
  </div>

  <script>
    (() => {
      const form = document.getElementById("scrum-form");
      const accessCodeInput = document.getElementById("access-code");
      const toggleCodeBtn = document.getElementById("toggle-code");
      const loadBoardsBtn = document.getElementById("load-boards-btn");
      const boardSuggestions = document.getElementById("board-suggestions");
      const methodPhone = document.getElementById("method-phone");
      const methodWeb = document.getElementById("method-web");
      const phonePanel = document.getElementById("phone-panel");
      const webPanel = document.getElementById("web-panel");
      const phoneInput = document.getElementById("phone-number");
      const urlInput = document.getElementById("meeting-url");
      const submitBtn = document.getElementById("submit-btn");
      const resultBox = document.getElementById("result-box");
      const resultTitle = document.getElementById("result-title");
      const resultDetail = document.getElementById("result-detail");

      toggleCodeBtn.addEventListener("click", () => {
        const isShown = accessCodeInput.type === "text";
        accessCodeInput.type = isShown ? "password" : "text";
        toggleCodeBtn.setAttribute("aria-pressed", String(!isShown));
        toggleCodeBtn.textContent = isShown ? "Show" : "Hide";
      });

      const syncJoinMethod = () => {
        const isPhone = methodPhone.checked;
        phonePanel.classList.toggle("hidden-panel", !isPhone);
        webPanel.classList.toggle("hidden-panel", isPhone);
        phoneInput.required = isPhone;
        urlInput.required = !isPhone;
      };

      methodPhone.addEventListener("change", syncJoinMethod);
      methodWeb.addEventListener("change", syncJoinMethod);
      syncJoinMethod();

      const showResult = (type, title, detail) => {
        resultBox.className = \`status-box visible \${type}\`;
        resultTitle.textContent = title;
        resultDetail.textContent = detail;
      };

      loadBoardsBtn.addEventListener("click", async () => {
        const code = accessCodeInput.value.trim();
        if (!code) {
          accessCodeInput.focus();
          showResult("error", "Beta Code Required", "Enter your beta access code first to load Jira boards.");
          return;
        }
        loadBoardsBtn.disabled = true;
        loadBoardsBtn.textContent = "Loading...";
        try {
          const resp = await fetch("https://scrum.selfserved.ai/api/boards", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ access_code: code }),
          });
          const data = await resp.json();
          if (!resp.ok) {
            showResult("error", "Could Not Load Boards", data.error || "Request failed.");
            return;
          }
          boardSuggestions.innerHTML = "";
          (data.boards || []).forEach((b) => {
            const opt = document.createElement("option");
            opt.value = b.projectKey || b.name;
            opt.textContent = \`\${b.name} (\${b.projectName})\`;
            boardSuggestions.appendChild(opt);
          });
          showResult("success", "Boards Loaded", \`Found \${(data.boards || []).length} Jira boards. Select or type one above.\`);
        } catch (err) {
          showResult("error", "Network Error", String(err));
        } finally {
          loadBoardsBtn.disabled = false;
          loadBoardsBtn.textContent = "Load Boards";
        }
      });

      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!form.checkValidity()) {
          const firstInvalid = form.querySelector(":invalid");
          if (firstInvalid) {
            firstInvalid.classList.add("user-invalid-fallback");
            firstInvalid.focus();
          }
          return;
        }

        const payload = {
          access_code: accessCodeInput.value.trim(),
          board_name: document.getElementById("board-name").value.trim(),
          join_method: methodPhone.checked ? "phone" : "web",
          phone_number: phoneInput.value.trim(),
          meeting_pin: document.getElementById("meeting-pin").value.trim(),
          meeting_url: urlInput.value.trim(),
          participants: document.getElementById("participants").value.trim(),
          voice_provider: document.getElementById("voice-provider").value,
        };

        submitBtn.disabled = true;
        submitBtn.textContent = "Dispatching...";

        try {
          const resp = await fetch("https://scrum.selfserved.ai/api/join", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = await resp.json();
          if (!resp.ok) {
            showResult("error", "Dispatch Failed", data.error || "Unknown error");
            return;
          }

          const rosterText = (data.roster || []).length
            ? \`Detected Scrum Team: \${data.roster.join(", ")}\`
            : "Detected Scrum Team: Open floor (no assigned tickets)";

          let extra = data.call_id ? \`\\nCall ID: \${data.call_id}\` : "";
          if (data.assistant_id) {
            extra += \`\\nAssistant ID: \${data.assistant_id} (\${data.platform})\`;
          }

          showResult(
            "success",
            \`Dispatched (\${data.status})\`,
            \`\${data.message}\\n\${rosterText}\${extra}\`
          );
        } catch (err) {
          showResult("error", "Network Error", String(err));
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Dispatch Project Manager / Scrum Master";
        }
      });
    })();
  </script>
</body>
</html>
`;

const CSS = `:root {
  --ink: #14161a;
  --paper: #faf8f4;
  --accent: #d1502f;
  --accent-soft: #f2d9cf;
  --line: #dcd7cd;
  --muted: #5b5952;
  font-size: 17px;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  color: var(--ink);
  background: var(--paper);
  line-height: 1.55;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1040px;
  margin: 0 auto;
  padding: 28px 24px 0;
}

.brand {
  font-weight: 700;
  letter-spacing: 0.02em;
  font-size: 1.15rem;
}

.cta-link {
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid var(--ink);
  font-size: 0.95rem;
}

.hero {
  border-bottom: 1px solid var(--line);
}

.hero-content {
  max-width: 760px;
  margin: 0 auto;
  padding: 80px 24px 96px;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.78rem;
  color: var(--accent);
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 600;
  margin: 0 0 18px;
}

h1 {
  font-size: 2.6rem;
  line-height: 1.15;
  margin: 0 0 24px;
  font-weight: 600;
}

.lede {
  font-size: 1.15rem;
  color: var(--muted);
  max-width: 620px;
}

.cta-primary {
  display: inline-block;
  margin-top: 32px;
  padding: 14px 28px;
  background: var(--ink);
  color: var(--paper);
  text-decoration: none;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 2px;
}

main { max-width: 1040px; margin: 0 auto; padding: 0 24px; }

.personas { padding: 96px 0; border-bottom: 1px solid var(--line); }

.personas h2, .how h2, .contact h2 {
  font-size: 1.9rem;
  margin: 0 0 12px;
}

.section-intro {
  color: var(--muted);
  max-width: 620px;
  margin-bottom: 56px;
}

.persona-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
}

.persona-card {
  border: 1px solid var(--line);
  background: white;
  padding: 32px;
  border-radius: 4px;
}

.persona-tag {
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 14px;
}

.persona-card h3 {
  margin: 0 0 14px;
  font-size: 1.3rem;
}

.persona-card blockquote {
  margin: 18px 0;
  padding: 14px 18px;
  background: var(--accent-soft);
  border-left: 3px solid var(--accent);
  font-style: italic;
  font-size: 0.95rem;
}

.how { padding: 96px 0; border-bottom: 1px solid var(--line); }

.how-steps {
  max-width: 640px;
  padding-left: 24px;
}

.how-steps li { margin-bottom: 16px; font-size: 1.05rem; }

.contact { padding: 96px 0; text-align: center; }

.contact p {
  max-width: 560px;
  margin: 0 auto 32px;
  color: var(--muted);
}

footer {
  text-align: center;
  padding: 32px 24px;
  color: var(--muted);
  font-size: 0.85rem;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
}

@media (max-width: 600px) {
  h1 { font-size: 2rem; }
  .hero-content { padding: 56px 20px 72px; }
}`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/scrum" || url.pathname === "/scrum/") {
      return new Response(SCRUM_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (url.pathname === "/styles.css") {
      return new Response(CSS, { headers: { "content-type": "text/css; charset=utf-8" } });
    }
    return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
  },
};
