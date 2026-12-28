// @ts-nocheck
// Restored from the published Framer site, so the short variable names are the bundler's.
let W = {
    info: `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>`,
    timer: `<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>`,
    locate: `<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>`,
    help: `<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>`,
    chev: `<path d="m6 9 6 6 6-6"/>`,
    trash: `<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>`,
    eye: `<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>`,
    check: `<path d="M20 6 9 17l-5-5"/>`,
    search: `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,
    del: `<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/>`,
    plus: `<path d="M5 12h14"/><path d="M12 5v14"/>`,
    restart: `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>`,
    zap: `<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>`,
  },
  G = (e, t = ``) =>
    `<svg class="ic ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${W[e]}</svg>`,
  K = (e) =>
    String(e).replace(/[&<>"']/g, (e) => ({ '&': `&amp;`, '<': `&lt;`, '>': `&gt;`, '"': `&quot;`, "'": `&#39;` })[e]),
  q = [
    [10, `10 seconds`],
    [30, `30 seconds`],
    [60, `1 minute`],
    [180, `3 minutes`],
    [300, `5 minutes`],
    [600, `10 minutes`],
    [900, `15 minutes`],
    [1800, `30 minutes`],
    [3600, `1 hour`],
    [7200, `2 hours`],
    [14400, `4 hours`],
    [86400, `1 day`],
  ],
  J = (e) => (q.find((t) => t[0] === e) || [0, ``])[1],
  Y = [
    {
      id: `n1`,
      dialog: `Reminders`,
      name: `Gentle nudge`,
      icon: `timer`,
      msg: `Hi Nikos, just checking you saw our last message. Reply here whenever suits you.`,
    },
    {
      id: `n2`,
      dialog: `Reminders`,
      name: `Reminder 15 minutes`,
      icon: `timer`,
      msg: `Still there? I can help you settle your balance in a couple of minutes.`,
    },
    {
      id: `n3`,
      dialog: `Reminders`,
      name: `Final reminder`,
      icon: `timer`,
      msg: `This is our last reminder for today. You can reply anytime to pick up where we left off.`,
    },
    {
      id: `n4`,
      dialog: `Payment plan`,
      name: `Offer instalments`,
      icon: `locate`,
      msg: `Would splitting your balance into 3 or 6 monthly payments help?`,
    },
    {
      id: `n5`,
      dialog: `Goodbye`,
      name: `External User ID`,
      icon: `locate`,
      msg: `Thanks for your time. Your reference number has been saved.`,
    },
    {
      id: `n6`,
      dialog: `Unknown`,
      name: `Unknown`,
      icon: `help`,
      msg: `Sorry, I didn’t catch that. Could you rephrase?`,
    },
  ];
export default function setup(e, t) {
  let n = [],
    r = (t, r, i) => {
      (e.addEventListener(t, r, i), n.push([t, r, i]));
    },
    i = (t) => e.querySelector(t),
    a = Math.max(1, Math.min(5, t.maxReminders || 3)),
    o = 0,
    s = (e = null, t = null) => ({ id: `r` + ++o, delay: e, node: t }),
    c = {},
    l = () => JSON.stringify(c.rows.map((e) => [e.delay, e.node]));
  function u() {
    (Object.assign(c, {
      nodes: Y.map((e) => ({ ...e })),
      rows: t.prefill ? [s(300, `n2`)] : [s()],
      open: null,
      q: ``,
      preview: null,
      justSaved: !1,
    }),
      (c.saved = t.prefill ? l() : ``));
  }
  u();
  let d = (e) => c.nodes.find((t) => t.id === e),
    f = (e) => e.delay && e.node,
    p = () => c.rows.every(f);
  function m(e, t) {
    let n = c.rows[t - 1]?.delay || 0,
      r = c.rows[t + 1]?.delay || 1 / 0;
    return `<div class="pop" role="listbox"><div class="tlist">${q
      .map(([t, i]) => {
        let a = t <= n || t >= r,
          o = e.delay === t;
        return `<button class="titem" role="option" aria-selected="${o}" data-act="pick-time" data-id="${e.id}" data-v="${t}" ${a ? `disabled` : ``}>${o ? `<span class="ck">${G(`check`)}</span>` : ``}${i}</button>`;
      })
      .join(``)}</div></div>`;
  }
  function h(e) {
    let t = c.q.trim().toLowerCase(),
      n = c.nodes.filter((e) => !t || e.name.toLowerCase().includes(t) || e.dialog.toLowerCase().includes(t)),
      r = [];
    n.forEach((e) => {
      let t = r.find((t) => t.d === e.dialog);
      (t || r.push((t = { d: e.dialog, items: [] })), t.items.push(e));
    });
    let i = r.length
        ? r
            .map(
              (t) =>
                `<div class="nsec"><div class="nhead">${K(t.d)}</div>${t.items.map((t) => `<button class="nitem${e.node === t.id ? ` on` : ``}" data-act="pick-node" data-id="${e.id}" data-v="${t.id}">${G(t.icon)}<span class="n">${K(t.name)}</span></button>`).join(``)}</div>`,
            )
            .join(``)
        : `<div class="nempty">No nodes match “${K(c.q.trim())}”</div>`,
      a = c.nodes.some((e) => e.name.toLowerCase() === t),
      o =
        t && !a
          ? `<div class="nact"><button class="nitem" data-act="create-node" data-id="${e.id}">${G(`plus`)}<span class="n">Create <b>${K(c.q.trim())}</b></span></button></div>`
          : ``;
    return `<div class="pop npop"><div class="nsearch">${G(`search`)}<input id="nq" placeholder="Search nodes…" value="${K(c.q)}" autocomplete="off" aria-label="Search nodes"><button data-act="clear-q" aria-label="Clear search" ${c.q ? `` : `hidden`}>${G(`del`)}</button></div><div class="nsecs">${i}</div>${o}</div>`;
  }
  function g(e, t) {
    let n = d(e.node),
      r = c.open?.id === e.id && c.open.kind === `time`,
      i = c.open?.id === e.id && c.open.kind === `node`,
      a = e.delay || e.node || c.rows.length > 1,
      o = c.preview === e.id && n;
    return `<div class="rowwrap" data-row="${e.id}">
      <div class="row">
        <div class="dd"><button class="field" data-act="open" data-kind="time" data-id="${e.id}" aria-haspopup="listbox" aria-expanded="${r}">
          <span class="lead">${G(`timer`)}</span><span class="val">${e.delay ? J(e.delay) : `<span class="ph">Wait for…</span>`}</span><span class="trail">${G(`chev`)}</span></button>${r ? m(e, t) : ``}</div>
        <div class="dd"><button class="field" data-act="open" data-kind="node" data-id="${e.id}" aria-haspopup="listbox" aria-expanded="${i}">
          <span class="lead">${G(n ? n.icon : `locate`)}</span><span class="val">${n ? K(n.name) : `<span class="ph">Trigger node…</span>`}</span>${n ? `` : `<span class="trail">${G(`chev`)}</span>`}</button>${i ? h(e) : ``}</div>
        <div class="btnwrap">${a ? `<button class="ibtn del" data-act="delete" data-id="${e.id}" data-tip="Delete reminder message" aria-label="Delete reminder message">${G(`trash`)}</button>` : ``}${n ? `<button class="ibtn" data-act="preview" data-id="${e.id}" data-tip="Preview node" aria-label="Preview node" aria-pressed="${!!o}">${G(`eye`)}</button>` : ``}
          ${o ? `<div class="prev" role="dialog" aria-label="Node preview"><div class="ph">${G(n.icon, `s12`)}<b>${K(n.name)}</b><span>\xb7 ${K(n.dialog)}</span></div><div class="msg"><span style="padding-top:2px">${G(`zap`)}</span><div class="bub">${K(n.msg)}</div></div><div class="when">Sent ${e.delay ? J(e.delay) : `…`} after the last message if the customer hasn’t replied.</div></div>` : ``}
        </div>
      </div>
      ${f(e) ? `<p class="help">After ${J(e.delay)} from the last message, trigger <b>${K(n.name)}</b></p>` : ``}
    </div>`;
  }
  function _() {
    let t = e.activeElement && e.activeElement.id === `nq`,
      n = t ? e.activeElement.selectionStart : 0,
      r = c.rows.some(f),
      o = c.rows.length < a && p(),
      s = l() !== c.saved;
    if (
      ((i(`#card`).innerHTML = `
      <div class="label">Reminder message<span class="info" data-tip="Set how long to wait before sending a reminder message" tabindex="0" aria-label="About reminder messages">${G(`info`, `s12`)}</span><button class="restart" data-act="restart" data-tip="Start over" aria-label="Start over">${G(`restart`)}</button></div>
      <div class="rows">${c.rows.map(g).join(``)}</div>
      ${o ? `<button class="add" data-act="add">${G(`plus`)}<span class="t">Add another</span></button>` : ``}
      ${r ? `<div class="foot"><button class="save" data-act="save" ${s && p() ? `` : `disabled`}>${c.justSaved && !s ? `${G(`check`)}Saved` : `Save`}</button></div>` : ``}`),
      t || (c.open && c.open.kind === `node`))
    ) {
      let e = i(`#nq`);
      e && (e.focus(), e.setSelectionRange(n || e.value.length, n || e.value.length));
    }
    x();
  }
  let v = null,
    y;
  function b(e) {
    let t = i(`#tt`),
      n = i(`.wrap`);
    t.textContent = e.dataset.tip;
    let r = n.getBoundingClientRect(),
      a = e.getBoundingClientRect();
    ((t.style.left = `0px`), (t.style.top = `0px`));
    let o = t.offsetWidth,
      s = t.offsetHeight,
      c = a.left - r.left + a.width / 2,
      l = Math.max(0, Math.min(c - o / 2, r.width - o)),
      u = a.top - r.top - s - 8,
      d = !1;
    (a.top - s - 8 < 0 && ((u = a.bottom - r.top + 8), (d = !0)),
      (t.style.left = l + `px`),
      (t.style.top = u + `px`),
      t.style.setProperty(`--ax`, Math.max(10, Math.min(o - 10, c - l)) + `px`),
      t.classList.toggle(`below`, d),
      t.classList.add(`show`));
  }
  function x() {
    (clearTimeout(y), (v = null));
    let e = i(`#tt`);
    e && e.classList.remove(`show`);
  }
  (r(`mouseover`, (e) => {
    let t = e.target.closest(`[data-tip]`);
    t !== v &&
      (x(),
      !(!t || (t.dataset.act === `preview` && c.preview)) && ((v = t), (y = setTimeout(() => v === t && b(t), 250))));
  }),
    r(`mouseleave`, x, !0),
    r(`focusin`, (e) => {
      let t = e.target.closest?.(`[data-tip]`);
      t && e.target.matches(`:focus-visible`) && ((v = t), b(t));
    }),
    r(`focusout`, x));
  let S = () => {
    ((c.open = null), (c.q = ``));
  };
  return (
    r(`click`, (t) => {
      let n = t.target.closest(`[data-act]`);
      if (
        (!t.target.closest(`.dd`) && c.open && (S(), n || _()),
        !t.target.closest(`.btnwrap`) && c.preview && ((c.preview = null), n || _()),
        !n)
      )
        return;
      let r = n.dataset.act,
        i = n.dataset.id,
        a = c.rows.find((e) => e.id === i);
      switch (((c.justSaved = !1), r)) {
        case `open`: {
          let e = c.open?.id === i && c.open.kind === n.dataset.kind;
          ((c.open = e ? null : { id: i, kind: n.dataset.kind }), (c.q = ``), (c.preview = null));
          break;
        }
        case `pick-time`:
          ((a.delay = +n.dataset.v), S());
          break;
        case `pick-node`:
          ((a.node = n.dataset.v), S());
          break;
        case `create-node`: {
          let e = c.q.trim(),
            t = {
              id: `c` + ++o,
              dialog: `New`,
              name: e,
              icon: `locate`,
              msg: `This node is empty. Add a message to it in the dialog editor.`,
            };
          (c.nodes.push(t), (a.node = t.id), S());
          break;
        }
        case `clear-q`:
          c.q = ``;
          break;
        case `delete`:
          (c.rows.length > 1 ? (c.rows = c.rows.filter((e) => e.id !== i)) : (c.rows = [s()]),
            c.preview === i && (c.preview = null),
            S());
          break;
        case `preview`:
          ((c.preview = c.preview === i ? null : i), S());
          break;
        case `add`:
          (c.rows.push(s()), S());
          break;
        case `save`:
          ((c.saved = l()), (c.justSaved = !0));
          break;
        case `restart`:
          u();
          break;
        default:
          return;
      }
      (_(), r === `add` && e.querySelector(`[data-row="${c.rows[c.rows.length - 1].id}"] .field`)?.focus());
    }),
    r(`input`, (e) => {
      e.target.id === `nq` && ((c.q = e.target.value), _());
    }),
    r(`keydown`, (t) => {
      if (t.key === `Escape` && (c.open || c.preview)) {
        let t = c.open?.id;
        (S(), (c.preview = null), _(), t && e.querySelector(`[data-row="${t}"] .field`)?.focus());
      }
      if (t.target.id === `nq` && t.key === `Enter`) {
        t.preventDefault();
        let n = e.querySelector(`.npop [data-act="pick-node"], .npop [data-act="create-node"]`);
        n && n.click();
      }
      if (t.key === `ArrowDown` || t.key === `ArrowUp`) {
        let n = [...e.querySelectorAll(`.pop button.titem:not(:disabled), .pop button.nitem`)];
        if (!n.length) return;
        t.preventDefault();
        let r = n.indexOf(e.activeElement);
        n[t.key === `ArrowDown` ? (r + 1) % n.length : r <= 0 ? n.length - 1 : r - 1].focus();
      }
    }),
    _(),
    () => {
      (clearTimeout(y), n.forEach(([t, n, r]) => e.removeEventListener(t, n, r)));
    }
  );
}
