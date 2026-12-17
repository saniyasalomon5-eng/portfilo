/* ==========================================================
   PORTFOLIO SCRIPT - Saniya Salomon
   PART 1: YOUR DATA (edit this part to personalise the site)
   PART 2: SITE FEATURES (you don't need to change this part)
   ========================================================== */

/* ---------- PART 1A: Skills ----------
   level = how comfortable you are (0 to 100). Be honest. */
const skillGroups = {
  "Programming Languages": [["C", 30], ["Python", 30], ["Java", 20], ["JavaScript", 20]],
  "Web Development": [["HTML", 40], ["CSS", 35], ["JavaScript (web)", 20]],
  "CS Fundamentals": [["Data Structures and Algorithms", 15], ["Object-Oriented Programming", 20], ["Database Management Systems", 15], ["Computer Networks", 10], ["Operating Systems", 10]],
  "Tools and Platforms": [["Git and GitHub", 25], ["VS Code", 50], ["MySQL", 15], ["Linux basics", 15]]
};

/* ---------- PART 1B: Achievements ----------
   Everything below is a SAMPLE PLACEHOLDER. Replace with real ones.
   Fields: title, description, date, category, link ("" if none), image ("" uses a placeholder) */
const achievements = [
  { category: "Academic", title: "Sample: Good semester result", description: "Replace with your real result, rank or academic award.", date: "Semester 1, 2026-27", link: "", image: "" },
  { category: "Academic", title: "Sample: Subject topper", description: "Replace with a subject you topped, if this applies to you.", date: "2026-27", link: "", image: "" },
  { category: "Programming", title: "Sample: HackerRank problems solved", description: "Replace with the number of problems or badges you really earned.", date: "2026", link: "https://www.hackerrank.com/", image: "" },
  { category: "Programming", title: "Sample: Beginner coding challenge", description: "Replace with a challenge or contest you completed.", date: "2026", link: "", image: "" },
  { category: "Project", title: "Sample: Built my portfolio website", description: "This website! Built with HTML, CSS and JavaScript.", date: "2026", link: "https://github.com/your-username", image: "" },
  { category: "Project", title: "Sample: Python mini project", description: "Replace with a project you finished.", date: "2026", link: "", image: "" },
  { category: "Technical Event", title: "Sample: Hackathon participation", description: "Replace with the event name and what you worked on.", date: "2026-27", link: "", image: "" },
  { category: "Technical Event", title: "Sample: Technical workshop attended", description: "Replace with the workshop topic and organiser.", date: "2026-27", link: "", image: "" },
  { category: "Learning", title: "Sample: Online programming course", description: "Replace with a course you completed (for example NPTEL).", date: "2026", link: "", image: "" },
  { category: "Leadership", title: "Sample: Volunteered at a college tech event", description: "Replace with your role and the event name.", date: "2026-27", link: "", image: "" }
];

/* ---------- PART 1C: Projects ----------
   github / demo: paste your links. "#" means "not added yet". */
const projects = [
  { title: "Personal Portfolio Website", description: "A responsive site that presents my skills and work.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" },
  { title: "Simple Calculator", description: "Basic arithmetic with a clean on-screen keypad.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" },
  { title: "Student Record Management System", description: "Add, search, update and delete student records.", tech: ["Python"], github: "#", demo: "#" },
  { title: "To-Do List Application", description: "Add, complete and delete daily tasks.", tech: ["JavaScript"], github: "#", demo: "#" },
  { title: "Library Management System", description: "Track books and members using a database.", tech: ["Python", "MySQL"], github: "#", demo: "#" },
  { title: "Number Guessing Game", description: "Guess the secret number with hints after each try.", tech: ["Python"], github: "#", demo: "#" },
  { title: "Tic-Tac-Toe Game", description: "Two-player game with win and draw detection.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" }
];

/* ---------- PART 1D: Certificates ---------- */
const certificates = [
  { title: "Sample: Programming Fundamentals", org: "Replace with issuer", date: "Month Year", image: "", link: "" },
  { title: "Sample: Python Certification", org: "Replace with issuer", date: "Month Year", image: "", link: "" },
  { title: "Sample: Web Development Certificate", org: "Replace with issuer", date: "Month Year", image: "", link: "" },
  { title: "Sample: Database Certificate", org: "Replace with issuer", date: "Month Year", image: "", link: "" },
  { title: "Sample: Technical Workshop Certificate", org: "Replace with organiser", date: "Month Year", image: "", link: "" },
  { title: "Sample: Online Course Completion", org: "Replace with platform", date: "Month Year", image: "", link: "" }
];

/* ---------- PART 1E: Workshops and activities (timeline) ---------- */
const activities = [
  { date: "Month Year", title: "Sample: College workshop", text: "Replace with the topic and what you learned." },
  { date: "Month Year", title: "Sample: Technical seminar", text: "Replace with the speaker or topic." },
  { date: "Month Year", title: "Sample: Hackathon", text: "Replace with your team, idea and result." },
  { date: "Month Year", title: "Sample: Department activity or tech fest", text: "Replace with your role." },
  { date: "Month Year", title: "Sample: Volunteering / peer-learning session", text: "Replace with what you helped with." }
];

