(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const on = (el, ev, fn) => el && el.addEventListener(ev, fn);

  const pages = $$(".page");
  function showPage(name) {
    pages.forEach((p) => {
      const id = p.id.replace("page-", "");
      if (id === name) {
        p.classList.add("active");
        document.title = p.dataset.title || "EcoFootprint";
        p.setAttribute("aria-hidden", "false");
      } else {
        p.classList.remove("active");
        p.setAttribute("aria-hidden", "true");
      }
    });

    $$("nav.site-nav a").forEach((a) =>
      a.setAttribute(
        "aria-current",
        a.dataset.route === name ? "page" : "false"
      )
    );

    const t = $("#pageTransition");
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 420);
  }

  function routeFromHash() {
    const h = location.hash ? location.hash.replace("#", "") : "home";
    showPage(h);
  }
  window.addEventListener("hashchange", routeFromHash);

  $$("a[data-route]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      location.hash = a.dataset.route;
    })
  );

  if (!location.hash) location.hash = "home";
  else routeFromHash();

  on($("#globalSearch"), "keydown", (e) => {
    if (e.key === "Escape") e.target.blur();
  });

  on(document, "keydown", (e) => {
    if (e.key === "/") {
      const s = $("#globalSearch");
      if (document.activeElement !== s) {
        e.preventDefault();
        s.focus();
        s.select();
      }
    }
    if (e.altKey) {
      if (e.key === "1") location.hash = "home";
      if (e.key === "2") location.hash = "calculator";
      if (e.key === "3") location.hash = "tips";
      if (e.key === "4") location.hash = "gallery";
      if (e.key === "5") location.hash = "blog";
      if (e.key === "6") location.hash = "quiz";
    }
  });

  on($("#themeToggle"), "click", () => {
    const pressed = $("#themeToggle").getAttribute("aria-pressed") === "true";
    $("#themeToggle").setAttribute("aria-pressed", String(!pressed));
    if (!pressed)
      document.documentElement.style.setProperty("--bg-1", "#001018"),
        document.documentElement.style.setProperty("--bg-2", "#041018");
    else
      document.documentElement.style.setProperty("--bg-1", "#05161a"),
        document.documentElement.style.setProperty("--bg-2", "#072631");
  });

  (function hero() {
    const blobA = $("#blobA"),
      blobB = $("#blobB");

    if (blobA && blobB) {
      let tA = 0,
        tB = 0;
      const loop = () => {
        tA += 0.0026;
        tB += 0.0019;
        const ax = Math.sin(tA) * 12;
        const ay = Math.cos(tA * 1.1) * 10;
        const aScale = 1 + Math.sin(tA * 0.7) * 0.05;
        const bx = Math.cos(tB) * 14;
        const by = Math.sin(tB * 0.9) * 12;
        const bScale = 1 + Math.cos(tB * 0.8) * 0.05;
        blobA.style.transform = `translate(${ax}px, ${ay}px) scale(${aScale})`;
        blobB.style.transform = `translate(${bx}px, ${by}px) scale(${bScale})`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    const orbitGroup = $("#orbitPoints");
    if (orbitGroup) {
      const points = [];
      const cx = 200,
        cy = 200;
      const baseR = 150;
      for (let i = 0; i < 12; i++) {
        const el = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "circle"
        );
        el.setAttribute("r", 5);
        el.setAttribute("fill", i % 2 ? "#60a5fa" : "#34d399");
        orbitGroup.appendChild(el);
        points.push({
          el,
          angle: ((Math.PI * 2) / 12) * i,
          spd: 0.004 + Math.random() * 0.008,
          radius: baseR + (Math.random() - 0.5) * 30,
        });
      }
      const spin = () => {
        points.forEach((p) => {
          p.angle += p.spd;
          const x = cx + Math.cos(p.angle) * p.radius;
          const y = cy + Math.sin(p.angle) * p.radius;
          p.el.setAttribute("cx", x);
          p.el.setAttribute("cy", y);
        });
        requestAnimationFrame(spin);
      };
      requestAnimationFrame(spin);
    }

    const wrap = document.querySelector(".visual-wrap");
    if (wrap) {
      const canvas = document.createElement("canvas");
      canvas.style.position = "absolute";
      canvas.style.inset = "0";
      canvas.style.pointerEvents = "none";
      wrap.appendChild(canvas);
      const ctx = canvas.getContext("2d");
      function resize() {
        const w = wrap.clientWidth,
          h = wrap.clientHeight;
        canvas.width = Math.round(w * devicePixelRatio);
        canvas.height = Math.round(h * devicePixelRatio);
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";
        ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      }
      resize();
      window.addEventListener("resize", resize);
      const particles = [];
      for (let i = 0; i < 60; i++) {
        particles.push({
          x: Math.random() * wrap.clientWidth,
          y: Math.random() * wrap.clientHeight,
          r: 1 + Math.random() * 2.4,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9,
          a: 0.12 + Math.random() * 0.6,
        });
      }
      const frame = () => {
        ctx.clearRect(0, 0, wrap.clientWidth, wrap.clientHeight);
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = wrap.clientWidth;
          if (p.x > wrap.clientWidth) p.x = 0;
          if (p.y < 0) p.y = wrap.clientHeight;
          if (p.y > wrap.clientHeight) p.y = 0;
          ctx.beginPath();
          ctx.fillStyle = `rgba(80,200,150,${p.a})`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
  })();


  (function blog() {
    const posts = [
      {
        title: "Why Your Phone Matters",
        excerpt:
          "Phones seem small but the cloud behind them is energy-intensive.",
      },
      {
        title: "Repair Cafe How-to",
        excerpt: "Host events that extend product lifetimes.",
      },
      {
        title: "Low-Energy Cooking",
        excerpt: "Techniques to reduce energy in the kitchen.",
      },
    ];
    const root = $("#posts");
    if (!root) return;
    posts.forEach((p, i) => {
      const el = document.createElement("article");
      el.className = "card";
      el.innerHTML = `<strong>${p.title}</strong><div class='muted' style='margin-top:8px'>${p.excerpt}</div>`;
      root.appendChild(el);
    });
  })();

  (function calculator() {
    const people = $("#people"),
      km = $("#km"),
      meat = $("#meat"),
      elec = $("#elec");
    if (!people) return;
    const labels = {
      people: $("#peopleLabel"),
      km: $("#kmLabel"),
      meat: $("#meatLabel"),
      elec: $("#elecLabel"),
    };
    const result = $("#resultVal"),
      breakdown = $("#breakdown");
    const spark = $("#sparkline");
    const ctx = spark.getContext("2d");
    const history = [];
    function updateLabels() {
      labels.people.textContent = people.value;
      labels.km.textContent = km.value;
      labels.meat.textContent = meat.value;
      labels.elec.textContent = elec.value;
    }
    [people, km, meat, elec].forEach((i) => on(i, "input", updateLabels));
    updateLabels();
    function toFixedSafe(n, d = 2) {
      return (
        Math.round((Number(n) + Number.EPSILON) * Math.pow(10, d)) /
        Math.pow(10, d)
      ).toFixed(d);
    }
    on($("#estimateBtn"), "click", () => {
      const transportT = (Number(km.value) * 52 * 0.2) / 1000;
      const dietT = (Number(meat.value) * 52 * 2) / 1000;
      const elecT = (Number(elec.value) * 12 * 0.7) / 1000;
      const baseT = 1.5 * Number(people.value);
      const total = transportT + dietT + elecT + baseT;
      result.textContent = `${toFixedSafe(total, 2)} tCO₂e / yr`;
      breakdown.textContent = `Transport: ${toFixedSafe(
        transportT,
        2
      )} t · Diet: ${toFixedSafe(dietT, 2)} t · Elec: ${toFixedSafe(
        elecT,
        2
      )} t · Base: ${toFixedSafe(baseT, 2)} t`;
      history.push(Number(toFixedSafe(total, 2)));
      if (history.length > 16) history.shift();
      drawSpark(history);
      if (total > 6)
        toast("High footprint — consider swapping short car trips for cycling");
      else if (total < 3) toast("Low footprint — keep it up!");
      result.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.04)" },
          { transform: "scale(1)" },
        ],
        { duration: 600 }
      );
    });
    on($("#resetBtn"), "click", () => {
      people.value = 1;
      km.value = 80;
      meat.value = 3;
      elec.value = 250;
      updateLabels();
      result.textContent = "— tCO₂e / yr";
      breakdown.textContent = "—";
    });
    function drawSpark(values) {
      ctx.clearRect(0, 0, spark.width, spark.height);
      if (values.length < 2) return;
      const w = spark.width,
        h = spark.height,
        pad = 6;
      const max = Math.max(...values),
        min = Math.min(...values);
      const step = (w - 2 * pad) / (values.length - 1);
      ctx.beginPath();
      for (let i = 0; i < values.length; i++) {
        const x = pad + i * step;
        const y =
          h - pad - ((values[i] - min) / (max - min || 1)) * (h - 2 * pad);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(160,230,200,0.95)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.lineTo(pad + (values.length - 1) * step, h - pad);
      ctx.lineTo(pad, h - pad);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "rgba(32,201,151,0.08)");
      g.addColorStop(1, "rgba(96,165,250,0.05)");
      ctx.fillStyle = g;
      ctx.fill();
    }
  })();

  (function quiz() {
    const root = $("#quizArea");
    if (!root) return;
    const data = {
      title: "EcoFootprint — Quiz",
      questions: [
        {
          q: "Approximately how many kg CO₂e does driving 100 km in an average petrol car produce?",
          choices: ["~8 kg", "~20 kg", "~1 kg", "~40 kg"],
          a: 0,
          ex: "Typical small/efficient cars may be around 6–10 kg/100km, larger vehicles more.",
        },
        {
          q: "Which dietary change typically yields the largest per-person emissions reduction?",
          choices: [
            "Reducing red meat",
            "Switching to local produce",
            "Avoiding dairy milk",
            "Eating organic only",
          ],
          a: 0,
          ex: "Ruminant meat (beef) is high-emissions; reducing it often yields significant reductions.",
        },
        {
          q: "About how much CO₂ is emitted per kWh in a carbon‑intensive grid (approx)?",
          choices: ["~0.7 kg/kWh", "~5 kg/kWh", "~0.05 kg/kWh", "~2.5 kg/kWh"],
          a: 0,
          ex: "Values vary by region; 0.4–0.8 is common for many mixed grids.",
        },
        {
          q: "Composting food scraps primarily reduces which greenhouse gas?",
          choices: ["Methane", "Nitrous oxide", "Carbon monoxide", "Ozone"],
          a: 0,
          ex: "Composting diverts organics from anaerobic landfill decomposition that produces methane.",
        },
        {
          q: "Which household action often has large long-term energy savings?",
          choices: [
            "Insulation & efficient heating",
            "Changing lightbulbs weekly",
            "Using single-use plastics",
            "Constantly preheating ovens",
          ],
          a: 0,
          ex: "Insulation and efficient heating/cooling systems can significantly reduce annual energy use.",
        },
      ],
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const blobUrl = URL.createObjectURL(blob);

    fetch(blobUrl)
      .then((r) => r.json())
      .then((json) => {
        const questions = json.questions.slice();
        shuffle(questions);
        start(questions);
      })
      .catch((err) => {
        root.innerHTML = `<div class='muted'>Quiz failed to load: ${err.message}</div>`;
      });

    function start(questions) {
      let idx = 0,
        score = 0;
      render();
      function render() {
        const q = questions[idx];
        root.innerHTML = `<div style='display:flex;flex-direction:column;gap:12px'><div style='font-weight:800'>Question ${
          idx + 1
        } / ${questions.length}</div><div style='font-size:16px'>${escapeHtml(
          q.q
        )}</div><div id='answers' class='answers'></div><div style='display:flex;gap:8px;align-items:center'><button id='skip' class='btn'>Skip</button><div style='margin-left:auto' class='muted'>Score: <span id='qscore'>${score}</span></div></div><div id='explain' class='muted' style='margin-top:8px'></div></div>`;
        const ansRoot = $("#answers");
        const choices = q.choices.slice();
        shuffle(choices);
        choices.forEach((choice) => {
          const b = document.createElement("button");
          b.className = "answer";
          b.textContent = choice;
          b.addEventListener("click", () => select(b, choice, q));
          ansRoot.appendChild(b);
        });
        $("#skip").addEventListener("click", () => {
          idx = (idx + 1) % questions.length;
          render();
        });
      }

      function select(btn, choice, q) {
        $$(".answer").forEach((b) => (b.disabled = true));
        const correct = q.choices[q.a];
        const explain = $("#explain");
        if (choice === correct) {
          btn.classList.add("correct");
          score++;
          $("#qscore").textContent = score;
          explain.textContent = q.ex || "Correct.";
          toast("Correct!");
          smallConfetti(btn);
        } else {
          btn.classList.add("wrong");
          const found = $$(".answer").find((b) => b.textContent === correct);
          if (found) found.classList.add("correct");
          explain.textContent = q.ex || `Correct: ${correct}`;
          toast("Incorrect — explanation shown.");
        }
        setTimeout(() => {
          idx = (idx + 1) % questions.length;
          render();
        }, 1200);
      }
    }

    function shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
    function escapeHtml(s) {
      return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }
    function smallConfetti(anchor) {
      const rect = anchor.getBoundingClientRect();
      for (let i = 0; i < 16; i++) {
        const el = document.createElement("div");
        el.style.position = "fixed";
        el.style.left =
          rect.left + rect.width / 2 + (Math.random() - 0.5) * 60 + "px";
        el.style.top = rect.top + rect.height / 2 + "px";
        const size = 6 + Math.random() * 8;
        el.style.width = size + "px";
        el.style.height = size + "px";
        el.style.borderRadius = "3px";
        el.style.background =
          i % 2
            ? "linear-gradient(90deg,#20c997,#34d399)"
            : "linear-gradient(90deg,#60a5fa,#7c3aed)";
        el.style.pointerEvents = "none";
        document.getElementById("confetti").appendChild(el);
        el.animate(
          [
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            {
              transform: `translateY(-${120 + Math.random() * 200}px) rotate(${
                Math.random() * 360
              }deg)`,
              opacity: 0,
            },
          ],
          {
            duration: 900 + Math.random() * 600,
            easing: "cubic-bezier(.2,.7,.3,1)",
          }
        );
        setTimeout(() => el.remove(), 1600);
      }
    }
  })();

  function toast(msg, ms = 2200) {
    let t = document.getElementById("siteToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "siteToast";
      t.style.position = "fixed";
      t.style.right = "18px";
      t.style.bottom = "18px";
      t.style.background = "linear-gradient(90deg,#20c997,#34d399)";
      t.style.color = "#042018";
      t.style.padding = "10px 14px";
      t.style.borderRadius = "10px";
      t.style.boxShadow = "0 12px 30px rgba(2,6,23,0.5)";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    setTimeout(() => (t.style.opacity = "0"), ms);
  }
})();
