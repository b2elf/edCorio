// edCore Application Controller — GitHub Pages Ready SPA
let db = loadDB();
let currentUser = null; // null shows login screen
let activeRoute = "dashboard";
let sidebarOpen = false;

const NAV_BY_ROLE = {
  admin: [
    { section: "Institution", items: [
      { id: "dashboard", label: "Executive Overview" },
      { id: "people", label: "Students & Admissions" },
      { id: "fees", label: "Fees & Finance" }
    ]},
    { section: "Teaching & Ecosystem", items: [
      { id: "evolve", label: "EVOLVE Challenges" },
      { id: "edriot", label: "EdRiot Labs Catalog" },
      { id: "ecosystem", label: "Ecosystem Hub" },
      { id: "safeguarding", label: "Support & Safeguarding" }
    ]}
  ],
  teacher: [
    { section: "Classroom", items: [
      { id: "dashboard", label: "Teacher Command Center" },
      { id: "home-learning", label: "Home Learning Engine" },
      { id: "attendance", label: "Roster & Attendance" }
    ]},
    { section: "Learning & People", items: [
      { id: "edriot", label: "EdRiot Labs Tools" },
      { id: "evolve", label: "EVOLVE Challenges" },
      { id: "messages", label: "Parent Messages" },
      { id: "safeguarding", label: "Support Notes" }
    ]}
  ],
  parent: [
    { section: "Home & Child", items: [
      { id: "dashboard", label: "Parent Digest" },
      { id: "home-learning", label: "1–2 Hr Home Session" },
      { id: "portfolio", label: "Zoya's Development" }
    ]},
    { section: "School Connect", items: [
      { id: "messages", label: "Message Teacher" },
      { id: "fees", label: "Fees & Statements" }
    ]}
  ],
  student: [
    { section: "My Learning", items: [
      { id: "dashboard", label: "Today's Focus" },
      { id: "edriot", label: "EdRiot Labs" },
      { id: "evolve", label: "School Challenges" },
      { id: "portfolio", label: "My Portfolio" }
    ]}
  ]
};

function showToast(msg, type = "default") {
  const wrap = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function openModal(html) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `<div class="modal-backdrop" id="modal-bg"><div class="modal">${html}</div></div>`;
  document.getElementById("modal-bg").addEventListener("click", (e) => {
    if (e.target.id === "modal-bg") closeModal();
  });
}

function closeModal() {
  document.getElementById("modal-root").innerHTML = "";
}

function applyTheme(role) {
  document.body.className = role ? `theme-${role}` : "";
}

function loginAs(roleKey) {
  currentUser = db.users[roleKey];
  activeRoute = "dashboard";
  sidebarOpen = false;
  applyTheme(currentUser.role);
  window.location.hash = `#/${currentUser.role}/dashboard`;
  render();
  showToast(`Signed in as ${currentUser.name} (${currentUser.role.toUpperCase()}) [Simulated SSO]`, "success");
}

function logout() {
  currentUser = null;
  applyTheme(null);
  window.location.hash = "";
  render();
}

function showGoogleAccountPicker() {
  const roles = [
    { key: "admin", desc: "Institutional KPIs, admissions, fees & ecosystem controls" },
    { key: "teacher", desc: "Grade 3 attendance, home learning blocks & parent check-ins" },
    { key: "parent", desc: "1–2 hr assisted home session timer, guidance & Zoya's progress" },
    { key: "student", desc: "Calm workspace with live Urdu & Arabic EdRiot Labs tools" }
  ];
  openModal(`
    <div class="flex-between mb-2">
      <div style="font-size:17px; font-weight:700;">Choose an account</div>
      <span class="sim-tag">Simulated Google SSO</span>
    </div>
    <p class="text-sm text-muted">Select a persona at <strong>${db.school.name}</strong>. All 4 roles share the same live database.</p>
    <div class="role-grid">
      ${roles.map(r => {
        const u = db.users[r.key];
        return `
          <button class="role-option" data-role="${r.key}">
            <div class="avatar ${u.role}">${u.initials}</div>
            <div>
              <div style="font-weight:600; font-size:13.5px;">${u.name} <span class="pill" style="margin-left:4px;">${u.role}</span></div>
              <div class="text-sm text-muted">${r.desc}</div>
            </div>
          </button>
        `;
      }).join("")}
    </div>
    <div class="flex-between mt-4">
      <span class="text-sm text-muted">${db.school.campus}</span>
      <button class="btn btn-sm" id="modal-cancel">Cancel</button>
    </div>
  `);
  document.getElementById("modal-cancel").onclick = closeModal;
  document.querySelectorAll(".role-option").forEach(btn => {
    btn.onclick = () => { closeModal(); loginAs(btn.dataset.role); };
  });
}

