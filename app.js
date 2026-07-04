const STORAGE_KEY = "bjj-memory-map-sessions";

const taxonomy = [
  entry("Single-leg takedown", "Stand-up / Takedowns", "Standing", ["stand-up", "takedown"], ["single leg", "single-leg"]),
  entry("Double-leg takedown", "Stand-up / Takedowns", "Standing", ["stand-up", "takedown"], ["double leg", "double-leg"]),
  entry("Arm drag", "Stand-up / Entries", "Standing / seated guard", ["entry", "back attacks"], ["arm drag", "armdrag"]),
  entry("Snap down", "Stand-up / Entries", "Front headlock", ["stand-up", "front headlock"], ["snap down", "snapdown"]),
  entry("Back take", "Back Control", "Back control", ["back attacks", "control"], ["back take", "take the back", "taking the back"]),
  entry("Rear naked choke", "Submissions", "Back control", ["submission", "back attacks", "no-gi"], ["rear naked choke", "rnc"]),
  entry("Bow and arrow choke", "Submissions", "Back control", ["submission", "back attacks", "gi"], ["bow and arrow", "bow-and-arrow"]),
  entry("Knee cut pass", "Guard Passing", "Half guard / open guard", ["guard passing", "top control"], ["knee cut", "knee slice"]),
  entry("Knee shield pass", "Guard Passing", "Half guard", ["half guard", "guard passing"], ["knee shield pass", "knee shield passing", "smash knee shield"]),
  entry("Torreando pass", "Guard Passing", "Open guard", ["guard passing", "top control"], ["torreando", "bullfighter pass"]),
  entry("Over-under pass", "Guard Passing", "Open guard", ["guard passing", "top control"], ["over under", "over-under"]),
  entry("Side control", "Pins and Control", "Side control", ["top control", "side control"], ["side control", "cross side"]),
  entry("Mount", "Pins and Control", "Mount", ["top control", "mount"], ["mount", "mounted position"]),
  entry("Knee on belly", "Pins and Control", "Knee on belly", ["top control"], ["knee on belly", "knee ride"]),
  entry("North-south", "Pins and Control", "North-south", ["top control"], ["north south", "north-south"]),
  entry("Arm triangle", "Submissions", "Side control / mount", ["submission", "top control"], ["arm triangle", "kata gatame"]),
  entry("Closed guard", "Guard", "Closed guard", ["closed guard", "guard"], ["closed guard"]),
  entry("Half guard", "Guard", "Half guard", ["half guard", "guard"], ["half guard"]),
  entry("Open guard", "Guard", "Open guard", ["open guard", "guard"], ["open guard"]),
  entry("Butterfly guard", "Open Guard", "Open guard", ["open guard", "sweep"], ["butterfly guard", "butterfly"]),
  entry("De La Riva guard", "Open Guard", "Open guard", ["open guard", "gi"], ["de la riva", "dlr"]),
  entry("Spider guard", "Open Guard", "Open guard", ["open guard", "gi"], ["spider guard"]),
  entry("Lasso guard", "Open Guard", "Open guard", ["open guard", "gi"], ["lasso guard", "lasso"]),
  entry("Single-leg X", "Open Guard", "Open guard", ["open guard", "leg entanglement"], ["single-leg x", "single leg x", "slx"]),
  entry("Ashi garami", "Leg Locks", "Leg entanglement", ["leg locks", "no-gi"], ["ashi", "ashi garami"]),
  entry("Heel hook", "Leg Locks", "Leg entanglement", ["leg locks", "submission", "no-gi"], ["heel hook"]),
  entry("Straight ankle lock", "Leg Locks", "Leg entanglement", ["leg locks", "submission"], ["ankle lock", "straight ankle"]),
  entry("Scissor sweep", "Sweeps", "Closed guard", ["sweep", "closed guard"], ["scissor sweep"]),
  entry("Flower sweep", "Sweeps", "Closed guard", ["sweep", "closed guard"], ["flower sweep", "pendulum sweep"]),
  entry("Hip bump sweep", "Sweeps", "Closed guard", ["sweep", "closed guard"], ["hip bump"]),
  entry("Frame escape", "Escapes", "Bottom side control", ["escape", "side control"], ["frame escape", "framing", "frame on neck", "frame on the neck", "frame"]),
  entry("Guard recovery", "Guard Retention", "Transition", ["guard retention", "escape"], ["recover guard", "guard recovery", "knee inside", "reguard"]),
  entry("Bridge and roll escape", "Escapes", "Bottom mount", ["escape", "mount"], ["upa", "bridge and roll"]),
  entry("Elbow knee escape", "Escapes", "Bottom mount", ["escape", "mount"], ["elbow escape", "elbow knee"]),
  entry("Armbar", "Submissions", "Guard / mount / side control", ["submission"], ["armbar", "juji gatame"]),
  entry("Triangle choke", "Submissions", "Guard", ["submission", "guard"], ["triangle choke", "triangle"]),
  entry("Omoplata", "Submissions", "Guard", ["submission", "guard"], ["omoplata"]),
  entry("Kimura", "Submissions", "Guard / side control", ["submission", "control"], ["kimura"]),
  entry("Americana", "Submissions", "Side control / mount", ["submission", "top control"], ["americana", "keylock"]),
  entry("Guillotine", "Submissions", "Front headlock", ["submission", "no-gi"], ["guillotine"]),
  entry("D'Arce choke", "Submissions", "Front headlock / half guard", ["submission", "no-gi"], ["darce", "d'arce", "brabo"]),
  entry("Shrimp escape drill", "Drills", "Movement drill", ["drill", "escape"], ["shrimp", "hip escape"]),
  entry("Technical stand-up", "Drills", "Movement drill", ["drill", "stand-up"], ["technical stand up", "technical stand-up"]),
  entry("Sparring round notes", "Sparring Notes", "Live training", ["sparring"], ["rolling", "sparring", "live rounds"]),
  entry("Mistake noted", "Mistakes and Lessons", "Review", ["mistake", "review"], ["mistake", "struggled", "kept getting"])
];