/* ---------- PART 1F: Typing animation words ---------- */
const typingWords = ["Learning to code", "Building projects", "Solving problems", "Exploring technology"];


/* ==========================================================
   PART 2: SITE FEATURES
   ========================================================== */

/* Small helper: shortcut for document.querySelector */
const $ = (selector) => document.querySelector(selector);

/* Makes a simple placeholder picture (SVG) so images always have something to show */
function placeholderImage(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#cfc3ee"/><text x="320" y="180" font-family="sans-serif" font-size="26" fill="#3d2f66" text-anchor="middle">${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* Turns text into safe text (so special characters can't break the page) */
function safe(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ---------- Navigation: hamburger menu ---------- */
const hamburger = $("#hamburger");
const navLinks = $("#nav-links");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});
// Close the menu after choosing a link (smooth scrolling itself is done by CSS)
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Dark / light mode ---------- */
const themeToggle = $("#theme-toggle");
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage not available: ignore */ }
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem("theme") || "light"; } catch (e) {}
setTheme(savedTheme);
themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

/* ---------- Typing animation ---------- */
const typingEl = $("#typing");
let wordIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = typingWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  typingEl.textContent = word.slice(0, charIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }       // pause when word is complete
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % typingWords.length; delay = 400; }
  setTimeout(typeLoop, delay);
}
typeLoop();

/* ---------- Skills (editable) ---------- */
const skillBox = $("#skill-groups");
const groupSelect = $("#new-skill-group");

function skillHTML(name, level) {
  return `<div class="skill" data-level="${level}">
    <div class="skill-top"><span>${safe(name)}</span>
      <button class="remove-skill" aria-label="Remove ${safe(name)}" title="Remove">×</button></div>
    <div class="bar" role="img" aria-label="${safe(name)} comfort level ${level} percent"><i></i></div></div>`;
}
function renderSkills() {
  skillBox.innerHTML = "";
  groupSelect.innerHTML = "";
  for (const group in skillGroups) {
    skillBox.insertAdjacentHTML("beforeend",
      `<div class="skill-card reveal visible" data-group="${safe(group)}"><h3>${safe(group)}</h3>${skillGroups[group].map(s => skillHTML(s[0], s[1])).join("")}</div>`);
    groupSelect.insertAdjacentHTML("beforeend", `<option>${safe(group)}</option>`);
  }
  // Fill the bars a moment later so the width animation plays
  setTimeout(() => document.querySelectorAll(".skill").forEach(el => { el.querySelector("i").style.width = el.dataset.level + "%"; }), 100);
}
renderSkills();

// Remove a skill
skillBox.addEventListener("click", (e) => {
  if (!e.target.classList.contains("remove-skill")) return;
  const group = e.target.closest(".skill-card").dataset.group;
  const name = e.target.closest(".skill").querySelector("span").textContent;
  skillGroups[group] = skillGroups[group].filter(s => s[0] !== name);
  e.target.closest(".skill").remove();
});
// Turn edit mode on/off
$("#edit-skills").addEventListener("click", (e) => {
  const editing = skillBox.classList.toggle("editing");
  $("#add-skill-form").hidden = !editing;
  e.target.textContent = editing ? "Done editing" : "Edit skills";
});
// Add a new skill (starts at 10%: honest beginner level)
$("#add-skill-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#new-skill").value.trim();
  if (!name) return;
  skillGroups[groupSelect.value].push([name, 10]);
  const editing = skillBox.classList.contains("editing");
  renderSkills();
  if (editing) skillBox.classList.add("editing");
  e.target.reset();
});
/* Note: skill changes last until the page is refreshed. To keep them, edit skillGroups above. */

/* ---------- Achievements (with category filter) ---------- */
const categories = ["All", ...new Set(achievements.map(a => a.category))];
const filterBox = $("#achievement-filters");
const achGrid = $("#achievement-grid");

filterBox.innerHTML = categories.map((c, i) => `<button class="filter-btn${i === 0 ? " active" : ""}" data-cat="${c}">${c}</button>`).join("");
achGrid.innerHTML = achievements.map(a => `
  <article class="card reveal" data-cat="${a.category}">
    <img class="card-img" src="${a.image || placeholderImage("Certificate / proof placeholder")}" alt="Proof for ${safe(a.title)}" data-preview="${safe(a.title)}">
    <div class="card-body">
      <span class="badge">${a.category}</span>
      <h3>${safe(a.title)}</h3>
      <p>${safe(a.description)}</p>
      <span class="meta">${safe(a.date)}</span>
      <div class="card-actions">${a.link ? `<a class="btn btn-small" href="${a.link}" target="_blank" rel="noopener">View link</a>` : `<span class="sample-tag">No link yet</span>`}</div>
    </div>
  </article>`).join("");

