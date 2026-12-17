// EdRiot Labs — 2 Live Interactive Micro-Tools

const URDU_WORDS = [
  { word: "کتاب", meaning: "Book", letters: ["ک", "ت", "ا", "ب"] },
  { word: "قلم", meaning: "Pen", letters: ["ق", "ل", "م"] },
  { word: "گھر", meaning: "House", letters: ["گ", "ھ", "ر"] },
  { word: "سیب", meaning: "Apple", letters: ["س", "ی", "ب"] },
  { word: "پانی", meaning: "Water", letters: ["پ", "ا", "ن", "ی"] }
];

const ARABIC_COMBINATIONS = [
  { isolated: ["ب", "ت", "ث"], joined: "بتث", translit: "ba-ta-tha", hint: "Three sisters with dots above/below" },
  { isolated: ["ك", "ت", "ب"], joined: "كتب", translit: "ka-ta-ba", hint: "Root meaning 'he wrote'" },
  { isolated: ["ق", "ل", "م"], joined: "قلم", translit: "qa-la-ma", hint: "Pen — notice how qaf connects left" },
  { isolated: ["س", "ل", "م"], joined: "سلم", translit: "sa-la-ma", hint: "Peace — all three letters connect smoothly" }
];

function renderUrduTool(container, onCompleteLog) {
  let idx = 0;
  let picked = [];

  function draw() {
    const target = URDU_WORDS[idx];
    const pool = [...target.letters].sort(() => 0.5 - Math.random());

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">EdRiot Labs — Urdu Word Builder & Tracing</div>
            <div class="card-sub">Live Interactive Tool · Builds letter-joining fluency and stroke control</div>
          </div>
          <span class="pill accent">Word ${idx + 1} of ${URDU_WORDS.length}</span>
        </div>

        <div class="grid grid-2" style="align-items:start;">
          <div>
            <div class="text-sm text-muted">Target word meaning: <strong>${target.meaning}</strong></div>
            <div class="urdu-text mt-2" style="color:var(--accent);">${target.word}</div>

            <div class="text-sm font-semibold mt-3">1. Tap the letters in order (Right → Left):</div>
            <div class="tile-row" id="urdu-pool">
              ${pool.map((ch, i) => `<button class="letter-tile" data-ch="${ch}" data-i="${i}">${ch}</button>`).join("")}
            </div>

            <div class="text-sm text-muted">Your sequence:</div>
            <div id="urdu-built" class="urdu-text" style="min-height:54px; padding:4px 12px; background:var(--surface-subtle); border-radius:8px; margin-top:4px;">
              ${picked.join(" ") || "—"}
            </div>

            <div class="flex gap-2 mt-3">
              <button class="btn btn-primary btn-sm" id="urdu-check">Check Word</button>
              <button class="btn btn-sm" id="urdu-clear">Clear</button>
              <button class="btn btn-sm" id="urdu-next">Next Word →</button>
            </div>
            <div id="urdu-feedback" class="mt-2 text-sm"></div>
          </div>

          <div>
            <div class="text-sm font-semibold mb-2">2. Trace the word with your mouse or finger:</div>
            <canvas id="urdu-canvas" class="trace-canvas" width="520" height="200"></canvas>
            <div class="flex gap-2 mt-2">
              <button class="btn btn-sm" id="canvas-clear">Clear Canvas</button>
              <button class="btn btn-primary btn-sm" id="canvas-save">Log Practice to Record</button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Letter picking
    container.querySelectorAll("#urdu-pool .letter-tile").forEach(btn => {
      btn.addEventListener("click", () => {
        picked.push(btn.dataset.ch);
        container.querySelector("#urdu-built").textContent = picked.join("");
        btn.classList.add("selected");
      });
    });

    container.querySelector("#urdu-clear").addEventListener("click", () => {
      picked = [];
      draw();
    });

    container.querySelector("#urdu-check").addEventListener("click", () => {
      const fb = container.querySelector("#urdu-feedback");
      if (picked.join("") === target.letters.join("")) {
        fb.innerHTML = `<span class="pill success">Correct! Excellent letter sequence for ${target.word}</span>`;
      } else {
        fb.innerHTML = `<span class="pill warning">Almost there — expected ${target.letters.join(" + ")}. Try again!</span>`;
      }
    });

    container.querySelector("#urdu-next").addEventListener("click", () => {
      idx = (idx + 1) % URDU_WORDS.length;
      picked = [];
      draw();
    });

    // Canvas tracing
    const canvas = container.querySelector("#urdu-canvas");
    const ctx = canvas.getContext("2d");

    function drawGuide() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "96px 'Noto Naskh Arabic', serif";
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(target.word, canvas.width / 2, canvas.height / 2 + 6);
    }
    drawGuide();

    let drawing = false;
    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    function start(e) {
      drawing = true;
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
    }
    function move(e) {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    function stop() { drawing = false; }

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", stop);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", stop);

    container.querySelector("#canvas-clear").addEventListener("click", drawGuide);
    container.querySelector("#canvas-save").addEventListener("click", () => {
      onCompleteLog("Urdu Word Builder", `${target.word} (${target.meaning})`, 94);
    });
  }

  draw();
}

function renderArabicTool(container, onCompleteLog) {
  let idx = 0;

  function draw() {
    const item = ARABIC_COMBINATIONS[idx];
    const choices = ARABIC_COMBINATIONS.map(c => c.joined);

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">EdRiot Labs — Arabic Letter Combinations Lab</div>
            <div class="card-sub">Live Interactive Tool · Recognising isolated vs. connected Arabic letter forms</div>
          </div>
          <span class="pill accent">Set ${idx + 1} of ${ARABIC_COMBINATIONS.length}</span>
        </div>

        <div class="text-sm text-muted">Match these isolated letters to their connected word form:</div>
        <div class="tile-row">
          ${item.isolated.map(l => `<div class="letter-tile" style="cursor:default; background:var(--accent-soft); border-color:var(--accent);">${l}</div>`).join("")}
        </div>
        <div class="text-sm text-muted mt-2">Hint: <em>${item.hint}</em> (${item.translit})</div>

        <div class="divider"></div>
        <div class="text-sm font-semibold mb-2">Select the correct connected form:</div>
        <div class="grid grid-2" style="max-width:520px;">
          ${choices.map(c => `
            <button class="letter-tile arabic-choice" data-val="${c}" style="width:100%; height:64px;">${c}</button>
          `).join("")}
        </div>

        <div id="arabic-feedback" class="mt-3 text-sm"></div>
        <div class="flex gap-2 mt-3">
          <button class="btn btn-sm" id="arabic-next">Next Combination →</button>
          <button class="btn btn-primary btn-sm" id="arabic-log">Log Mastery to Record</button>
        </div>
      </div>
    `;

    container.querySelectorAll(".arabic-choice").forEach(btn => {
      btn.addEventListener("click", () => {
        const fb = container.querySelector("#arabic-feedback");
        if (btn.dataset.val === item.joined) {
          btn.classList.add("selected");
          fb.innerHTML = `<span class="pill success">Spot on! ${item.isolated.join(" + ")} joins into ${item.joined}</span>`;
        } else {
          fb.innerHTML = `<span class="pill warning">Not quite — look closely at the dot positions and try again.</span>`;
        }
      });
    });

    container.querySelector("#arabic-next").addEventListener("click", () => {
      idx = (idx + 1) % ARABIC_COMBINATIONS.length;
      draw();
    });

    container.querySelector("#arabic-log").addEventListener("click", () => {
      onCompleteLog("Arabic Combinations", `${item.isolated.join(" + ")} → ${item.joined}`, 90);
    });
  }

  draw();
}