let sessions = loadSessions();
let currentAnalysis = null;
let activeCategory = "All";
let activePosition = "All";
let calendarCursor = new Date();
let selectedCalendarDate = new Date().toISOString().slice(0, 10);
let selectedNodeId = "";
let recognition = null;

const $ = (id) => document.getElementById(id);

function entry(name, category, position, tags, aliases) {
  return { name, category, position, tags, aliases };
}

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function loadSessions() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

function analyzeTranscript(transcript, classType) {
  const lower = transcript.toLowerCase();
  const found = [];
  const seen = new Set();

  taxonomy.forEach((item) => {
    const matchedAlias = item.aliases.find((alias) => containsTerm(lower, alias));
    if (matchedAlias && !seen.has(item.name)) {
      seen.add(item.name);
      found.push({
        id: slug(item.name),
        name: item.name,
        category: item.category,
        position: item.position,
        tags: item.tags,
        matchedAlias,
        index: lower.indexOf(matchedAlias)
      });
    }
  });

  const techniques = found.sort((a, b) => a.index - b.index);
  const categories = [...new Set(techniques.map((tech) => tech.category))];
  const tags = [...new Set(techniques.flatMap((tech) => tech.tags).concat(classType.toLowerCase()))];
  const sequence = buildSequence(techniques, transcript);

  return {
    id: crypto.randomUUID(),
    date: $("sessionDate").value || new Date().toISOString().slice(0, 10),
    classType,
    rawTranscript: transcript,
    sessionTitle: buildTitle(techniques, classType),
    summary: buildSummary(techniques, categories, transcript),
    categories,
    techniques,
    positions: [...new Set(techniques.map((tech) => tech.position))],
    sequence,
    tags,
    mistakes: extractNotes(transcript, ["struggled", "mistake", "hard", "missed", "kept getting", "need to"]),
    reviewNotes: buildReviewNotes(techniques, transcript),
    mindMap: buildMindMap(sequence),
    nodeNotes: {}
  };
}

function containsTerm(source, term) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(source);
}