filterBox.addEventListener("click", (e) => {
  if (!e.target.dataset.cat) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b === e.target));
  achGrid.querySelectorAll(".card").forEach(card => {
    card.classList.toggle("hide", e.target.dataset.cat !== "All" && card.dataset.cat !== e.target.dataset.cat);
  });
});

/* ---------- Projects ---------- */
function linkButton(label, url, primary) {
  // "#" means the link has not been added yet, so we tell the visitor instead of jumping to the top
  const cls = primary ? "btn btn-small btn-primary" : "btn btn-small";
  return url === "#"
    ? `<a class="${cls} no-link" href="#projects">${label}</a>`
    : `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
}
$("#project-grid").innerHTML = projects.map(p => `
  <article class="card project-card reveal">
    <div class="card-img-wrap"><img class="card-img" src="${placeholderImage(safe(p.title))}" alt="Preview placeholder for ${safe(p.title)}" data-preview="${safe(p.title)}"></div>
    <div class="card-body">
      <h3>${safe(p.title)}</h3>
      <p>${safe(p.description)}</p>
      <div class="tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="card-actions">${linkButton("GitHub", p.github, true)}${linkButton("Live Demo", p.demo, false)}</div>
    </div>
  </article>`).join("");

/* ---------- Certificates ---------- */
$("#cert-grid").innerHTML = certificates.map((c, i) => `
  <article class="card reveal">
    <img class="card-img" src="${c.image || placeholderImage("Certificate placeholder")}" alt="Certificate image for ${safe(c.title)}">
    <div class="card-body">
      <h3>${safe(c.title)}</h3>
      <p>${safe(c.org)}</p>
      <span class="meta">${safe(c.date)}</span>
      <div class="card-actions"><button class="btn btn-small btn-primary" data-cert="${i}">View Certificate</button></div>
    </div>
  </article>`).join("");

/* ---------- Activities timeline ---------- */
$("#activity-timeline").innerHTML = activities.map(a => `
  <li class="tl-item reveal"><span class="tl-date">${safe(a.date)}</span><h4>${safe(a.title)}</h4><p>${safe(a.text)}</p></li>`).join("");

/* ---------- Preview window (modal) for certificates and proof images ---------- */
const modal = $("#modal");
function openModal(title, imgSrc, note) {
  $("#modal-title").textContent = title;
  $("#modal-img").src = imgSrc;
  $("#modal-img").alt = title;
  $("#modal-note").textContent = note;
  modal.hidden = false;
  $("#modal-close").focus();
}
function closeModal() { modal.hidden = true; }

document.addEventListener("click", (e) => {
  // Click on an achievement or project image
  if (e.target.dataset.preview) openModal(e.target.dataset.preview, e.target.src, "Preview. Replace the placeholder with your own image.");
  // Click on "View Certificate"
  if (e.target.dataset.cert) {
    const c = certificates[e.target.dataset.cert];
    if (c.link) window.open(c.link, "_blank", "noopener");
    else openModal(c.title, c.image || placeholderImage("Certificate placeholder"), "Sample placeholder. Add your certificate image or link in script.js.");
  }
  // Project links that are not added yet
  if (e.target.classList.contains("no-link")) {
    e.preventDefault();
    alert("This link isn't added yet. Add your GitHub or demo URL in script.js.");
  }
  // Close by clicking outside the box
  if (e.target === modal) closeModal();
});
$("#modal-close").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ---------- Active nav link + back-to-top button ---------- */
const sections = document.querySelectorAll("main section[id]");
const toTop = $("#to-top");
function onScroll() {
  let current = "home";
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 120) current = sec.id; });
  if (current === "education") current = "about";       // education sits inside About
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
  toTop.hidden = window.scrollY < 500;
}
window.addEventListener("scroll", onScroll);
onScroll();
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Contact form validation ---------- */
const form = $("#contact-form");
function showError(id, message) {
  $("#" + id + "-error").textContent = message;
  $("#" + id).classList.toggle("invalid", message !== "");
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const subject = $("#subject").value.trim();
  const message = $("#message").value.trim();
  let ok = true;

  showError("name", name.length < 2 ? "Enter your name (at least 2 letters)." : "");
  showError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email, like name@example.com.");
  showError("subject", subject.length < 3 ? "Enter a subject (at least 3 characters)." : "");
  showError("message", message.length < 10 ? "Write a message (at least 10 characters)." : "");
  ok = !form.querySelector(".invalid");

  if (ok) {
    // There is no server, so we open the visitor's email app with the message filled in.
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    $("#form-status").textContent = "Your email app should open with the message ready to send.";
    form.reset();
  } else {
    $("#form-status").textContent = "Please fix the highlighted fields.";
  }
});

/* ---------- Footer year ---------- */
$("#year").textContent = new Date().getFullYear();
