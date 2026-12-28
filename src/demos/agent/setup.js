// @ts-nocheck
// Restored from the published Framer site, so the short variable names are the bundler's.
export default function setup(e, t) {
  let n = [],
    r = [],
    a = !1,
    o = (t, r) => {
      (e.addEventListener(t, r), n.push([t, r]));
    },
    s = {
      zap: `<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />`,
      'rotate-ccw': `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" />`,
      'book-marked': `<path d="M10 2v8l3-3 3 3V2" /> <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />`,
      'pencil-line': `<path d="M12 20h9" /> <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" /> <path d="m15 5 3 3" />`,
      'locate-fixed': `<line x1="2" x2="5" y1="12" y2="12" /> <line x1="19" x2="22" y1="12" y2="12" /> <line x1="12" x2="12" y1="2" y2="5" /> <line x1="12" x2="12" y1="19" y2="22" /> <circle cx="12" cy="12" r="7" /> <circle cx="12" cy="12" r="3" />`,
      paperclip: `<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />`,
      smile: `<circle cx="12" cy="12" r="10" /> <path d="M8 14s1.5 2 4 2 4-2 4-2" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" />`,
      mic: `<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <line x1="12" x2="12" y1="19" y2="22" />`,
      'arrow-up': `<path d="m5 12 7-7 7 7" /> <path d="M12 19V5" />`,
      x: `<path d="M18 6 6 18" /> <path d="m6 6 12 12" />`,
      'circle-play': `<circle cx="12" cy="12" r="10" /> <polygon points="10 8 16 12 10 16 10 8" />`,
      sparkles: `<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /> <path d="M20 3v4" /> <path d="M22 5h-4" /> <path d="M4 17v2" /> <path d="M5 18H3" />`,
      'chevron-down': `<path d="m6 9 6 6 6-6" />`,
      'chevron-up': `<path d="m18 15-6-6-6 6" />`,
      search: `<circle cx="11" cy="11" r="8" /> <path d="m21 21-4.3-4.3" />`,
      library: `<path d="m16 6 4 14" /> <path d="M12 6v14" /> <path d="M8 8v12" /> <path d="M4 4v16" />`,
      wrench: `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />`,
      type: `<polyline points="4 7 4 4 20 4 20 7" /> <line x1="9" x2="15" y1="20" y2="20" /> <line x1="12" x2="12" y1="4" y2="20" />`,
      braces: `<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" /> <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />`,
      headset: `<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" /> <path d="M21 16v2a4 4 0 0 1-4 4h-5" />`,
      info: `<circle cx="12" cy="12" r="10" /> <path d="M12 16v-4" /> <path d="M12 8h.01" />`,
      copy: `<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />`,
      check: `<path d="M20 6 9 17l-5-5" />`,
      'trash-2': `<path d="M3 6h18" /> <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /> <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /> <line x1="10" x2="10" y1="11" y2="17" /> <line x1="14" x2="14" y1="11" y2="17" />`,
      'external-link': `<path d="M15 3h6v6" /> <path d="M10 14 21 3" /> <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />`,
      upload: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <polyline points="17 8 12 3 7 8" /> <line x1="12" x2="12" y1="3" y2="15" />`,
      lock: `<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" />`,
      'lock-open': `<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 9.9-1" />`,
      plus: `<path d="M5 12h14" /> <path d="M12 5v14" />`,
      'maximize-2': `<polyline points="15 3 21 3 21 9" /> <polyline points="9 21 3 21 3 15" /> <line x1="21" x2="14" y1="3" y2="10" /> <line x1="3" x2="10" y1="21" y2="14" />`,
      'minimize-2': `<polyline points="4 14 10 14 10 20" /> <polyline points="20 10 14 10 14 4" /> <line x1="14" x2="21" y1="10" y2="3" /> <line x1="3" x2="10" y1="21" y2="14" />`,
      'refresh-cw': `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" />`,
      'panel-right-open': `<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M15 3v18" /> <path d="m10 15-3-3 3-3" />`,
      phone: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />`,
      'circle-alert': `<circle cx="12" cy="12" r="10" /> <line x1="12" x2="12" y1="8" y2="12" /> <line x1="12" x2="12.01" y1="16" y2="16" />`,
    },
    c = (t) => e.querySelector(t),
    l = (e) =>
      String(e).replace(
        /[&<>"']/g,
        (e) => ({ '&': `&amp;`, '<': `&lt;`, '>': `&gt;`, '"': `&quot;`, "'": `&#39;` })[e],
      ),
    u = (e, t = ``) =>
      `<svg class="ic ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s[e] || ``}</svg>`;
  function d() {
    e.querySelectorAll(`svg[data-i]`).forEach((e) => {
      e.outerHTML = u(e.dataset.i);
    });
  }
  let f = (e) => Array.from({ length: e }, () => Math.floor(Math.random() * 16).toString(16)).join(``),
    p = () => {
      try {
        return crypto.randomUUID();
      } catch {
        return `${f(8)}-${f(4)}-4${f(3)}-a${f(3)}-${f(12)}`;
      }
    },
    m = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];
  function h(e) {
    let t = e.getHours(),
      n = String(e.getMinutes()).padStart(2, `0`),
      r = t >= 12 ? `PM` : `AM`;
    return (
      (t = t % 12 || 12),
      `${m[e.getMonth()]} ${e.getDate()}, ${e.getFullYear()} \xb7 ${String(t).padStart(2, `0`)}:${n} ${r}`
    );
  }
  let g = `Loan products`,
    _ = [
      `greetings`,
      `loan-types`,
      `payment-plan`,
      `cant-pay`,
      `promise-to-pay`,
      `billing`,
      `tech-support`,
      `handover`,
    ],
    v = [
      {
        env: `Staging`,
        items: [
          { id: `b1`, name: `Overdue 30+ days`, vars: { name: `Nikos`, balance: `€1,240`, days: 34 } },
          { id: `b2`, name: `VIP customers`, vars: { name: `Eleni`, balance: `€380`, days: 5 } },
        ],
      },
      { env: `Production`, items: [{ id: `b3`, name: `Default customer`, vars: {} }] },
    ],
    y = [`User ID`, `User email`, `User external ID`, `User contact ID`, `User address`],
    b = [`handover`, `vip`, `complaint`, `test-run`],
    ee = [`Azure gpt5-mini`, `Azure gpt5`, `Azure gpt-4.1`, `OpenAI gpt5`],
    x = [`None`, `Low`, `Medium`, `High`],
    te = 0,
    S = (e = ``, t = ``) => ({ id: `v` + ++te, key: e, value: t, locked: !1, expanded: !1 }),
    C = {
      convId: p(),
      groups: [],
      selected: null,
      tab: `details`,
      panelOpen: !0,
      busy: !1,
      ctx: { bundle: null, vars: [S()], tags: [], csvError: `` },
      model: { name: null, effort: `None` },
      open: null,
      q: ``,
    };
  function w() {
    for (let e of v) for (let t of e.items) if (t.id === C.ctx.bundle) return { ...t, env: e.env };
    return null;
  }
  function ne() {
    let e = {};
    return (
      C.ctx.vars.forEach((t) => {
        t.key && t.value.trim() && (e[t.key] = t.value.trim());
      }),
      e
    );
  }
  function T() {
    return { type: `llm`, model: C.model.name, effort: C.model.effort };
  }
  function E(e) {
    let t = e.toLowerCase(),
      n = ne(),
      r = w(),
      i = r ? r.vars : {},
      a = [];
    r && a.push(`Bundle ` + r.name);
    let o = { kind: ``, label: ``, labelIcon: `locate-fixed`, reply: ``, steps: [], amendable: !1 },
      s = de(e, t, n, i, a, o);
    if (s) return s;
    let c = (e.match(/https?:\/\/\S+/) || [])[0],
      l = C.ctx.tags.includes(`handover`);
    if (/shorten|https?:\/\/|ticket|issue|\bbug\b|\blink\b/.test(t)) {
      (Object.assign(o, { kind: `tools`, label: `AI Agent’s knowledge`, labelIcon: `library` }),
        o.steps.push(
          { type: `input`, text: e },
          {
            type: `noIntent`,
            considered: [
              [`tech-support`, 41],
              [`greetings`, 8],
            ],
          },
        ));
      let t = c
        ? [
            {
              name: `shorten_url`,
              plus: 0,
              src: `Linkly`,
              ok: !0,
              args: { url: c },
              res: { short_url: `lin.in/` + f(6) },
            },
            {
              name: `create_issue`,
              plus: 2,
              src: `Linear`,
              ok: !0,
              args: { title: `Shortened link requested`, team: `Support` },
              res: { id: `LIN-` + (400 + Math.floor(Math.random() * 99)), status: `Todo` },
            },
            {
              name: `list_labels`,
              plus: 0,
              src: `Hubspot_test_server`,
              ok: !1,
              args: { object: `ticket` },
              res: { error: `401 Unauthorized`, message: `Access token expired` },
            },
          ]
        : [
            {
              name: `create_issue`,
              plus: 2,
              src: `Linear`,
              ok: !0,
              args: { title: e.slice(0, 60), team: `Support` },
              res: { id: `LIN-` + (400 + Math.floor(Math.random() * 99)), status: `Todo` },
            },
            {
              name: `list_labels`,
              plus: 0,
              src: `Hubspot_test_server`,
              ok: !1,
              args: { object: `ticket` },
              res: { error: `401 Unauthorized`, message: `Access token expired` },
            },
            {
              name: `search_documentation_category`,
              plus: 1,
              src: `Intercom_main`,
              ok: !0,
              args: { query: e.slice(0, 40) },
              res: { results: 2 },
            },
          ];
      (o.steps.push({ type: `tools`, calls: t }, T()),
        (o.reply = c
          ? `Here is your shortened link:
${t[0].res.short_url}`
          : `I opened a ticket for you: ${t[0].res.id}. Our team will reply within one business day.`),
        (o.amendable = !0));
    } else
      /^\s*(hi|hello|hey|good (morning|afternoon|evening)|γεια)\b/.test(t)
        ? (Object.assign(o, { kind: `workflow`, label: `Greetings`, labelIcon: `locate-fixed` }),
          o.steps.push(
            { type: `input`, text: e },
            { type: `intent`, name: `greetings`, c: 100 },
            { type: `node`, name: `Greetings` },
          ),
          i.name && a.push(`Name`),
          (o.reply = i.name
            ? `Hello ${i.name}! What type of loan would you like?`
            : `Hello! What type of loan would you like?`),
          a.length && o.steps.push({ type: `context`, items: a }),
          o.steps.push({ type: `sent` }))
        : /loan|apply|interest|\brate|mortgage|credit|consumer/.test(t)
          ? (Object.assign(o, { kind: `kb`, label: g, labelIcon: `book-marked`, amendable: !0 }),
            o.steps.push(
              { type: `rephrase`, text: D(e) },
              {
                type: `noIntent`,
                considered: [
                  [`loan-types`, 59],
                  [`greetings`, 32],
                ],
              },
            ),
            /consumer|personal/.test(t)
              ? (o.steps.push(
                  { type: `multi` },
                  { type: `found` },
                  { type: `kb` },
                  {
                    type: `contents`,
                    mode: `retrieved`,
                    items: [
                      [`How to apply for a loan`, `Published`],
                      [`How can I get a loan?`, `Published`],
                      [`Consumer loans paused until the end of the month, notice for customers`, `Draft`],
                    ],
                  },
                ),
                (o.reply = `Hmm, unfortunately we have paused this type of loan until the end of the month.`))
              : (o.steps.push(
                  { type: `kb` },
                  {
                    type: `contents`,
                    mode: `selected`,
                    items: [
                      [`I want a loan`, `Published`],
                      [`Loan document`, `Draft`],
                      [`Loan process`, `Published`],
                    ],
                  },
                ),
                (o.reply = `We offer consumer, personal and car loans${i.name ? `, ` + i.name : ``}. Which one are you interested in?`)),
            a.length && o.steps.push({ type: `context`, items: a }),
            o.steps.push(T()))
          : /pay|debt|owe|plan|instal|balance|overdue|late|settle/.test(t)
            ? (Object.assign(o, {
                kind: `knowledge`,
                label: `AI Agent’s knowledge`,
                labelIcon: `library`,
                amendable: !0,
              }),
              o.steps.push(
                { type: `rephrase`, text: D(e) },
                {
                  type: `noIntent`,
                  considered: [
                    [`payment-plan`, 48],
                    [`billing`, 27],
                  ],
                },
                { type: `multi` },
                { type: `found` },
              ),
              i.days
                ? (o.reply = `Your balance of ${i.balance} is ${i.days} days overdue. I can split it into 3 or 6 monthly payments. Which works for you?`)
                : n[`User ID`]
                  ? (a.push(`User ID`),
                    (o.reply = `I found account ${n[`User ID`]}. I can split your balance into 3 or 6 monthly payments. Which works for you?`))
                  : (o.reply = `I can split your balance into 3 or 6 monthly payments. Which works for you?`),
              (C.flow = `plan`),
              n[`User email`] && (a.push(`User email`), (o.reply += ` I’ll send the details to ${n[`User email`]}.`)),
              a.length && o.steps.push({ type: `context`, items: a }),
              o.steps.push(T()))
            : (Object.assign(o, { kind: `unknown`, label: `Unknown`, labelIcon: `locate-fixed` }),
              o.steps.push(
                { type: `input`, text: e },
                {
                  type: `noIntent`,
                  considered: [
                    [`handover`, 14],
                    [`greetings`, 9],
                  ],
                },
              ),
              l
                ? (a.push(`Tag handover`),
                  o.steps.push({ type: `context`, items: a }, { type: `handover` }),
                  (o.reply = `Let me connect you with a colleague who can help with this.`))
                : (o.steps.push({ type: `node`, name: `Fallback` }),
                  a.length && o.steps.push({ type: `context`, items: a }),
                  (o.reply = `I am sorry I didn’t understand what you are referring to.`)),
              o.steps.push({ type: `sent` }));
    return o;
  }
  function D(e) {
    let t = e.trim().replace(/\s+/g, ` `);
    return (
      (t = t.charAt(0).toUpperCase() + t.slice(1)),
      /[.?!]$/.test(t) || (t += /^(can|could|how|what|when|why|is|do|does|where|which)\b/i.test(t) ? `?` : `.`),
      t
    );
  }
  function O(e, t, n) {
    let i = {
      id: `g` + f(6),
      time: t || /* @__PURE__ */ new Date(),
      user: e,
      reply: null,
      req: f(32),
      ui: { open: {}, incorrect: !1, tools: {} },
    };
    (C.groups.push(i), (C.selected = i.id));
    let o = () => {
      (Object.assign(i, E(e)), (C.busy = !1), A(!0), M(), W(), Y.on(`reply`, i));
    };
    if (n) {
      Object.assign(i, E(e));
      return;
    }
    ((C.busy = !0), W(), A(!0), M());
    let s = { None: 0, Low: 300, Medium: 700, High: 1200 }[C.model.effort] || 0;
    r.push(
      setTimeout(
        () => {
          a || o();
        },
        800 + Math.random() * 500 + s,
      ),
    );
  }
  function k(e) {
    return e.replace(/(lin\.in\/[a-z0-9]+)/gi, `<a href="#" data-action="fake-link">$1</a>`);
  }
  function A(e) {
    let t = c(`#log`);
    C.groups.length
      ? ((t.innerHTML = C.groups
          .map((e) => {
            let t = e.id === C.selected,
              n =
                e.reply == null
                  ? ``
                  : `<button class="link-btn" data-action="select" data-id="${e.id}">${u(e.labelIcon)}<span class="u">${l(e.label)}</span></button>`,
              r;
            return (
              (r =
                e.reply == null
                  ? `<div class="agent-row"><span class="aicon">${u(`zap`)}</span><div class="typing" aria-label="Agent is typing"><i></i><i></i><i></i></div></div>`
                  : e.ui.edit
                    ? `<div class="agent-row"><span class="aicon">${u(`zap`)}</span><div class="resp editor"><textarea id="ed-${e.id}" rows="3">${l(e.reply)}</textarea><div class="row"><button class="btn primary" data-action="save-answer" data-id="${e.id}">Save answer</button><button class="btn" data-action="cancel-answer" data-id="${e.id}">Cancel</button></div></div></div>`
                    : `<div class="agent-row"><span class="aicon">${u(`zap`)}</span><div class="resp"><p>${k(l(e.reply)).replace(/\n/g, `<br>`)}</p>${e.amendable ? `<button class="link-btn" data-action="amend-answer" data-id="${e.id}"><span class="u">${e.amended ? `Amended` : `Amend`}</span>${u(`pencil-line`)}</button>` : ``}</div></div>`),
              `<div class="divider"><span></span><time>${h(e.time)}</time><span></span></div>
      <div class="group${t ? ` sel` : ``}" data-action="select" data-id="${e.id}"><div class="glabel">${n}</div>
      <div class="msgs"><div class="user-row"><div class="bubble">${l(e.user)}</div></div>${r}</div></div>`
            );
          })
          .join(``)),
        e && (t.scrollTop = t.scrollHeight))
      : (t.innerHTML = `<div class="empty"><h2>Test AI Agent</h2><p>Start a test conversation by typing a message or selecting one of the suggested options</p>
      ${[
        [`👋 Hello`, `Hello`],
        [`I want a consumer loan`, `I want a consumer loan`],
        [`Can I set up a payment plan?`, `Can I set up a payment plan?`],
        [
          `Shorten a Notion link`,
          `I want you to shorten this link, https://www.notion.so/moveo-ai/MCP-in-Test-ai-agent-Notes-2e2ab3d2`,
        ],
      ]
        .map(
          ([e, t]) =>
            `<button class="suggest" data-action="suggest" data-text="${l(t)}"><span>${l(e)}</span>${u(`arrow-up`)}</button>`,
        )
        .join(``)}</div>`);
  }
  let re = [
    [`details`, `Details`],
    [`context`, `Context`],
    [`conversation`, `Conversation`],
    [`model`, `Model`],
  ];
  function j() {
    c(`#tabs`).innerHTML = re
      .map(
        ([e, t]) =>
          `<button class="tab" role="tab" aria-selected="${C.tab === e}" data-action="tab" data-tab="${e}">${t}</button>`,
      )
      .join(``);
  }
  function M() {
    j();
    let e = c(`#panel`),
      t = { details: P, context: z, conversation: B, model: V }[C.tab],
      n = e.scrollTop;
    ((e.innerHTML = t()),
      (e.scrollTop = n),
      c(`#shell`).classList.toggle(`no-panel`, !C.panelOpen),
      (c(`#openPanel`).hidden = C.panelOpen));
  }
  let N = () => C.groups.find((e) => e.id === C.selected);
  function P() {
    let e = N();
    return !e || e.reply == null
      ? `<div class="nodetails">${u(`info`)}<div><div class="t">No details available</div><p class="meta" style="margin-top:4px">${e ? `The AI agent is still working on this message.` : `Send a message to see each step the AI agent took to answer it.`}</p></div></div>`
      : `<div class="steps">${e.steps.map((t, n) => I(e, t, n, n === e.steps.length - 1)).join(``)}</div>`;
  }
  let F = (e, t, n = `Amend`) =>
    `<button class="link-btn" data-action="${e}" data-id="${t}"><span class="u">${n}</span>${u(`pencil-line`)}</button>`;
  function I(e, t, n, r) {
    let i = `circle-play`,
      a = ``,
      o = e.id,
      s = e.ui.open;
    switch (t.type) {
      case `input`:
        a = `<div class="chip"><span>${l(t.text)}</span></div>`;
        break;
      case `rephrase`:
        a = `<div class="stack6"><p class="meta">Rephrased by the AI agent${e.ui.rephAmended ? ` · amended by you` : ``}</p>${e.ui.reph ? `<div class="editor"><input id="rp-${o}" value="${l(t.text)}"><div class="row"><button class="btn primary" data-action="save-reph" data-id="${o}" data-i="${n}">Save</button><button class="btn" data-action="cancel-reph" data-id="${o}">Cancel</button></div></div>` : `<div class="chip">${u(`sparkles`)}<span>${l(t.text)}</span></div>`}</div>${e.ui.reph ? `` : F(`amend-reph`, o)}`;
        break;
      case `intent`:
        ((i = `locate-fixed`),
          (a = `<p class="meta">Intent <b>${l(t.name)}</b> selected by the AI Agent with ${t.c}% confidence</p>`));
        break;
      case `noIntent`:
        if (((i = `locate-fixed`), e.ui.assigned)) {
          a = `<div class="stack8"><p class="meta">Intent <b>${l(e.ui.assigned)}</b> assigned by you</p></div><button class="link-btn" data-action="undo-intent" data-id="${o}"><span class="u">Undo</span></button>`;
          break;
        }
        a = `<div class="stack8"><p class="meta">No intent was selected by the AI Agent</p>
        <button class="toggle" data-action="toggle" data-id="${o}" data-k="int" aria-expanded="${!!s.int}"><span class="grow">Intents considered:</span>${u(s.int ? `chevron-up` : `chevron-down`)}</button>
        ${s.int ? `<div class="considered">${t.considered.map(([e, t]) => `<p class="meta">Possible match: <b>${e}</b> ${t}% confidence</p>`).join(``)}</div>` : ``}</div>
        ${e.ui.pick ? `<div class="stack8"><p class="meta">Pick the intent this message should match</p><div class="picker">${_.map((e) => `<button data-action="pick-intent" data-id="${o}" data-v="${e}">${e}</button>`).join(``)}</div><div><button class="btn" data-action="cancel-pick" data-id="${o}">Cancel</button></div></div>` : F(`amend-intent`, o)}`;
        break;
      case `node`:
        ((i = `locate-fixed`),
          (a = `<p class="meta">Node <button class="inline-link" data-action="node" data-v="${l(t.name)}">${l(t.name)}</button> triggered</p>`));
        break;
      case `multi`:
        ((i = `library`), (a = `<p class="meta">Answer was generated from multiple sources</p>`));
        break;
      case `found`:
        ((i = `zap`), (a = `<p class="meta">Answer was found in AI agent’s knowledge</p>`));
        break;
      case `kb`:
        ((i = `book-marked`), (a = `<p class="meta">Knowledge base <b>${g}</b> triggered</p>`));
        break;
      case `contents`: {
        i = `search`;
        let n = e.ui.incorrect,
          r = (e, t) =>
            `<div class="citem"><span class="num">${t}</span><button class="ctitle" data-action="content" data-v="${l(e[0])}">${l(e[0])}</button><span class="status${e[1] === `Published` ? ` ok` : ``}">${e[1]}</span></div>`,
          c = `<div class="hrow"><p class="meta">${t.mode === `selected` ? `1 content was selected` : `${t.items.length} contents were retrieved`}</p><button class="link-btn${n ? ` muted` : ``}" data-action="mark-incorrect" data-id="${o}"><span class="u">${n ? `Marked as incorrect · Undo` : `Mark as incorrect`}</span></button></div>`,
          d;
        ((d =
          t.mode === `selected`
            ? r(t.items[0], 1) +
              `<div class="others"><button class="toggle" data-action="toggle" data-id="${o}" data-k="oth" aria-expanded="${!!s.oth}"><span class="grow">All other contents selected</span>${u(s.oth ? `chevron-up` : `chevron-down`)}</button></div>` +
              (s.oth
                ? `<div class="stack8" style="padding-left:24px">${t.items
                    .slice(1)
                    .map((e, t) => r(e, t + 2))
                    .join(``)}</div>`
                : ``)
            : t.items.map((e, t) => r(e, t + 1)).join(``)),
          (a = `<div class="stack8">${c}<div class="stack8${n ? ` struck` : ``}">${d}</div></div>`));
        break;
      }
      case `tools`: {
        i = `wrench`;
        let n = e.ui.incorrect;
        a = `<div class="stack8"><div class="hrow"><p class="meta">${t.calls.reduce((e, t) => e + 1 + t.plus, 0)} tools called</p><button class="link-btn${n ? ` muted` : ``}" data-action="mark-incorrect" data-id="${o}"><span class="u">${n ? `Marked as incorrect · Undo` : `Mark as incorrect`}</span></button></div>
        ${t.calls
          .map((t, n) => {
            let r = e.ui.tools[n];
            return `<div class="tool"><div class="tool-row"><code title="${t.name}">${t.name}</code>${t.plus ? `<span class="plus">+${t.plus}</span>` : ``}<span>from</span><span class="src">${t.src}</span>${t.ok ? `` : `<span class="status fail">failed</span>`}<button class="link-btn" data-action="tool" data-id="${o}" data-k="${n}" aria-expanded="${!!r}"><span class="u">${r ? `Collapse` : `Expand`}</span>${u(r ? `chevron-up` : `chevron-down`)}</button></div>${
              r
                ? `<pre>${l(
                    `// request
` +
                      JSON.stringify(t.args, null, 2) +
                      `

// response
` +
                      JSON.stringify(t.res, null, 2),
                  )}</pre>`
                : ``
            }</div>`;
          })
          .join(``)}</div>`;
        break;
      }
      case `context`:
        ((i = `braces`),
          (a = `<div class="stack8"><p class="meta">Context used</p><div class="tags-inline">${t.items.map((e) => `<span class="chip"><span>${l(e)}</span></span>`).join(``)}</div></div>`));
        break;
      case `handover`:
        ((i = `headset`), (a = `<p class="meta">Conversation handed over to a human agent</p>`));
        break;
      case `sent`:
        ((i = `type`), (a = `<p class="meta">Text message sent</p>`));
        break;
      case `llm`:
        ((i = `type`),
          (a = `<p class="meta">Text response composed by ${t.model ? `<b>${l(t.model)}</b>` : `LLM`}${t.effort && t.effort !== `None` ? ` with ${t.effort.toLowerCase()} reasoning effort` : ``}</p>`));
    }
    return `<div class="step${r ? ` last` : ``}"><div class="rail">${u(i)}<span class="line"></span></div><div class="sbody">${a}</div></div>`;
  }
  function L(e) {
    let t = C.q.trim().toLowerCase();
    if (e === `bundle`)
      return (
        v
          .map((e) => {
            let n = e.items.filter((e) => !t || e.name.toLowerCase().includes(t));
            return n.length
              ? `<div class="pgroup">${e.env}</div>` +
                  n
                    .map(
                      (e) =>
                        `<button class="opt${C.ctx.bundle === e.id ? ` on` : ``}" data-action="pick-bundle" data-v="${e.id}"><span class="grow">${l(e.name)}</span><span class="ext" title="Open bundle">${u(`external-link`)}</span></button>`,
                    )
                    .join(``)
              : ``;
          })
          .join(``) || `<div class="pempty">No bundles match “${l(C.q)}”</div>`
      );
    if (e.startsWith(`var:`)) {
      let n = e.slice(4),
        r = C.ctx.vars.filter((e) => e.id !== n).map((e) => e.key),
        i = y
          .filter((e) => !r.includes(e) && (!t || e.toLowerCase().includes(t)))
          .map((e) => `<button class="opt" data-action="pick-var" data-id="${n}" data-v="${l(e)}">${l(e)}</button>`)
          .join(``);
      return (
        t &&
          !y.some((e) => e.toLowerCase() === t) &&
          (i += `<button class="opt" data-action="pick-var" data-id="${n}" data-v="${l(C.q.trim())}">${u(`plus`)}Use “${l(C.q.trim())}”</button>`),
        i || `<div class="pempty">No variables left</div>`
      );
    }
    if (e === `tags`) {
      let e = b
        .filter((e) => !C.ctx.tags.includes(e) && (!t || e.includes(t)))
        .map((e) => `<button class="opt" data-action="pick-tag" data-v="${e}">${e}</button>`)
        .join(``);
      return (
        t &&
          !b.includes(t) &&
          !C.ctx.tags.includes(t) &&
          (e += `<button class="opt" data-action="pick-tag" data-v="${l(t)}">${u(`plus`)}Add tag “${l(t)}”</button>`),
        e || `<div class="pempty">Type to add a tag</div>`
      );
    }
    return e === `model`
      ? ee
          .map(
            (e) =>
              `<button class="opt${C.model.name === e ? ` on` : ``}" data-action="pick-model" data-v="${e}"><span class="grow">${e}</span>${C.model.name === e ? `<span class="ck">${u(`check`)}</span>` : ``}</button>`,
          )
          .join(``)
      : e === `effort`
        ? x
            .map(
              (e) =>
                `<button class="opt${C.model.effort === e ? ` on` : ``}" data-action="pick-effort" data-v="${e}"><span class="grow">${e}</span>${C.model.effort === e ? `<span class="ck">${u(`check`)}</span>` : ``}</button>`,
            )
            .join(``)
        : ``;
  }
  function R(e, t, n, r) {
    return C.open === e
      ? `<div class="pop${r ? ` narrow` : ``}" data-pop>${t ? `<div class="psearch">${u(`search`)}<input id="ddq" data-dd="${e}" placeholder="${n}" value="${l(C.q)}" autocomplete="off"></div>` : ``}<div id="ddlist">${L(e)}</div></div>`
      : ``;
  }
  function z() {
    let e = C.ctx,
      t = w(),
      n = e.vars.some((e) => e.key || e.value),
      r = t
        ? `<div class="trigger" role="button" tabindex="0" data-action="dd" data-v="bundle" aria-expanded="${C.open === `bundle`}"><span class="val">${l(t.name)} - ${t.env}</span><button class="trash" data-action="remove-bundle" title="Remove bundle" aria-label="Remove bundle">${u(`trash-2`)}</button></div>`
        : `<button class="trigger" data-action="dd" data-v="bundle" aria-expanded="${C.open === `bundle`}"><span class="val ph">Select a bundle…</span>${u(C.open === `bundle` ? `chevron-up` : `chevron-down`)}</button>`,
      i = e.vars
        .map((e) => {
          let t = `<button class="lockb${e.locked ? ` on` : ``}" data-action="lock" data-id="${e.id}" title="${e.locked ? `Kept when the conversation restarts` : `Keep this value when the conversation restarts`}" aria-pressed="${e.locked}">${u(e.locked ? `lock` : `lock-open`)}</button>`,
            n = `<div class="dd"><button class="trigger" data-action="dd" data-v="var:${e.id}" aria-expanded="${C.open === `var:` + e.id}"><span class="val${e.key ? `` : ` ph`}">${l(e.key || `Select variable…`)}</span>${u(C.open === `var:` + e.id ? `chevron-up` : `chevron-down`)}</button>${R(`var:` + e.id, !0, `Search variable…`, !0)}</div>`,
            r = `<button class="del" data-action="remove-var" data-id="${e.id}" title="Remove variable" aria-label="Remove variable">${u(`trash-2`)}</button>`;
          return e.expanded
            ? `<div class="vrow wide">${t}${n}${r}<span></span><div class="vta"><textarea data-val="${e.id}" placeholder="Type value…">${l(e.value)}</textarea><button class="exp" data-action="expand" data-id="${e.id}" title="Collapse" aria-label="Collapse value">${u(`minimize-2`)}</button></div></div>`
            : `<div class="vrow">${t}${n}<div class="vin"><input data-val="${e.id}" value="${l(e.value)}" placeholder="Type value…"><button class="exp" data-action="expand" data-id="${e.id}" title="Expand" aria-label="Expand value">${u(`maximize-2`)}</button></div>${r}</div>`;
        })
        .join(``);
    return `
  <div class="field"><label class="flabel">Bundle</label><div class="dd">${r}${R(`bundle`, !0, `Search bundle…`)}</div>
    <p class="help">Automatically import a set of variables through a bundle. Create or upload a bundle <button data-action="here">here</button></p></div>
  <div class="field"><div class="flabel">Context variables <span class="tip" tabindex="0">${u(`info`)}<span class="bubble-tip">Values you set here are available to the AI agent for this test conversation only.</span></span><span class="grow"></span><button class="clearall" id="clearAll" data-action="clear-all" ${n ? `` : `hidden`}>${u(`refresh-cw`)}Clear all</button></div>
    <div class="drop" id="drop">${u(`upload`)}<div class="t">Drag and drop file or <button data-action="browse">Browse</button></div><div class="s">Supported file types: .csv</div></div>
    ${e.csvError ? `<p class="err">${l(e.csvError)}</p>` : ``}
    <div class="vars">${i}<button class="link-btn add" data-action="add-var">${u(`plus`)}<span class="u">Add another</span></button></div></div>
  <div class="field"><label class="flabel">Tags</label><div class="dd"><button class="trigger" data-action="dd" data-v="tags" aria-expanded="${C.open === `tags`}"><span class="val ph">Select…</span>${u(C.open === `tags` ? `chevron-up` : `chevron-down`)}</button>${R(`tags`, !0, `Search or type to add…`)}</div>
    ${e.tags.length ? `<div class="tagchips">${e.tags.map((e) => `<span class="tagchip">${l(e)}<button data-action="remove-tag" data-v="${l(e)}" aria-label="Remove ${l(e)}">${u(`x`)}</button></span>`).join(``)}</div>` : ``}</div>`;
  }
  function B() {
    let e = N(),
      t = (e, t, n) =>
        `<div class="field"><div class="flabel">${e}</div><div class="idbox"><span>${t}</span><button data-action="copy" data-v="${t}" data-k="${n}" title="Copy" aria-label="Copy ${e}">${u(C.copied === n ? `check` : `copy`)}</button></div></div>`;
    return t(`Conversation ID`, C.convId, `c`) + (e ? t(`Request ID`, e.req, `r`) : ``);
  }
  function V() {
    let e = C.model;
    return `<div class="field"><div class="flabel">Model</div><div class="mrow"><div class="dd"><button class="trigger" data-action="dd" data-v="model" aria-expanded="${C.open === `model`}"><span class="val${e.name ? `` : ` ph`}">${e.name || `Select a model…`}</span>${u(C.open === `model` ? `chevron-up` : `chevron-down`)}</button>${R(`model`)}</div>${e.name ? `<button class="link-btn" data-action="clear-model">${u(`rotate-ccw`)}<span class="u">Clear</span></button>` : ``}</div>
    <p class="help">${e.name ? `This model will override the configured chain for this conversation` : `Pick a model to override the configured chain for this conversation`}</p></div>
  <div class="field"><div class="flabel">Reasoning effort <span class="tip" tabindex="0">${u(`info`)}<span class="bubble-tip">Reasoning effort controls how much thinking the model does before answering. Higher effort gives more accurate, detailed responses but may be slower.</span></span></div>
    <div class="mrow"><div class="dd"><button class="trigger" data-action="dd" data-v="effort" aria-expanded="${C.open === `effort`}"><span class="val">${e.effort}</span>${u(C.open === `effort` ? `chevron-up` : `chevron-down`)}</button>${R(`effort`)}</div><span style="width:56px"></span></div></div>`;
  }
  let H;
  function U(e) {
    let t = c(`#toast`);
    ((t.textContent = e),
      t.classList.add(`show`),
      clearTimeout(H),
      (H = setTimeout(() => t.classList.remove(`show`), 2200)));
  }
  function W() {
    c(`#send`).disabled = C.busy;
  }
  function ie() {
    let e = c(`#clearAll`);
    e && (e.hidden = !C.ctx.vars.some((e) => e.key || e.value));
  }
  function G(e) {
    if (((C.open = C.open === e ? null : e), (C.q = ``), M(), C.open)) {
      let e = c(`#ddq`);
      e && e.focus();
    }
  }
  function K(e) {
    ((e = (e || ``).trim()),
      e &&
        !C.busy &&
        ((c(`#input`).value = ``), ae(), (c(`#emojiPop`).innerHTML = ``), C.tab === `context` || C.tab, O(e)));
  }
  function ae() {
    let e = c(`#input`);
    ((e.style.height = `auto`), (e.style.height = Math.min(e.scrollHeight, 120) + `px`));
  }
  function oe(e) {
    let t = e
      .split(/\r?\n/)
      .map((e) => e.trim())
      .filter(Boolean);
    if (!t.length) return null;
    /^"?(variable|key|name)"?\s*,/i.test(t[0]) && t.shift();
    let n = [];
    for (let e of t) {
      let t = e.indexOf(`,`);
      if (t < 1) return null;
      let r = e.slice(0, t).replace(/^"|"$/g, ``).trim(),
        i = e
          .slice(t + 1)
          .replace(/^"|"$/g, ``)
          .trim();
      if (!r || !i) return null;
      n.push([r, i]);
    }
    return n.length ? n : null;
  }
  function se(e) {
    if (!e) return;
    if (!/\.csv$/i.test(e.name)) {
      ((C.ctx.csvError = `Invalid file type. Upload a .csv file.`), M());
      return;
    }
    let t = new FileReader();
    ((t.onload = () => {
      let n = oe(String(t.result));
      n
        ? ((C.ctx.csvError = ``),
          (C.ctx.vars = C.ctx.vars.filter((e) => e.key || e.value)),
          n.forEach(([e, t]) => {
            let n = C.ctx.vars.find((t) => t.key === e);
            n ? (n.value = t) : C.ctx.vars.push(S(e, t));
          }),
          M(),
          U(`${n.length} variable${n.length > 1 ? `s` : ``} imported from ${e.name}`))
        : ((C.ctx.csvError = `Invalid CSV format. Use two columns: variable, value.`), M());
    }),
      t.readAsText(e));
  }
  (o(`click`, (t) => {
    let n = t.target.closest(`.dd`);
    if (
      (C.open && !n && ((C.open = null), (C.q = ``), M()),
      !t.target.closest(`.opts`) && !t.target.closest(`#emojiPop`) && (c(`#emojiPop`).innerHTML = ``),
      t.target.closest(`textarea,input`))
    )
      return;
    let r = t.target.closest(`[data-action]`);
    if (!r) return;
    let a = r.dataset.action,
      o = r.dataset.id,
      s = r.dataset.v,
      l = o && C.groups.find((e) => e.id === o);
    switch ((r.tagName === `A` && t.preventDefault(), a)) {
      case `send`:
        K(c(`#input`).value);
        break;
      case `suggest`:
        K(r.dataset.text);
        break;
      case `select`:
        (C.selected !== o && ((C.selected = o), A()),
          (C.panelOpen = !0),
          C.tab !== `details` && C.tab !== `conversation` && (C.tab = `details`),
          M());
        break;
      case `reset`:
        ((C.groups = []),
          (C.selected = null),
          (C.flow = null),
          (C.convId = p()),
          (C.busy = !1),
          W(),
          (C.ctx.vars = C.ctx.vars.filter((e) => e.locked)),
          C.ctx.vars.length || (C.ctx.vars = [S()]),
          A(),
          M(),
          U(`Conversation restarted`));
        break;
      case `open-panel`:
        ((C.panelOpen = !0), M());
        break;
      case `close-panel`:
        ((C.panelOpen = !1), M());
        break;
      case `tab`:
        ((C.tab = r.dataset.tab), (C.open = null), M(), Y.on(`tab`, C.tab));
        break;
      case `amend-answer`:
        ((l.ui.edit = !0),
          A(),
          setTimeout(() => {
            let e = c(`#ed-` + o);
            e && (e.focus(), e.setSelectionRange(e.value.length, e.value.length));
          }));
        break;
      case `cancel-answer`:
        ((l.ui.edit = !1), A());
        break;
      case `save-answer`: {
        let e = c(`#ed-` + o).value.trim();
        (e && ((l.reply = e), (l.amended = !0)),
          (l.ui.edit = !1),
          A(),
          U(`Answer amended. The AI agent will learn from it.`),
          Y.on(`amend`));
        break;
      }
      case `amend-reph`:
        ((l.ui.reph = !0), M(), setTimeout(() => c(`#rp-` + o)?.focus()));
        break;
      case `cancel-reph`:
        ((l.ui.reph = !1), M());
        break;
      case `save-reph`: {
        let e = c(`#rp-` + o).value.trim();
        (e && ((l.steps[+r.dataset.i].text = e), (l.ui.rephAmended = !0)),
          (l.ui.reph = !1),
          M(),
          U(`Rephrase amended`));
        break;
      }
      case `amend-intent`:
        ((l.ui.pick = !0), M());
        break;
      case `cancel-pick`:
        ((l.ui.pick = !1), M());
        break;
      case `pick-intent`:
        ((l.ui.assigned = s),
          (l.ui.pick = !1),
          l.kind === `unknown` && (l.label = s),
          M(),
          A(),
          U(`Message added to intent “${s}”`));
        break;
      case `undo-intent`:
        (l.kind === `unknown` && (l.label = `Unknown`), (l.ui.assigned = null), M(), A());
        break;
      case `toggle`:
        ((l.ui.open[r.dataset.k] = !l.ui.open[r.dataset.k]), M());
        break;
      case `tool`:
        ((l.ui.tools[r.dataset.k] = !l.ui.tools[r.dataset.k]), M());
        break;
      case `mark-incorrect`:
        ((l.ui.incorrect = !l.ui.incorrect), M(), l.ui.incorrect && U(`Marked as incorrect`));
        break;
      case `node`:
        U(`Opening the “${s}” dialog`);
        break;
      case `content`:
        U(`Opening “${s}”`);
        break;
      case `fake-link`:
        U(`Link copied`);
        break;
      case `dd`:
        G(s);
        break;
      case `pick-bundle`:
        if (t.target.closest(`.ext`)) {
          U(`Opening bundle in a new tab`);
          break;
        }
        ((C.ctx.bundle = s), (C.open = null), M(), U(`Bundle “${w().name}” applied`), Y.on(`bundle`, s));
        break;
      case `remove-bundle`:
        (t.stopPropagation(), (C.ctx.bundle = null), (C.open = null), M());
        break;
      case `here`:
        U(`Opening context bundles`);
        break;
      case `pick-var`: {
        let t = C.ctx.vars.find((e) => e.id === o);
        ((t.key = s), (C.open = null), M(), e.querySelector(`[data-val="${o}"]`)?.focus());
        break;
      }
      case `lock`: {
        let e = C.ctx.vars.find((e) => e.id === o);
        ((e.locked = !e.locked), M());
        break;
      }
      case `expand`: {
        let t = C.ctx.vars.find((e) => e.id === o);
        ((t.expanded = !t.expanded),
          M(),
          setTimeout(() => {
            let t = e.querySelector(`[data-val="${o}"]`);
            t && t.focus();
          }));
        break;
      }
      case `remove-var`:
        ((C.ctx.vars = C.ctx.vars.filter((e) => e.id !== o)), C.ctx.vars.length || (C.ctx.vars = [S()]), M());
        break;
      case `add-var`:
        (C.ctx.vars.push(S()), M());
        break;
      case `clear-all`:
        ((C.ctx.vars = [S()]), (C.ctx.csvError = ``), M());
        break;
      case `browse`:
        c(`#csvInput`).click();
        break;
      case `pick-tag`:
        (C.ctx.tags.includes(s) || C.ctx.tags.push(s), (C.q = ``), (C.open = null), M());
        break;
      case `remove-tag`:
        ((C.ctx.tags = C.ctx.tags.filter((e) => e !== s)), M());
        break;
      case `pick-model`:
        ((C.model.name = s), (C.open = null), M());
        break;
      case `clear-model`:
        ((C.model.name = null), M());
        break;
      case `pick-effort`:
        ((C.model.effort = s), (C.open = null), M());
        break;
      case `copy`:
        try {
          navigator.clipboard.writeText(s);
        } catch {}
        ((C.copied = r.dataset.k),
          M(),
          U(`Copied to clipboard`),
          setTimeout(() => {
            ((C.copied = null), C.tab === `conversation` && M());
          }, 1500));
        break;
      case `emoji`: {
        let e = c(`#emojiPop`);
        e.innerHTML = e.innerHTML
          ? ``
          : `<div class="emoji-pop">${[`👋`, `👍`, `🙏`, `😊`, `🤔`].map((e) => `<button data-action="emo" data-v="${e}">${e}</button>`).join(``)}</div>`;
        break;
      }
      case `emo`: {
        let e = c(`#input`);
        ((e.value += s), e.focus(), (c(`#emojiPop`).innerHTML = ``));
        break;
      }
      case `attach`:
        U(`Attachments aren’t available in test mode`);
        break;
      case `mic`:
        U(`Voice input isn’t available in test mode`);
    }
  }),
    o(`keydown`, (e) => {
      if (
        (e.target.id === `input` && e.key === `Enter` && !e.shiftKey && (e.preventDefault(), K(e.target.value)),
        e.key === `Escape` && C.open && ((C.open = null), M()),
        e.target.id === `ddq` && e.key === `Enter`)
      ) {
        e.preventDefault();
        let t = c(`#ddlist .opt`);
        t && t.click();
      }
      e.target.matches(`.trigger[role="button"]`) &&
        (e.key === `Enter` || e.key === ` `) &&
        (e.preventDefault(), G(`bundle`));
    }),
    o(`input`, (e) => {
      if (
        (e.target.id === `input` && ae(),
        e.target.id === `ddq` && ((C.q = e.target.value), (c(`#ddlist`).innerHTML = L(e.target.dataset.dd))),
        e.target.dataset.val)
      ) {
        let t = C.ctx.vars.find((t) => t.id === e.target.dataset.val);
        t && ((t.value = e.target.value), ie());
      }
    }),
    o(`dragover`, (e) => {
      let t = e.target.closest && e.target.closest(`#drop`);
      t && (e.preventDefault(), t.classList.add(`over`));
    }),
    o(`dragleave`, (e) => {
      let t = e.target.closest && e.target.closest(`#drop`);
      t && t.classList.remove(`over`);
    }),
    o(`drop`, (e) => {
      let t = e.target.closest && e.target.closest(`#drop`);
      t && (e.preventDefault(), t.classList.remove(`over`), se(e.dataTransfer.files[0]));
    }),
    c(`#csvInput`).addEventListener(`change`, (e) => {
      (se(e.target.files[0]), (e.target.value = ``));
    }));
  let q = (e) => `${m[e.getMonth()]} ${e.getDate()}, ${e.getFullYear()}`,
    ce = (e) => `€` + e.toLocaleString(`en-US`, { minimumFractionDigits: e % 1 ? 2 : 0, maximumFractionDigits: 2 });
  function le() {
    return C.flow === `plan`
      ? [[`3 monthly payments`], [`6 monthly payments`], [`I can’t pay right now`]]
      : C.flow === `ptp`
        ? [[`I’ll pay in 10 days`], [`I’ll pay next month`]]
        : null;
  }
  function ue(e) {
    let t = /* @__PURE__ */ new Date(),
      n = e.match(/(\d+)\s*(day|week|month)s?/);
    if (n) {
      let e = +n[1];
      return (
        n[2] === `month` ? t.setMonth(t.getMonth() + e) : t.setDate(t.getDate() + e * (n[2] === `week` ? 7 : 1)),
        t
      );
    }
    return /tomorrow/.test(e)
      ? (t.setDate(t.getDate() + 1), t)
      : /next week|in a week/.test(e)
        ? (t.setDate(t.getDate() + 7), t)
        : /end of (the )?month/.test(e)
          ? new Date(t.getFullYear(), t.getMonth() + 1, 0)
          : /next month|in a month/.test(e)
            ? (t.setMonth(t.getMonth() + 1), t)
            : null;
  }
  function de(e, t, n, r, i, a) {
    let o = r.name ? `, ${r.name}` : ``,
      s = r.balance ? parseFloat(r.balance.replace(/[^0-9.]/g, ``)) : 0,
      c = r.name || n[`User ID`] || `test-user`;
    if (C.flow === `plan`) {
      let n = /(can.?t|cannot|unable|not able|no money|don.?t have)/.test(t),
        l = /\b(3|three)\b/.test(t) ? 3 : /\b(6|six)\b/.test(t) ? 6 : 0;
      if (!n && !l) return null;
      if ((r.balance && i.push(`Balance`), n))
        return (
          (C.flow = `ptp`),
          Object.assign(a, { kind: `ptpAsk`, label: `Promise to pay`, labelIcon: `locate-fixed`, amendable: !0 }),
          a.steps.push(
            { type: `input`, text: e },
            { type: `intent`, name: `cant-pay`, c: 91 },
            { type: `node`, name: `Promise to pay` },
          ),
          (a.reply = `No problem${o}. When do you think you can pay? Pick an option or tell me a date.`),
          i.length && a.steps.push({ type: `context`, items: i }),
          a.steps.push({ type: `sent` }),
          a
        );
      C.flow = null;
      let u = /* @__PURE__ */ new Date();
      u.setMonth(u.getMonth() + 1);
      let d = s ? ce(Math.round((s / l) * 100) / 100) : ``;
      return (
        Object.assign(a, { kind: `plan`, label: `Instalment plan`, labelIcon: `locate-fixed`, amendable: !0 }),
        a.steps.push(
          { type: `input`, text: e },
          { type: `intent`, name: `payment-plan`, c: 96 },
          { type: `node`, name: `Instalment plan` },
          {
            type: `tools`,
            calls: [
              {
                name: `create_payment_plan`,
                plus: 0,
                src: `Collections_API`,
                ok: !0,
                args: { customer: c, balance: r.balance || null, instalments: l },
                res: { plan_id: `PP-` + f(5).toUpperCase(), instalment: d || null, first_due: q(u) },
              },
            ],
          },
        ),
        (a.reply = d
          ? `Done${o}. You’ll pay ${l} monthly instalments of ${d}, starting ${q(u)}. I’ll text you the schedule.`
          : `Done${o}. Your ${l}-month plan starts on ${q(u)}. I’ll text you the schedule.`),
        i.length && a.steps.push({ type: `context`, items: i }),
        a.steps.push({ type: `sent` }),
        a
      );
    }
    if (C.flow === `ptp`) {
      let n = ue(t);
      ((C.flow = null),
        r.balance && i.push(`Balance`),
        Object.assign(a, { kind: `promise`, label: `Promise to pay`, labelIcon: `locate-fixed`, amendable: !0 }),
        a.steps.push(
          { type: `input`, text: e },
          { type: `intent`, name: `promise-to-pay`, c: 94 },
          { type: `node`, name: `Promise to pay` },
          {
            type: `tools`,
            calls: [
              {
                name: `log_promise_to_pay`,
                plus: 0,
                src: `Collections_API`,
                ok: !0,
                args: { customer: c, amount: r.balance || null, date: n ? q(n) : e },
                res: { status: `recorded`, reminder: n ? q(/* @__PURE__ */ new Date(n.getTime() - 864e5)) : null },
              },
            ],
          },
        ));
      let s = r.balance ? ` ${r.balance}` : ``;
      return (
        (a.reply = n
          ? `Thanks${o}. I’ve noted your promise to pay${s} by ${q(n)}. I’ll send you a reminder the day before.`
          : `Thanks${o}. I’ve noted “${e}” as your promise to pay. A colleague will confirm the date with you.`),
        i.length && a.steps.push({ type: `context`, items: i }),
        a.steps.push({ type: `sent` }),
        a
      );
    }
    return null;
  }
  let J = [
      {
        say: [
          [`👋 Hello`, `Hello`],
          [`Hi there`, `Hi there`],
        ],
        done: (e, t) => e === `reply` && t.kind === `workflow`,
      },
      {
        say: [[`I want a consumer loan`], [`Do you offer personal loans?`]],
        done: (e, t) => e === `reply` && t.kind === `kb`,
      },
      { target: `amend`, done: (e) => e === `amend` },
      { target: `bundle`, done: (e) => e === `bundle` },
      {
        say: [[`Can I set up a payment plan?`], [`How much do I owe?`]],
        done: (e, t) => e === `reply` && t.kind === `knowledge`,
      },
      {
        say: [[`Can I set up a payment plan?`]],
        done: (e, t) => e === `reply` && (t.kind === `plan` || t.kind === `promise`),
      },
      {
        say: [
          [`Open a ticket for my billing issue`],
          [`Shorten a Notion link`, `Shorten this link: https://www.notion.so/moveo-ai/agent-notes`],
        ],
        done: (e, t) => e === `reply` && t.kind === `tools`,
      },
    ],
    Y = {
      i: 0,
      chipKey: ``,
      sides: [],
      avoid: [],
      on(e, n) {
        if (
          (e === `reply` && C.tab !== `details` && C.tab !== `conversation` && ((C.tab = `details`), me()),
          !t.showGuide)
        ) {
          this.chips();
          return;
        }
        let r = J[this.i];
        (r && r.done(e, n) && this.i++, this.render());
      },
      render() {
        (this.chips(), this.paint());
      },
      chips() {
        let e = c(`#chips`),
          n = J[this.i],
          r = C.busy ? null : le(),
          i = r || (t.showGuide && n && n.say && !C.busy ? n.say : null),
          a = i ? (r ? `f` + C.flow : `s` + this.i) : ``;
        if (
          a !== this.chipKey &&
          ((this.chipKey = a),
          (e.innerHTML = i
            ? `<span class="pill-pointer" aria-hidden="true">${u(`arrow-up`)}</span>` +
              i
                .map(
                  ([e, t], n) =>
                    `<button class="qchip" style="animation-delay:${n * 70}ms" data-action="g-say" data-text="${l(t || e)}">${l(e)}</button>`,
                )
                .join(``)
            : ``),
          i)
        ) {
          let e = c(`#log`);
          e.scrollTop = e.scrollHeight;
        }
      },
      paint() {
        e.querySelectorAll(`.coach`).forEach((e) => e.classList.remove(`coach`));
        let n = c(`#gtip`),
          r = J[this.i];
        if (!t.showGuide || !r || !r.target) {
          n.hidden = !0;
          return;
        }
        let i = null,
          a = ``;
        if (((this.sides = [`top`, `bottom`, `right`, `left`]), (this.avoid = []), r.target === `amend`)) {
          if (C.groups.some((e) => e.ui.edit)) {
            n.hidden = !0;
            return;
          }
          let t = e.querySelectorAll(`[data-action="amend-answer"]`);
          ((i = t[t.length - 1]),
            (a = `This reply used a Draft source. Click Amend to fix it.`),
            (this.sides = [`right`, `top`, `bottom`]));
          let r = i && i.closest(`.resp`)?.querySelector(`p`);
          r && (this.avoid = [r]);
        }
        if (r.target === `bundle`) {
          if (!C.panelOpen) ((i = c(`#openPanel`)), (a = `Open the details panel`), (this.sides = [`bottom`, `left`]));
          else if (C.tab !== `context`)
            ((i = c(`[data-tab="context"]`)),
              (a = `Load a test customer from the Context tab`),
              (this.sides = [`bottom`, `top`, `left`]));
          else if (C.open === `bundle`) {
            ((i = c(`.opt[data-v="b1"]`)),
              (a = `Pick “Overdue 30+ days”`),
              (this.sides = [`left`, `right`, `bottom`, `top`]));
            let e = c(`.pop`);
            e && (this.avoid = [e]);
          } else {
            ((i = c(`.trigger[data-v="bundle"]`)),
              (a = `Choose a bundle to load the customer’s name, balance and days overdue`),
              (this.sides = [`left`, `top`, `bottom`]));
            let e = i.closest(`.field`)?.querySelector(`.help`);
            e && (this.avoid = [e]);
          }
        }
        i
          ? (i.classList.add(`coach`),
            (n.innerHTML = `<span>${l(a)}</span><button class="gskip" data-action="g-skip">Skip</button>`),
            (n.hidden = !1),
            fe())
          : (n.hidden = !0);
      },
    };
  function fe() {
    let t = c(`#gtip`),
      n = e.querySelector(`.coach`);
    if (!n || t.hidden) return;
    let r = c(`#shell`).getBoundingClientRect(),
      i = n.getBoundingClientRect(),
      a = n.closest(`.log,.panel,.pop`);
    if (a) {
      let e = a.getBoundingClientRect();
      if (i.bottom < e.top + 4 || i.top > e.bottom - 4) {
        t.style.visibility = `hidden`;
        return;
      }
    }
    t.style.visibility = ``;
    let o = (e) => ({ l: e.left - r.left, t: e.top - r.top, r: e.right - r.left, b: e.bottom - r.top }),
      s = (e) => {
        if (e.tagName === `P`) {
          let t = document.createRange();
          return (t.selectNodeContents(e), [...t.getClientRects()]);
        }
        return [e.getBoundingClientRect()];
      },
      l = o(i),
      u = [l, ...Y.avoid.flatMap(s).map(o)],
      d = t.offsetWidth,
      f = t.offsetHeight,
      p = r.width,
      m = r.height,
      h = (l.l + l.r) / 2,
      g = (l.t + l.b) / 2,
      _ = (e, t, n) => Math.max(t, Math.min(n, e)),
      v = null;
    for (let e of Y.sides) {
      let t, n, r;
      (e === `top`
        ? ((t = h - d / 2), (n = l.t - 12 - f), (r = n >= 8))
        : e === `bottom`
          ? ((t = h - d / 2), (n = l.b + 12), (r = n + f <= m - 8))
          : e === `right`
            ? ((t = l.r + 12), (n = g - 16), (r = t + d <= p - 8))
            : ((t = l.l - 12 - d), (n = g - 16), (r = t >= 8)),
        e === `top` || e === `bottom` ? (t = _(t, 8, p - d - 8)) : (n = _(n, 8, m - f - 8)));
      let i = 0;
      for (let e of u)
        i +=
          Math.max(0, Math.min(t + d, e.r) - Math.max(t, e.l)) * Math.max(0, Math.min(n + f, e.b) - Math.max(n, e.t));
      i < 60 && (i = 0);
      let a = (r ? 0 : 1e7) + i;
      if (((!v || a < v.score) && (v = { score: a, side: e, x: t, y: n }), a === 0)) break;
    }
    ((t.style.left = v.x + `px`),
      (t.style.top = v.y + `px`),
      (t.className = `gtip s-` + v.side),
      t.style.setProperty(`--ax`, _(h - v.x, 14, d - 14) + `px`),
      t.style.setProperty(`--ay`, _(g - v.y, 14, f - 14) + `px`));
  }
  let pe = A;
  A = function (e) {
    (pe(e), Y.paint());
  };
  let me = M;
  M = function () {
    (me(), Y.paint());
  };
  let he = W;
  W = function () {
    (he(), Y.chips());
  };
  let X = () => {
    e.querySelector(`.coach`) && fe();
  };
  (e.addEventListener(`scroll`, X, !0), n.push([`scroll-capture`, X]));
  let Z = null;
  try {
    ((Z = new ResizeObserver(X)), Z.observe(c(`#shell`)));
  } catch {}
  if (
    (o(`click`, (e) => {
      let n = e.target.closest(`[data-action]`);
      if (!n) return;
      let r = n.dataset.action;
      (r === `g-say` && K(n.dataset.text),
        r === `g-skip` && (Y.i++, Y.render()),
        r === `reset` &&
          t.showGuide &&
          ((C.ctx.bundle = null),
          (C.ctx.tags = []),
          (C.tab = `details`),
          (C.panelOpen = !0),
          (Y.i = 0),
          (Y.chipKey = `x`),
          M(),
          Y.render()));
    }),
    (c(`#agentName`).textContent = t.agentName || ``),
    t.showGuide && c(`.wrap`)?.classList.add(`guided`),
    d(),
    t.seedConversation)
  ) {
    let e = Date.now();
    (O(`Hello I want a loan`, /* @__PURE__ */ new Date(e - 24e4), !0),
      O(`I have a special request for mr. Kyriakos`, /* @__PURE__ */ new Date(e - 18e4), !0),
      (C.selected = C.groups[0].id));
  }
  (A(!0), M(), W(), Y.render());
  let Q = () => {
    (e.removeEventListener(`scroll`, X, !0), Z && Z.disconnect());
  };
  return () => {
    ((a = !0), n.forEach(([t, n]) => e.removeEventListener(t, n)), r.forEach(clearTimeout), Q());
  };
}