function buildTitle(techniques, classType) {
  if (!techniques.length) return `${classType} Session Notes`;
  const names = techniques.filter((tech) => tech.name !== "Mistake noted").slice(0, 3).map((tech) => tech.name);
  if (!names.length) return `${classType} Review Notes`;
  return names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

function buildSummary(techniques, categories, transcript) {
  if (!techniques.length) {
    return "This session note is saved for review. Add technique names or use the generated structure after speaking.";
  }
  const focus = categories.length ? categories.join(", ").toLowerCase() : "training notes";
  const chain = techniques.filter((tech) => tech.name !== "Mistake noted").map((tech) => tech.name).join(" into ");
  return `This session focused on ${focus}${chain ? `, connecting ${chain}` : ""}. Original recap: ${transcript}`;
}

function buildSequence(techniques, transcript) {
  if (!techniques.length) return [];
  const sequence = [];
  const chainLanguage = /\b(into|then|after that|transition|finished|finish|setup|from)\b/i.test(transcript);

  techniques.forEach((tech) => {
    if (tech.name === "Mistake noted") return;
    if (chainLanguage && !sequence.includes(tech.position)) sequence.push(tech.position);
    sequence.push(tech.name);
  });

  return sequence.length ? sequence : techniques.map((tech) => tech.name);
}

function buildMindMap(sequence) {
  const nodes = sequence.map((label, index) => ({
    id: slug(`${label}-${index}`),
    label,
    type: inferNodeType(label, index)
  }));
  return {
    nodes,
    edges: nodes.slice(1).map((node, index) => ({ from: nodes[index].id, to: node.id }))
  };
}

function inferNodeType(label, index) {
  const found = taxonomy.find((item) => item.name === label || item.position === label);
  if (found && found.name === label) return "technique";
  if (found && found.position === label) return "position";
  return index % 2 === 0 ? "position" : "technique";
}

function extractNotes(transcript, cues) {
  const sentences = transcript.split(/[.!?]/).map((line) => line.trim()).filter(Boolean);
  return sentences.filter((sentence) => cues.some((cue) => sentence.toLowerCase().includes(cue)));
}

function buildReviewNotes(techniques, transcript) {
  const struggled = extractNotes(transcript, ["struggled", "mistake", "hard", "missed", "review", "need to"]);
  const notes = struggled.map((note) => `Review: ${note}.`);
  techniques.filter((tech) => tech.name !== "Mistake noted").slice(0, 3).forEach((tech) => {
    const cue = tech.category.includes("Submissions") ? "finishing mechanics and control before the tap" : tech.category.includes("Escapes") ? "first frame, hip angle, and timing" : tech.category.includes("Guard Passing") ? "head position, hip control, and stabilization" : "entry, control, and exit";
    notes.push(`Revisit ${tech.name}: focus on ${cue}.`);
  });
  return [...new Set(notes)].slice(0, 5);
}

function renderAnalysis(analysis) {
  currentAnalysis = normalizeSession(analysis);
  selectedNodeId = "";
  $("summary").hidden = false;
  $("titleInput").value = currentAnalysis.sessionTitle;
  $("summaryInput").value = currentAnalysis.summary;
  $("tagList").innerHTML = currentAnalysis.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
  $("techniqueList").innerHTML = currentAnalysis.techniques.map((tech) => `
    <div class="item"><strong>${escapeHtml(tech.name)}</strong><span>${escapeHtml(tech.category)} - ${escapeHtml(tech.position)}</span></div>
  `).join("") || `<div class="item">No known techniques detected yet. Add more detail to the transcript and regenerate.</div>`;
  $("reviewList").innerHTML = currentAnalysis.reviewNotes.map((note) => `<div class="item">${escapeHtml(note)}</div>`).join("");
  $("rawTranscript").textContent = currentAnalysis.rawTranscript;
  $("positionList").innerHTML = currentAnalysis.positions.map((position) => `<span class="tag">${escapeHtml(position)}</span>`).join("") || `<span class="tag">No positions detected</span>`;
  $("mistakeList").innerHTML = currentAnalysis.mistakes.map((note) => `<div class="item">${escapeHtml(note)}</div>`).join("") || `<div class="item">No specific mistakes captured.</div>`;
  $("deleteButton").hidden = !sessions.some((session) => session.id === currentAnalysis.id);
  renderMindMap(currentAnalysis.mindMap);
  renderNodeNotePanel();
  location.hash = "summary";
}

function normalizeSession(session) {
  return {
    nodeNotes: {},
    ...session,
    nodeNotes: session.nodeNotes || {}
  };
}

function renderMindMap(map) {
  if (!map.nodes.length) {
    $("mindMap").innerHTML = `<div class="item">Mind map appears after techniques are detected.</div>`;
    return;
  }

  const width = Math.max(640, map.nodes.length * 150);
  const height = 250;
  const nodeMarkup = map.nodes.map((node, index) => {
    const x = 42 + index * 140;
    const y = node.type === "position" ? 58 : 138;
    const fill = node.type === "position" ? "#003629" : node.type === "transition" ? "#1b4d3e" : "#a0401f";
    const hasNote = currentAnalysis?.nodeNotes?.[node.id];
    return `<g data-node-id="${escapeHtml(node.id)}" tabindex="0" class="${node.id === selectedNodeId ? "is-selected" : ""}" role="button" aria-label="Open notes for ${escapeHtml(node.label)}">
      <rect class="node-card" x="${x}" y="${y}" width="112" height="58" fill="${fill}"></rect>
      <text x="${x + 56}" y="${y + 25}" fill="white" font-size="12" font-weight="800" text-anchor="middle">${escapeSvg(node.label.slice(0, 16))}</text>
      <text x="${x + 56}" y="${y + 42}" fill="white" opacity=".8" font-size="10" text-anchor="middle">${node.type}${hasNote ? " note" : ""}</text>
    </g>`;
  }).join("");
  const edgeMarkup = map.edges.map((edge) => {
    const fromIndex = map.nodes.findIndex((node) => node.id === edge.from);
    const toIndex = map.nodes.findIndex((node) => node.id === edge.to);
    const x1 = 154 + fromIndex * 140;
    const y1 = map.nodes[fromIndex].type === "position" ? 87 : 167;
    const x2 = 42 + toIndex * 140;
    const y2 = map.nodes[toIndex].type === "position" ? 87 : 167;
    return `<path d="M ${x1} ${y1} C ${x1 + 36} ${y1}, ${x2 - 36} ${y2}, ${x2} ${y2}" stroke="#1b4d3e" stroke-width="2" fill="none" marker-end="url(#arrow)"></path>`;
  }).join("");

  $("mindMap").innerHTML = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="BJJ technique mind map">
    <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#1b4d3e"></path></marker></defs>
    ${edgeMarkup}
    ${nodeMarkup}
  </svg>`;
}

function renderNodeNotePanel() {
  const node = currentAnalysis?.mindMap?.nodes.find((item) => item.id === selectedNodeId);
  $("nodeNotePanel").hidden = !node;
  if (!node) {
    $("selectedNodeLabel").textContent = "Select a node";
    $("nodeNoteInput").value = "";
    return;
  }
  $("selectedNodeLabel").textContent = node.label;
  $("nodeNoteInput").value = currentAnalysis.nodeNotes[node.id] || "";
}

function selectMindMapNode(nodeId) {
  if (!currentAnalysis?.mindMap?.nodes.some((node) => node.id === nodeId)) return;
  selectedNodeId = nodeId;
  renderMindMap(currentAnalysis.mindMap);
  renderNodeNotePanel();
}

function saveNodeNote() {
  if (!currentAnalysis || !selectedNodeId) return;
  const note = $("nodeNoteInput").value.trim();
  currentAnalysis.nodeNotes = { ...(currentAnalysis.nodeNotes || {}) };
  if (note) {
    currentAnalysis.nodeNotes[selectedNodeId] = note;
  } else {
    delete currentAnalysis.nodeNotes[selectedNodeId];
  }
  const savedIndex = sessions.findIndex((session) => session.id === currentAnalysis.id);
  if (savedIndex >= 0) {
    sessions[savedIndex] = currentAnalysis;
    persist();
  }
  renderMindMap(currentAnalysis.mindMap);
  renderNodeNotePanel();
  $("speechStatus").textContent = savedIndex >= 0 ? "Node note saved." : "Node note added. Save the session to keep it.";
}

function clearNodeNote() {
  if (!currentAnalysis || !selectedNodeId) return;
  $("nodeNoteInput").value = "";
  saveNodeNote();
}

function escapeSvg(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function renderApp() {
  const filtered = getFilteredSessions();
  $("sessionCount").textContent = sessions.length;
  $("techniqueCount").textContent = new Set(sessions.flatMap((session) => session.techniques.map((tech) => tech.name))).size;
  $("reviewCount").textContent = sessions.reduce((sum, session) => sum + session.reviewNotes.length, 0);
  renderFilters();
  renderPositionFilter();
  renderCalendar(filtered);
  renderHistory(filtered);
  renderLibrary(filtered);
  renderInsights();
}

function getFilteredSessions() {
  const query = $("searchInput").value.trim().toLowerCase();
  return sessions.filter((session) => {
    const text = JSON.stringify(session).toLowerCase();
    const categoryMatch = activeCategory === "All" || session.categories.includes(activeCategory);
    const positionMatch = activePosition === "All" || session.positions.includes(activePosition);
    return categoryMatch && positionMatch && (!query || text.includes(query));
  });
}

function renderFilters() {
  const categories = ["All", ...new Set(sessions.flatMap((session) => session.categories))];
  $("categoryFilters").innerHTML = categories.map((category) => `
    <button class="filter-chip ${category === activeCategory ? "active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>
  `).join("");
}

function renderPositionFilter() {
  const positions = ["All", ...new Set(sessions.flatMap((session) => session.positions).filter(Boolean))];
  if (!positions.includes(activePosition)) activePosition = "All";
  $("positionFilter").innerHTML = positions.map((position) => `
    <option value="${escapeHtml(position)}" ${position === activePosition ? "selected" : ""}>${position === "All" ? "All positions" : escapeHtml(position)}</option>
  `).join("");
}

function renderCalendar(filtered) {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const monthName = calendarCursor.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  $("calendarMonthLabel").textContent = monthName;

  const firstOfMonth = new Date(year, month, 1);
  const gridStart = new Date(year, month, 1 - firstOfMonth.getDay());
  const todayKey = new Date().toISOString().slice(0, 10);
  const sessionsByDate = groupSessionsByDate(filtered);
  const days = [];

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const key = toDateKey(date);
    const daySessions = sessionsByDate.get(key) || [];
    const topTopic = getDayTopic(daySessions);
    days.push(`
      <button class="calendar-day ${date.getMonth() === month ? "" : "is-muted"} ${key === todayKey ? "is-today" : ""} ${key === selectedCalendarDate ? "is-selected" : ""} ${daySessions.length ? "has-sessions" : ""}" type="button" data-date="${key}">
        <span class="day-number">${date.getDate()}</span>
        ${daySessions.length ? `<span class="day-count">${daySessions.length}</span>` : ""}
        ${topTopic ? `<span class="day-topic">${escapeHtml(topTopic)}</span>` : ""}
      </button>
    `);
  }

  $("calendarGrid").innerHTML = days.join("");
  renderSelectedDay(filtered);
}

function renderSelectedDay(filtered) {
  const daySessions = filtered.filter((session) => session.date === selectedCalendarDate);
  const readable = new Date(`${selectedCalendarDate}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  $("selectedDayTitle").textContent = `${readable} (${daySessions.length})`;
  $("selectedDaySessions").innerHTML = daySessions.map((session) => renderSessionButton(session)).join("") || `<div class="session-item">No matching sessions saved for this day.</div>`;
}

function groupSessionsByDate(list) {
  const groups = new Map();
  list.forEach((session) => {
    const current = groups.get(session.date) || [];
    current.push(session);
    groups.set(session.date, current);
  });
  return groups;
}

function getDayTopic(daySessions) {
  const first = daySessions[0];
  if (!first) return "";
  return first.techniques.slice(0, 2).map((tech) => tech.name).join(", ") || first.sessionTitle;
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function renderHistory(filtered) {
  $("historyList").innerHTML = filtered.map(renderSessionButton).join("") || `<div class="session-item">No sessions match yet.</div>`;
}

function renderSessionButton(session) {
  return `
    <div class="session-item">
      <button class="session-main" type="button" data-session="${escapeHtml(session.id)}">
        <strong>${escapeHtml(session.sessionTitle)}</strong>
        <p class="session-meta">${escapeHtml(session.date)} - ${escapeHtml(session.classType)} - ${escapeHtml(session.categories.join(", "))}</p>
      </button>
      <div class="session-actions">
        <button class="mini-button" type="button" data-edit-session="${escapeHtml(session.id)}">Edit notes</button>
        <button class="mini-button danger" type="button" data-delete-session="${escapeHtml(session.id)}">Delete</button>
      </div>
    </div>
  `;
}

function renderLibrary(filtered) {
  const countMap = new Map();
  filtered.flatMap((session) => session.techniques).forEach((tech) => {
    const current = countMap.get(tech.name) || { ...tech, count: 0 };
    current.count += 1;
    countMap.set(tech.name, current);
  });
  $("libraryList").innerHTML = [...countMap.values()].sort((a, b) => b.count - a.count).map((tech) => `
    <div class="library-item">
      <strong>${escapeHtml(tech.name)}</strong>
      <p class="library-meta">${escapeHtml(tech.category)} - ${escapeHtml(tech.position)} - ${tech.count} session${tech.count === 1 ? "" : "s"}</p>
    </div>
  `).join("") || `<div class="library-item">Technique mentions will collect here.</div>`;
}

function renderInsights() {
  const categoryCounts = new Map();
  sessions.flatMap((session) => session.categories).forEach((category) => categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1));
  const top = [...categoryCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  const neglected = ["Escapes", "Guard Passing", "Sweeps", "Submissions", "Back Control"].filter((category) => !categoryCounts.has(category));
  $("insights").innerHTML = [
    ...top.map(([category, count]) => `<div class="insight"><strong>${escapeHtml(category)}</strong><p class="session-meta">Practiced in ${count} saved session${count === 1 ? "" : "s"}.</p></div>`),
    neglected.length ? `<div class="insight"><strong>Suggested review</strong><p class="session-meta">Neglected lately: ${escapeHtml(neglected.slice(0, 3).join(", "))}.</p></div>` : ""
  ].join("") || `<div class="insight">Save a session to unlock practice trends.</div>`;
}

function startSpeech() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    $("speechStatus").textContent = "Voice recognition is not available in this browser. Paste or type your recap instead.";
    return;
  }
  if (recognition) {
    recognition.stop();
    recognition = null;
    return;
  }
  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.onresult = (event) => {
    const text = [...event.results].map((result) => result[0].transcript).join(" ");
    $("transcriptInput").value = text;
  };
  recognition.onend = () => {
    $("recordButton").classList.remove("is-recording");
    $("recordButton").lastChild.textContent = " Start voice note";
    recognition = null;
  };
  $("recordButton").classList.add("is-recording");
  $("recordButton").lastChild.textContent = " Listening...";
  $("speechStatus").textContent = "Listening. Tap again to stop.";
  recognition.start();
}

