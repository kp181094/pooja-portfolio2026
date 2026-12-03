{
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Keycaps: each one says something about how the tool gets used */
  const notes = {
    "React": "Every day since 2020. Component libraries, mostly.",
    "TypeScript": "Strict mode on. It catches the bugs QA would have.",
    "Redux Toolkit": "For state that crosses screens. Slices over boilerplate.",
    "JavaScript": "ES6+, and I still read the spec when something's odd.",
    "Context API": "For theme, auth and anything that doesn't need Redux.",
    "Tailwind": "Used it on GrupR. Fast for small teams.",
    "HTML & CSS": "Semantic markup first. Accessibility is part of the job.",
    "Jest": "Led unit testing at Infosys. Bugs in production fell 40%.",
    "Testing Library": "Test what the user sees, not the implementation.",
    "Azure DevOps": "Pipelines, boards and releases for the NatWest work.",
    "Git": "Small commits, clear messages, rebased before review.",
    "Figma": "Where I start with designers before any code.",
    "Postman": "Checking an API before I build a screen around it.",
    "Swagger": "Reading the contract so the UI matches the backend.",
    "JIRA": "Sprints and Scrum, two-week cycles.",
    "Next.js": "App Router and Server Actions, used on PeerReview."
  };
  const out = document.getElementById("key-out");
  document.querySelectorAll(".key").forEach((k) => {
    k.addEventListener("click", () => {
      const n = k.dataset.name; out.textContent = `${n}: ${notes[n] || ""}`;
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea")) return;
    const letter = e.key.toLowerCase();
    if (letter.length !== 1) return;
    const k = [...document.querySelectorAll(".key")].find((b) => b.dataset.name.toLowerCase().startsWith(letter));
    if (!k) return;
    k.classList.add("down");
    setTimeout(() => k.classList.remove("down"), 140);
  });

  /* Contact form with validation and real states */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const label = document.getElementById("send-label");
  const btn = form.querySelector("button[type=submit]");
  const rules = [
    ["f-name", "e-name", (v) => v.trim().length >= 2 || "Please tell me your name."],
    ["f-email", "e-email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "That email doesn't look right."],
    ["f-msg", "e-msg", (v) => v.trim().length >= 10 || "A sentence or two about the role, please."]
  ];
  const check = () => {
    let ok = true;
    for (const [id, eid, test] of rules) {
      const input = document.getElementById(id);
      const res = test(input.value);
      const err = document.getElementById(eid);
      if (res === true) { input.removeAttribute("aria-invalid"); err.textContent = ""; }
      else { ok = false; input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", eid); err.textContent = res; }
    }
    return ok;
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status"; status.textContent = "";
    if (!check()) { form.querySelector("[aria-invalid=true]").focus(); return; }
    if (form.action.includes("YOUR_FORM_ID")) {
      status.className = "form-status bad";
      status.textContent = "The form isn't connected yet. Please email poojauttam.kamble18@gmail.com directly.";
      return;
    }
    btn.disabled = true; label.textContent = "Sending…";
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.className = "form-status ok";
      status.textContent = "Thanks, it's in my inbox. I'll reply within two working days.";
    } catch {
      status.className = "form-status bad";
      status.textContent = "That didn't go through. Please try again, or email poojauttam.kamble18@gmail.com.";
    } finally {
      btn.disabled = false; label.textContent = "Send message";
    }
  });
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") check();
  });

  const toggle = document.querySelector(".menu-toggle");
  const links = document.getElementById("nav-links");
  if (toggle && links) {
    const setOpen = (open) => { links.classList.toggle("open", open); document.documentElement.classList.toggle("menu-open", open); toggle.setAttribute("aria-expanded", String(open)); toggle.textContent = open ? "Close" : "Menu"; };
    matchMedia("(min-width: 601px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
    toggle.addEventListener("click", () => setOpen(!links.classList.contains("open")));
    links.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  /* Light / dark toggle, remembered between visits */
  const themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) {
    const root = document.documentElement;
    const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    const sync = () => {
      const d = isDark();
      themeBtn.setAttribute("aria-pressed", String(d));
      themeBtn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode");
      document.querySelector('meta[name="theme-color"]').content = d ? "#0f1419" : "#ffffff";
    };
    themeBtn.addEventListener("click", () => {
      root.dataset.theme = isDark() ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch {}
      sync();
    });
    sync();
  }

  document.getElementById("year").textContent = new Date().getFullYear();
}
