import { readFile } from "node:fs/promises";
import vm from "node:vm";

const ids = [
  "sessionDate",
  "summary",
  "titleInput",
  "summaryInput",
  "tagList",
  "techniqueList",
  "reviewList",
  "rawTranscript",
  "positionList",
  "mistakeList",
  "deleteButton",
  "mindMap",
  "nodeNotePanel",
  "selectedNodeLabel",
  "nodeNoteInput",
  "saveNodeNoteButton",
  "clearNodeNoteButton",
  "searchInput",
  "positionFilter",
  "sessionCount",
  "techniqueCount",
  "reviewCount",
  "categoryFilters",
  "calendarMonthLabel",
  "calendarGrid",
  "selectedDayTitle",
  "selectedDaySessions",
  "prevMonthButton",
  "nextMonthButton",
  "historyList",
  "libraryList",
  "insights",
  "recordButton",
  "generateButton",
  "saveButton",
  "exportButton",
  "seedButton",
  "classType",
  "transcriptInput",
  "speechStatus"
];

const elements = new Map(ids.map((id) => [id, fakeElement(id)]));
elements.get("sessionDate").value = "2026-06-05";
elements.get("classType").value = "No-gi";
elements.get("searchInput").value = "";
elements.get("summary").hidden = true;

const context = vm.createContext({
  Blob,
  URL: { createObjectURL: () => "blob:test", revokeObjectURL: () => {} },
  crypto: { randomUUID: () => "test-session-id" },
  location: { hash: "" },
  localStorage: {
    getItem: () => "[]",
    setItem: () => {}
  },
  document: {
    createElement: () => ({ click: () => {}, href: "", download: "" }),
    getElementById: (id) => {
      if (!elements.has(id)) elements.set(id, fakeElement(id));
      return elements.get(id);
    }
  },
  window: {}
});

const source = await readFile("app.js", "utf8");
vm.runInContext(source, context);

const transcript = "We started with arm drag to back take, then rear naked choke. After that we did knee shield passing into side control and arm triangle. I struggled to keep shoulder pressure.";
const analysis = context.analyzeTranscript(transcript, "No-gi");

assertIncludes(analysis.categories, "Back Control");
assertIncludes(analysis.categories, "Guard Passing");
assertIncludes(analysis.categories, "Submissions");
assertIncludes(analysis.tags, "back attacks");
assertIncludes(analysis.positions, "Back control");
assertIncludes(analysis.sequence, "Arm drag");
assertIncludes(analysis.sequence, "Arm triangle");
assert(analysis.mindMap.nodes.length >= 6, "expected a populated mind map");
assert(analysis.mistakes.length === 1, "expected struggle note to be captured");

context.renderAnalysis(analysis);
assert(elements.get("summary").hidden === false, "summary panel should be visible after render");
assert(elements.get("mindMap").innerHTML.includes("<svg"), "mind map should render SVG");

context.saveCurrentSession();
assert(elements.get("calendarGrid").innerHTML.includes("calendar-day"), "calendar should render days");
assert(elements.get("positionFilter").innerHTML.includes("Back control"), "position filter should include detected positions");
assert(elements.get("selectedDaySessions").innerHTML.includes("Arm drag"), "selected day should show matching sessions");

const firstNode = analysis.mindMap.nodes[0];
context.selectMindMapNode(firstNode.id);
elements.get("nodeNoteInput").value = "Keep head position heavy before advancing.";
context.saveNodeNote();
assert(elements.get("mindMap").innerHTML.includes("technique note") || elements.get("mindMap").innerHTML.includes("position note"), "mind map should mark nodes with saved notes");

function fakeElement(id) {
  return {
    id,
    value: "",
    hidden: false,
    innerHTML: "",
    textContent: "",
    classList: { add: () => {}, remove: () => {} },
    dataset: {},
    lastChild: { textContent: "" },
    addEventListener: () => {},
    closest: () => null
  };
}

function assertIncludes(list, value) {
  assert(list.includes(value), `expected ${JSON.stringify(list)} to include ${value}`);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