function renderLogin() {
  document.getElementById("app").innerHTML = `
    <div class="login-shell">
      <div class="login-hero">
        <div>
          <div class="login-brand">
            <span class="brand-mark">eC</span>
            <span>edCore</span>
          </div>
          <div style="margin-top:72px;">
            <h1>One calm, serious operating system for modern schools.</h1>
            <p>Unifying administration, teaching, parent-assisted home learning, and focused EdRiot Labs micro-tools — built for real classrooms in Skardu and beyond.</p>
          </div>
          <div class="login-pillars">
            <div class="pillar"><strong>Home Learning Engine</strong><span>Structured 1–2 hr parent-assisted evening sessions with live feedback loop.</span></div>
            <div class="pillar"><strong>EdRiot Labs Built-in</strong><span>Interactive Urdu Word Builder & Arabic Letter Combinations labs.</span></div>
            <div class="pillar"><strong>Intra-School EVOLVE</strong><span>Seed & Spark, Core & Catalyst, Friction & Forge, Riot & Rigor tracks.</span></div>
            <div class="pillar"><strong>Independent School Core</strong><span>School owns its data; Alliance & ARIA remain optional integrations.</span></div>
          </div>
        </div>
        <div class="text-sm" style="color:#64748b;">
          Demo Environment · ${db.school.name} (${db.school.academicYear})
        </div>
      </div>

      <div class="login-panel">
        <div class="login-card">
          <div class="flex-between mb-2">
            <span class="pill accent">${db.school.campus}</span>
            <span class="sim-tag">Demo Mode</span>
          </div>
          <h2>Sign in to edCore</h2>
          <p class="sub">Use simulated Google Single Sign-On to explore all four role experiences connected to the same school database.</p>

          <button class="google-btn" id="btn-google-login">
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.5-5.4 3.5-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.8 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3 14.6 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4 9.6-9.7 0-.7-.1-1.2-.2-1.7H12z"/></svg>
            <span>Continue with Google</span>
          </button>

          <div class="divider"></div>
          <div class="text-sm text-muted mb-2">Quick role switch (preview):</div>
          <div class="grid grid-2" style="gap:8px;">
            <button class="btn btn-sm" data-quick="admin">Principal / Admin</button>
            <button class="btn btn-sm" data-quick="teacher">Teacher (Grade 3)</button>
            <button class="btn btn-sm" data-quick="parent">Parent (Mr. Ali)</button>
            <button class="btn btn-sm" data-quick="student">Student (Zoya)</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById("btn-google-login").onclick = showGoogleAccountPicker;
  document.querySelectorAll("[data-quick]").forEach(btn => {
    btn.onclick = () => loginAs(btn.dataset.quick);
  });
}

// --- Shared Views ---
function renderDashboard() {
  if (currentUser.role === "admin") {
    const paidCount = db.students.filter(s => s.feeStatus === "Paid").length;
    const presentCount = db.students.filter(s => s.attendance === "Present").length;
    return `
      <div class="page-header">
        <div>
          <h1>Executive Overview</h1>
          <p>${db.school.name} · ${db.school.academicYear} · ${db.school.term}</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="switchRoute('people')">Review Admissions (${db.admissions.length})</button>
      </div>
      <div class="grid grid-4">
        <div class="card"><div class="kpi-label">Active Students (Demo Roster)</div><div class="kpi-value">${db.students.length}</div><div class="kpi-trend">Grade 3 - A · 4 Houses</div></div>
        <div class="card"><div class="kpi-label">Today's Attendance</div><div class="kpi-value">${Math.round((presentCount/db.students.length)*100)}%</div><div class="kpi-trend">${presentCount} of ${db.students.length} present</div></div>
        <div class="card"><div class="kpi-label">Fee Collection</div><div class="kpi-value">${paidCount}/${db.students.length}</div><div class="kpi-trend">Current term invoices</div></div>
        <div class="card"><div class="kpi-label">EVOLVE Challenges Active</div><div class="kpi-value">${db.challenges.length}</div><div class="kpi-trend">Intra-school participation</div></div>
      </div>
      <div class="grid grid-2 mt-4">
        <div class="card">
          <div class="card-header"><span class="card-title">Home Learning Check-in</span><span class="pill ${db.homeLearningSessions[0].parentSignedOff ? "success" : "warning"}">${db.homeLearningSessions[0].parentSignedOff ? "Signed Off" : "Awaiting Parent"}</span></div>
          <p class="text-sm text-muted">${db.homeLearningSessions[0].title} (${db.homeLearningSessions[0].totalMinutes} mins)</p>
          ${db.homeLearningSessions[0].parentNote ? `<div class="guidance-box mt-2"><strong>Parent note:</strong> ${db.homeLearningSessions[0].parentNote}</div>` : `<p class="text-sm mt-2">No evening sign-off logged yet. Switch to Parent role to complete and test live sync.</p>`}
        </div>
        <div class="card">
          <div class="card-header"><span class="card-title">School Announcements</span><span class="pill accent">Campus-wide</span></div>
          ${db.announcements.map(a => `<div class="mb-2"><div class="font-semibold text-sm">${a.title}</div><div class="text-sm text-muted">${a.date} · ${a.audience}</div></div>`).join("")}
        </div>
      </div>
    `;
  }

  if (currentUser.role === "teacher") {
    const hl = db.homeLearningSessions[0];
    return `
      <div class="page-header">
        <div>
          <h1>Teacher Command Center</h1>
          <p>${currentUser.assignedClass} · Today's classroom operations & home learning check-in</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="switchRoute('home-learning')">Manage Home Session</button>
      </div>
      <div class="grid grid-3">
        <div class="card"><div class="kpi-label">Assigned Class</div><div class="kpi-value">${db.students.length}</div><div class="kpi-trend">${currentUser.assignedClass}</div></div>
        <div class="card"><div class="kpi-label">Home Learning Status</div><div class="kpi-value">${hl.parentSignedOff ? "Done" : "Open"}</div><div class="kpi-trend">${hl.segments.filter(s=>s.status==="done").length}/${hl.segments.length} segments logged</div></div>
        <div class="card"><div class="kpi-label">EdRiot Logs Received</div><div class="kpi-value">${db.edriotLogs.length}</div><div class="kpi-trend">Urdu & Arabic labs</div></div>
      </div>
      <div class="card mt-4">
        <div class="card-header"><span class="card-title">Latest Parent Check-in (Home Learning Loop)</span><span class="pill ${hl.parentSignedOff ? "success" : "warning"}">${hl.parentSignedOff ? "Completed" : "Pending"}</span></div>
        <p class="text-sm"><strong>Zoya Raza (Mr. Ali Raza):</strong> ${hl.parentNote || "Waiting for tonight's parent-assisted session sign-off."}</p>
      </div>
    `;
  }

  if (currentUser.role === "parent") {
    const hl = db.homeLearningSessions[0];
    const done = hl.segments.filter(s => s.status === "done").length;
    return `
      <div class="page-header">
        <div>
          <h1>Good evening, ${currentUser.name}</h1>
          <p>Zoya Raza · Grade 3 - A · Calm digest of today's school day and home session</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="switchRoute('home-learning')">Start 1–2 Hr Home Session</button>
      </div>
      <div class="card mb-3">
        <div class="card-header">
          <div>
            <div class="card-title">${hl.title}</div>
            <div class="card-sub">${hl.totalMinutes} minutes · Assigned by ${hl.assignedBy}</div>
          </div>
          <span class="pill ${hl.parentSignedOff ? "success" : "accent"}">${done}/${hl.segments.length} Complete</span>
        </div>
        <div class="progress mb-2"><div class="progress-bar" style="width:${(done/hl.segments.length)*100}%"></div></div>
        <p class="text-sm text-muted">Sit alongside Zoya, observe her work on the screen, and use the built-in guidance prompts to help without rushing.</p>
      </div>
      <div class="grid grid-2">
        <div class="card"><div class="card-title mb-2">Recent Development Notes</div>${db.portfolio.slice(0,2).map(p => `<div class="mb-2"><div class="font-semibold text-sm">${p.title}</div><div class="text-sm text-muted">${p.category} · <span class="pill accent">${p.level}</span></div></div>`).join("")}</div>
        <div class="card"><div class="card-title mb-2">School Notices</div>${db.announcements.map(a => `<div class="mb-2"><div class="font-semibold text-sm">${a.title}</div><div class="text-sm text-muted">${a.body}</div></div>`).join("")}</div>
      </div>
    `;
  }

  // Student Dashboard
  return `
    <div class="page-header">
      <div>
        <h1>Welcome back, Zoya</h1>
        <p>Grade 3 - A · K2 House · Take your time with today's learning focus</p>
      </div>
    </div>
    <div class="grid grid-2">
      <div class="card">
        <div class="card-title mb-2">EdRiot Labs — Launch Practice</div>
        <p class="text-sm text-muted mb-3">Build Urdu words, trace letters, and practice Arabic connections.</p>
        <div class="flex gap-2">
          <button class="btn btn-primary btn-sm" onclick="switchRoute('edriot')">Open Urdu & Arabic Labs</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title mb-2">Intra-School EVOLVE Challenges</div>
        <p class="text-sm text-muted mb-3">Explore ${db.challenges.length} active curiosity, making, and science challenges for your house.</p>
        <button class="btn btn-sm" onclick="switchRoute('evolve')">View Challenges</button>
      </div>
    </div>
    <div class="card mt-4">
      <div class="card-title mb-2">My Recent Learning Records</div>
      ${db.edriotLogs.map(l => `<div class="flex-between" style="padding:8px 0; border-bottom:1px solid var(--border);"><div><div class="font-semibold text-sm">${l.tool}</div><div class="text-sm text-muted">${l.item} · ${l.date}</div></div><span class="pill success">${l.accuracy}%</span></div>`).join("")}
    </div>
  `;
}

function renderHomeLearning() {
  const hl = db.homeLearningSessions[0];
  const isParent = currentUser.role === "parent";
  return `
    <div class="page-header">
      <div>
        <h1>1–2 Hour Parent-Assisted Home Learning Session</h1>
        <p>${hl.title} · ${hl.totalMinutes} minutes · Assigned by ${hl.assignedBy}</p>
      </div>
      <span class="pill ${hl.parentSignedOff ? "success" : "warning"}">${hl.parentSignedOff ? "Parent Signed Off" : "In Progress"}</span>
    </div>
    <div class="card mb-3">
      ${hl.segments.map((seg, i) => `
        <div class="segment-card ${seg.status === "done" ? "done" : ""}">
          <div class="flex-between">
            <div>
              <div class="font-semibold">${i + 1}. ${seg.title}</div>
              <div class="text-sm text-muted">${seg.minutes} mins</div>
            </div>
            <button class="btn btn-sm ${seg.status === "done" ? "btn-primary" : ""}" data-toggle-seg="${seg.id}">
              ${seg.status === "done" ? "Completed ✓" : "Mark Complete"}
            </button>
          </div>
          <div class="guidance-box"><strong>Parent Guidance Prompt:</strong> ${seg.guidance}</div>
          ${seg.type === "edriot_urdu" ? `<button class="btn btn-sm" onclick="switchRoute('edriot')">Launch EdRiot Urdu Lab →</button>` : ""}
        </div>
      `).join("")}
    </div>
    <div class="card">
      <div class="card-title mb-2">Parent Reflection & Session Sign-off</div>
      <div class="field">
        <label>How did the session go? (Visible immediately to Ms. Sana)</label>
        <textarea id="parent-note-input" class="textarea" placeholder="e.g., Zoya traced all 5 words cleanly, asked great questions about the glacier story...">${hl.parentNote}</textarea>
      </div>
      <button class="btn btn-primary" id="btn-signoff-hl">${isParent ? "Sign Off Evening Session" : "Update Reflection Note"}</button>
    </div>
  `;
}

function renderEdriot() {
  return `
    <div class="page-header">
      <div>
        <h1>EdRiot Labs — Focused Micro-Tools</h1>
        <p>2 live interactive tools built into edCore; practice logs feed directly into the student's development profile.</p>
      </div>
    </div>
    <div class="flex gap-2 mb-3">
      <button class="btn btn-primary btn-sm" id="tab-urdu">Urdu Word Builder & Tracing</button>
      <button class="btn btn-sm" id="tab-arabic">Arabic Letter Combinations Lab</button>
      <span class="pill" style="margin-left:auto;">Math Sandbox (Coming Soon)</span>
    </div>
    <div id="edriot-tool-mount"></div>
    <div class="card mt-4">
      <div class="card-title mb-2">Recent EdRiot Practice Logs</div>
      <table>
        <thead><tr><th>Tool</th><th>Activity</th><th>Date</th><th>Accuracy</th></tr></thead>
        <tbody>
          ${db.edriotLogs.map(l => `<tr><td>${l.tool}</td><td>${l.item}</td><td>${l.date}</td><td><span class="pill success">${l.accuracy}%</span></td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderEvolve() {
  return `
    <div class="page-header">
      <div>
        <h1>Intra-School EVOLVE Challenges</h1>
        <p>Scoped inside ${db.school.name} (Houses: K2, Deosai, Indus, Baltoro) — no multi-school dependency required.</p>
      </div>
    </div>
    <div class="grid grid-2">
      ${db.challenges.map(c => `
        <div class="card">
          <div class="card-header">
            <span class="pill accent">${c.track} · ${c.trackName}</span>
            <span class="text-sm text-muted">Due ${c.due}</span>
          </div>
          <div class="card-title mb-2">${c.title}</div>
          <p class="text-sm text-muted mb-3">${c.description}</p>
          <div class="flex-between">
            <span class="text-sm text-muted">${c.submissions} intra-school entries</span>
            <button class="btn btn-sm btn-primary" data-submit-ch="${c.id}">Submit Entry</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderAttendance() {
  return `
    <div class="page-header">
      <div>
        <h1>Grade 3 - A Roster & Attendance</h1>
        <p>Toggle attendance status — updates persist in localStorage and reflect in the Principal dashboard.</p>
      </div>
    </div>
    <div class="card table-wrap">
      <table>
        <thead><tr><th>Student</th><th>House</th><th>Developmental Level</th><th>Attendance</th></tr></thead>
        <tbody>
          ${db.students.map(s => `
            <tr>
              <td class="font-semibold">${s.name}</td>
              <td><span class="pill">${s.house}</span></td>
              <td><span class="pill accent">${s.level}</span></td>
              <td>
                <select class="select att-select" data-sid="${s.id}" style="width:140px;">
                  <option ${s.attendance==="Present"?"selected":""}>Present</option>
                  <option ${s.attendance==="Late"?"selected":""}>Late</option>
                  <option ${s.attendance==="Absent"?"selected":""}>Absent</option>
                </select>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderPeople() {
  return `
    <div class="page-header"><div><h1>Students & Admissions Queue</h1><p>${db.school.name}</p></div></div>
    <div class="card table-wrap mb-3">
      <div class="card-title mb-2">Enrolled Students (Grade 3 - A)</div>
      <table>
        <thead><tr><th>Name</th><th>House</th><th>Guardian</th><th>Attendance</th><th>Fee Status</th></tr></thead>
        <tbody>
          ${db.students.map(s => `<tr><td class="font-semibold">${s.name}</td><td>${s.house}</td><td>${s.guardian}</td><td>${s.attendance}</td><td><span class="pill ${s.feeStatus==="Paid"?"success":s.feeStatus==="Overdue"?"danger":"warning"}">${s.feeStatus}</span></td></tr>`).join("")}
        </tbody>
      </table>
    </div>
    <div class="card table-wrap">
      <div class="card-title mb-2">Pending Admissions</div>
      <table>
        <thead><tr><th>Applicant</th><th>Grade</th><th>Guardian</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>
          ${db.admissions.map(a => `<tr><td class="font-semibold">${a.child}</td><td>${a.grade}</td><td>${a.guardian}</td><td>${a.date}</td><td><span class="pill accent">${a.status}</span></td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderPortfolio() {
  return `
    <div class="page-header"><div><h1>Student Development Portfolio</h1><p>Evidence of curiosity, projects, and practical competence — beyond numerical exam scores.</p></div></div>
    <div class="grid grid-2">
      ${db.portfolio.map(p => `
        <div class="card">
          <div class="card-header"><span class="pill accent">${p.category}</span><span class="text-sm text-muted">${p.date}</span></div>
          <div class="card-title">${p.title}</div>
          <p class="text-sm text-muted mt-2">${p.note}</p>
          <div class="mt-3"><span class="pill success">Stage: ${p.level}</span></div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderMessages() {
  return `
    <div class="page-header"><div><h1>Parent–Teacher Communication</h1><p>Direct thread <span class="sim-tag">Simulated SMS/Email Notice</span></p></div></div>
    <div class="card">
      <div class="mb-3">
        ${db.messages.map(m => `
          <div style="padding:10px 12px; border-radius:8px; margin-bottom:8px; background:${m.role===currentUser.role?"var(--accent-soft)":"var(--surface-subtle)"};">
            <div class="flex-between"><strong class="text-sm">${m.from}</strong><span class="text-sm text-muted">${m.time}</span></div>
            <div class="text-sm mt-1">${m.text}</div>
          </div>
        `).join("")}
      </div>
      <div class="flex gap-2">
        <input id="msg-input" class="input" placeholder="Write a reply..." />
        <button class="btn btn-primary" id="btn-send-msg">Send</button>
      </div>
    </div>
  `;
}

function renderFees() {
  return `
    <div class="page-header"><div><h1>Fees & Financial Statements</h1><p>Simulated payment flow <span class="sim-tag">Simulated Gateway</span></p></div></div>
    <div class="card table-wrap">
      <table>
        <thead><tr><th>Invoice</th><th>Due Date</th><th>Amount (PKR)</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${db.invoices.map(inv => `
            <tr>
              <td class="font-semibold">${inv.month}</td>
              <td>${inv.due}</td>
              <td>PKR ${inv.amount.toLocaleString()}</td>
              <td><span class="pill ${inv.status==="Paid"?"success":"warning"}">${inv.status}</span></td>
              <td>${inv.status==="Paid" ? `<span class="text-sm text-muted">Receipt Ready</span>` : `<button class="btn btn-primary btn-sm pay-btn" data-inv="${inv.id}">Pay Now [Simulated]</button>`}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderEcosystem() {
  const eco = db.ecosystem;
  return `
    <div class="page-header"><div><h1>Ecosystem Integration Hub</h1><p>edCore runs independently. External integrations require explicit school authorisation.</p></div></div>
    <div class="grid grid-3">
      <div class="card">
        <div class="card-title mb-2">Alliance (EVOLVE)</div>
        <p class="text-sm text-muted mb-3">Optional participation in S&S, C&C, F&F, and R&R challenges.</p>
        <button class="btn btn-sm ${eco.allianceEnabled?"btn-primary":""}" data-eco="allianceEnabled">${eco.allianceEnabled?"Connected":"Disabled"}</button>
      </div>
      <div class="card">
        <div class="card-title mb-2">EdRiot Labs</div>
        <p class="text-sm text-muted mb-3">Focused micro-tools linked to student learning records.</p>
        <button class="btn btn-sm ${eco.edriotEnabled?"btn-primary":""}" data-eco="edriotEnabled">${eco.edriotEnabled?"Connected":"Disabled"}</button>
      </div>
      <div class="card">
        <div class="card-title mb-2">ARIA Research (NPO)</div>
        <p class="text-sm text-muted mb-3">Independent, consent-based educational research participation.</p>
        <button class="btn btn-sm ${eco.ariaConsent?"btn-primary":""}" data-eco="ariaConsent">${eco.ariaConsent?"Consent Active":"Not Enrolled"}</button>
      </div>
    </div>
  `;
}

function renderSafeguarding() {
  return `
    <div class="page-header"><div><h1>Student Support & Safeguarding</h1><p>Restricted access view — hidden from student and parent accounts.</p></div></div>
    <div class="card">
      ${db.safeguardingNotes.map(n => `
        <div style="padding:12px; border:1px solid #f5deb3; background:var(--warning-soft); border-radius:8px;">
          <div class="flex-between"><strong>Confidential Note</strong><span class="pill warning">${n.level} · ${n.date}</span></div>
          <p class="text-sm mt-2">${n.text}</p>
          <div class="text-sm text-muted mt-1">Logged by ${n.author}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function switchRoute(route) {
  activeRoute = route;
  sidebarOpen = false;
  window.location.hash = `#/${currentUser.role}/${route}`;
  render();
}

function render() {
  if (!currentUser) { renderLogin(); return; }

  const navGroups = NAV_BY_ROLE[currentUser.role];
  let viewHTML = "";
  switch (activeRoute) {
    case "dashboard": viewHTML = renderDashboard(); break;
    case "home-learning": viewHTML = renderHomeLearning(); break;
    case "edriot": viewHTML = renderEdriot(); break;
    case "evolve": viewHTML = renderEvolve(); break;
    case "attendance": viewHTML = renderAttendance(); break;
    case "people": viewHTML = renderPeople(); break;
    case "portfolio": viewHTML = renderPortfolio(); break;
    case "messages": viewHTML = renderMessages(); break;
    case "fees": viewHTML = renderFees(); break;
    case "ecosystem": viewHTML = renderEcosystem(); break;
    case "safeguarding": viewHTML = renderSafeguarding(); break;
    default: viewHTML = renderDashboard();
  }

  document.getElementById("app").innerHTML = `
    <div class="app-shell">
      <aside class="sidebar ${sidebarOpen ? "open" : ""}">
        <div class="sidebar-header">
          <span class="brand-mark">eC</span>
          <div>
            <div style="font-weight:700; font-size:15px; line-height:1.1;">edCore</div>
            <div class="school-name">${db.school.campus}</div>
          </div>
        </div>
        ${navGroups.map(g => `
          <div class="nav-section-label">${g.section}</div>
          ${g.items.map(item => `
            <button class="nav-item ${activeRoute === item.id ? "active" : ""}" data-route="${item.id}">${item.label}</button>
          `).join("")}
        `).join("")}
        <div class="sidebar-footer">
          <button class="nav-item" id="btn-switch-role">Switch Role (SSO)</button>
          <button class="nav-item" id="btn-reset-db">Reset Demo Data</button>
          <button class="nav-item" id="btn-logout">Sign Out</button>
        </div>
      </aside>
      <div class="main-area">
        <header class="topbar">
          <div class="topbar-title">
            <button class="mobile-menu-btn" id="btn-menu">☰</button>
            <span>${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} Workspace</span>
            <span class="sim-tag">Simulated Data</span>
          </div>
          <div class="topbar-actions">
            <div class="text-sm" style="text-align:right;">
              <div style="font-weight:600;">${currentUser.name}</div>
            </div>
            <div class="avatar ${currentUser.role}">${currentUser.initials}</div>
          </div>
        </header>
        <main class="content">${viewHTML}</main>
      </div>
    </div>
  `;

  // Wire navigation
  document.querySelectorAll("[data-route]").forEach(b => b.onclick = () => switchRoute(b.dataset.route));
  document.getElementById("btn-menu").onclick = () => { sidebarOpen = !sidebarOpen; render(); };
  document.getElementById("btn-switch-role").onclick = showGoogleAccountPicker;
  document.getElementById("btn-logout").onclick = logout;
  document.getElementById("btn-reset-db").onclick = () => {
    db = resetDB();
    render();
    showToast("Demo database reset to initial seeded state.", "success");
  };

  // Wire route-specific interactivity
  if (activeRoute === "home-learning") {
    document.querySelectorAll("[data-toggle-seg]").forEach(btn => {
      btn.onclick = () => {
        const seg = db.homeLearningSessions[0].segments.find(s => s.id === btn.dataset.toggleSeg);
        seg.status = seg.status === "done" ? "pending" : "done";
        saveDB(db);
        render();
        showToast("Segment status updated across all roles.", "success");
      };
    });
    document.getElementById("btn-signoff-hl").onclick = () => {
      const note = document.getElementById("parent-note-input").value.trim();
      db.homeLearningSessions[0].parentNote = note || "Session reviewed and completed together.";
      db.homeLearningSessions[0].parentSignedOff = true;
      saveDB(db);
      render();
      showToast("Evening session signed off — visible to Ms. Sana!", "success");
    };
  }

  if (activeRoute === "edriot") {
    const mount = document.getElementById("edriot-tool-mount");
    const logFn = (tool, item, accuracy) => {
      db.edriotLogs.unshift({ id: "log_" + Date.now(), studentId: "stu_1", tool, item, accuracy, date: "Today" });
      saveDB(db);
      render();
      showToast(`Logged ${tool} practice to Zoya's learning record!`, "success");
    };
    renderUrduTool(mount, logFn);
    document.getElementById("tab-urdu").onclick = (e) => {
      document.getElementById("tab-urdu").classList.add("btn-primary");
      document.getElementById("tab-arabic").classList.remove("btn-primary");
      renderUrduTool(mount, logFn);
    };
    document.getElementById("tab-arabic").onclick = () => {
      document.getElementById("tab-arabic").classList.add("btn-primary");
      document.getElementById("tab-urdu").classList.remove("btn-primary");
      renderArabicTool(mount, logFn);
    };
  }

  if (activeRoute === "evolve") {
    document.querySelectorAll("[data-submit-ch]").forEach(btn => {
      btn.onclick = () => {
        const ch = db.challenges.find(c => c.id === btn.dataset.submitCh);
        ch.submissions += 1;
        saveDB(db);
        render();
        showToast(`Entry submitted to "${ch.title}" (${ch.track})`, "success");
      };
    });
  }

  if (activeRoute === "attendance") {
    document.querySelectorAll(".att-select").forEach(sel => {
      sel.onchange = () => {
        const st = db.students.find(s => s.id === sel.dataset.sid);
        st.attendance = sel.value;
        saveDB(db);
        showToast(`Updated ${st.name} to ${st.attendance}`, "success");
      };
    });
  }

  if (activeRoute === "messages") {
    document.getElementById("btn-send-msg").onclick = () => {
      const val = document.getElementById("msg-input").value.trim();
      if (!val) return;
      db.messages.push({ id: "msg_" + Date.now(), from: currentUser.name, role: currentUser.role, text: val, time: "Just now" });
      saveDB(db);
      render();
      showToast("Message sent [Simulated SMS/Email dispatch]", "success");
    };
  }

  if (activeRoute === "fees") {
    document.querySelectorAll(".pay-btn").forEach(btn => {
      btn.onclick = () => {
        const inv = db.invoices.find(i => i.id === btn.dataset.inv);
        inv.status = "Paid";
        saveDB(db);
        render();
        showToast("Payment recorded [Simulated Gateway]", "success");
      };
    });
  }

  if (activeRoute === "ecosystem") {
    document.querySelectorAll("[data-eco]").forEach(btn => {
      btn.onclick = () => {
        const k = btn.dataset.eco;
        db.ecosystem[k] = !db.ecosystem[k];
        saveDB(db);
        render();
        showToast("Ecosystem authorisation updated.", "success");
      };
    });
  }
}

render();
