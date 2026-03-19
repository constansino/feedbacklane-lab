const form = document.getElementById("laneForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  lane: document.getElementById("lane"),
  defer: document.getElementById("defer"),
  riskNote: document.getElementById("riskNote"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Homepage conversion redesign",
  goal: "Reach approval without another full revision cycle",
  feedback: [
    "Tighten hero headline",
    "Swap first testimonial",
    "Reduce CTA button width",
    "Update footer legal line",
    "Polish internal notes",
  ].join("\n"),
  constraint: "Only one reviewer window remains today",
  risk: "Approval drifts and low-value edits consume the round",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildLane(values) {
  const items = toItems(values.feedback);
  const active = items.slice(0, 3);
  const deferred = items.slice(3);

  outputs.lane.textContent =
    active.length > 0
      ? active.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add feedback items to generate the active review lane.";

  outputs.defer.textContent =
    deferred.length > 0
      ? deferred.map((item) => `- ${item}`).join("\n")
      : "- No deferred feedback yet.";

  outputs.riskNote.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `Review goal: ${values.goal || "No review goal entered yet."}`,
    `Constraint: ${values.constraint || "No constraint entered yet."}`,
    `If the lane stays messy, ${values.risk || "review quality will drop"}.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, I am narrowing the current review round into one cleaner feedback lane.`,
    ``,
    `Active lane: ${active.join(", ") || "no active feedback yet"}.`,
    `Deferred for later: ${deferred.join(", ") || "nothing deferred yet"}.`,
    ``,
    `Given ${values.constraint || "current review limits"}, this is the cleanest path to protect ${values.goal || "the main review goal"} and avoid ${values.risk || "avoidable revision churn"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    feedback: String(data.get("feedback") || "").trim(),
    constraint: String(data.get("constraint") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildLane(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildLane(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildLane(sampleData);