function seedSample() {
  const today = new Date();
  const earlier = new Date();
  earlier.setDate(today.getDate() - 3);
  const older = new Date();
  older.setDate(today.getDate() - 8);

  const samples = [
    {
      date: toDateKey(today),
      classType: "No-gi",
      transcript: "We started with arm drag to back take, then worked on rear naked choke finishing details. After that we did half guard knee shield passing into side control, then an arm triangle setup. I struggled to keep shoulder pressure during the pass."
    },
    {
      date: toDateKey(earlier),
      classType: "Gi",
      transcript: "Today was closed guard. We drilled breaking posture, scissor sweep, then armbar and triangle choke follow ups. I need to review keeping sleeve control."
    },
    {
      date: toDateKey(older),
      classType: "No-gi",
      transcript: "We worked bottom side control escapes with framing, getting the knee inside, guard recovery, and shrimp escape drill. Rolling rounds exposed a mistake with late frames."
    }
  ];

  const seeded = samples.map((sample) => {
    $("sessionDate").value = sample.date;
    return analyzeTranscript(sample.transcript, sample.classType);
  });

  sessions = [...seeded, ...sessions.filter((session) => !seeded.some((sample) => sample.date === session.date && sample.sessionTitle === session.sessionTitle))];
  persist();
  $("sessionDate").value = toDateKey(today);
  $("transcriptInput").value = samples[0].transcript;
  $("classType").value = samples[0].classType;
  calendarCursor = today;
  selectedCalendarDate = toDateKey(today);
  renderApp();
  renderAnalysis(seeded[0]);
  $("speechStatus").textContent = "Loaded sample sessions across the calendar.";
}

function saveCurrentSession() {
  if (!currentAnalysis) return;
  const saved = {
    ...currentAnalysis,
    nodeNotes: currentAnalysis.nodeNotes || {},
    sessionTitle: $("titleInput").value.trim() || currentAnalysis.sessionTitle,
    summary: $("summaryInput").value.trim() || currentAnalysis.summary
  };
  sessions = [saved, ...sessions.filter((session) => session.id !== saved.id)];
  currentAnalysis = saved;
  persist();
  renderApp();
  renderAnalysis(saved);
  $("speechStatus").textContent = "Session saved to history.";
}

function deleteCurrentSession() {
  if (!currentAnalysis) return;
  deleteSessionById(currentAnalysis.id);
}

function deleteSessionById(sessionId) {
  sessions = sessions.filter((session) => session.id !== sessionId);
  persist();
  if (currentAnalysis?.id === sessionId) {
    $("summary").hidden = true;
    $("nodeNotePanel").hidden = true;
    currentAnalysis = null;
    selectedNodeId = "";
  }
  renderApp();
  $("speechStatus").textContent = "Session deleted.";
  location.hash = "calendar";
}

function openSessionById(sessionId) {
  const session = sessions.find((entry) => entry.id === sessionId);
  if (session) renderAnalysis(session);
}

function exportCurrentSession() {
  if (!currentAnalysis) return;
  const blob = new Blob([JSON.stringify(currentAnalysis, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${slug(currentAnalysis.sessionTitle)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  $("sessionDate").value = new Date().toISOString().slice(0, 10);
  $("recordButton").addEventListener("click", startSpeech);
  $("generateButton").addEventListener("click", () => {
    const transcript = $("transcriptInput").value.trim();
    if (!transcript) {
      $("speechStatus").textContent = "Add a spoken or typed recap first.";
      return;
    }
    renderAnalysis(analyzeTranscript(transcript, $("classType").value));
  });
  $("saveButton").addEventListener("click", saveCurrentSession);
  $("deleteButton").addEventListener("click", deleteCurrentSession);
  $("exportButton").addEventListener("click", exportCurrentSession);
  $("saveNodeNoteButton").addEventListener("click", saveNodeNote);
  $("clearNodeNoteButton").addEventListener("click", clearNodeNote);
  $("mindMap").addEventListener("click", (event) => {
    const node = event.target.closest("[data-node-id]");
    if (!node) return;
    selectMindMapNode(node.dataset.nodeId);
  });
  $("mindMap").addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const node = event.target.closest("[data-node-id]");
    if (!node) return;
    event.preventDefault();
    selectMindMapNode(node.dataset.nodeId);
  });
  $("seedButton").addEventListener("click", seedSample);
  $("searchInput").addEventListener("input", renderApp);
  $("positionFilter").addEventListener("change", (event) => {
    activePosition = event.target.value;
    renderApp();
  });
  $("prevMonthButton").addEventListener("click", () => {
    calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
    renderApp();
  });
  $("nextMonthButton").addEventListener("click", () => {
    calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
    renderApp();
  });
  $("calendarGrid").addEventListener("click", (event) => {
    const day = event.target.closest("[data-date]");
    if (!day) return;
    selectedCalendarDate = day.dataset.date;
    calendarCursor = new Date(`${selectedCalendarDate}T00:00:00`);
    renderApp();
  });
  $("categoryFilters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderApp();
  });
  $("historyList").addEventListener("click", (event) => {
    handleSessionListAction(event);
  });
  $("selectedDaySessions").addEventListener("click", handleSessionListAction);
}

bindEvents();
renderApp();

function handleSessionListAction(event) {
  const deleteButton = event.target.closest("[data-delete-session]");
  if (deleteButton) {
    deleteSessionById(deleteButton.dataset.deleteSession);
    return;
  }

  const editButton = event.target.closest("[data-edit-session]");
  if (editButton) {
    openSessionById(editButton.dataset.editSession);
    return;
  }

  const item = event.target.closest("[data-session]");
  if (item) openSessionById(item.dataset.session);
}
