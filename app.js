"use strict";

/*
 * The Phoenix Archive
 * A small, dependency-free interactive literary experience.
 *
 * The evidence descriptions below are paraphrased study cues, not quotations.
 * Add verified short quotations and page numbers from your own edition before
 * using the project as a finished literary submission.
 */

const archiveScreens = [
  {
    id: "SYS-00",
    kicker: "SYSTEM RECOVERY",
    title: "SYSTEM BOOT // TERMINAL 07",
    subtitle: "Restoring a damaged Fireman terminal outside the city perimeter.",
    approvedSummary:
      "Welcome, citizen. Your local information center is operational. All available records have been reviewed to provide a safe, orderly, and comfortable experience.",
    originalRecord:
      "Terminal 07 recovered beyond the city perimeter. Power restored by an unidentified survivor. Several archive directories are damaged, but the main system remains operational. Censorship protocols are still active despite the city's destruction.",
    themeConnection:
      "The terminal's continued censorship shows how systems built to control information can outlast the society that created them.",
    evidence: null,
    finalQuestion: null
  },
  {
    id: "CIV-01",
    kicker: "HISTORICAL RECORD",
    title: "FILE 01 // CIVIC ARCHIVE",
    subtitle: "A record of how reading and public conversation changed over time.",
    approvedSummary:
      "Citizens moved toward faster, more convenient entertainment. Shorter information meant fewer disagreements, simpler choices, and a more comfortable society.",
    originalRecord:
      "The disappearance of books was not caused by one sudden decision. Over time, many people preferred shorter information, faster entertainment, and ideas that required less effort to consider. Complex literature became less popular, while disagreement was increasingly treated as an inconvenience. The Firemen's work eventually became an accepted part of everyday life.",
    themeConnection:
      "Bradbury warns that censorship can grow alongside convenience, conformity, and a willingness to avoid difficult ideas.",
    evidence: {
      focus: "Find Beatty's explanation of how books were shortened, condensed, and shaped to suit a public that wanted information quickly.",
      reference: "Fahrenheit 451 · Part One: The Hearth and the Salamander"
    },
    finalQuestion: null
  },
  {
    id: "PER-02",
    kicker: "PERSONNEL RECORD",
    title: "FILE 02 // CAPTAIN BEATTY",
    subtitle: "A reconstructed personnel note on the captain's conflicting beliefs.",
    approvedSummary:
      "Captain Beatty was an experienced Fireman who protected social order. His knowledge and leadership helped citizens avoid confusing and divisive material.",
    originalRecord:
      "Beatty knew the literature he helped destroy. His knowledge suggests that he understood the ideas and contradictions contained in books. Yet he defended a system that prevented ordinary people from encountering those ideas for themselves. The record leaves a difficult contradiction: a man familiar with literature became one of its strongest opponents.",
    themeConnection:
      "Beatty illustrates how knowledge can be used to defend conformity instead of encouraging independent thought.",
    evidence: {
      focus: "Find a passage from Beatty's conversation with Montag that shows his knowledge of literature and his arguments for the Firemen's work.",
      reference: "Fahrenheit 451 · Part One: The Hearth and the Salamander"
    },
    finalQuestion: null
  },
  {
    id: "SUR-03",
    kicker: "SURVEILLANCE RECORD",
    title: "FILE 03 // CLARISSE MCCLELLAN",
    subtitle: "A reconstructed watchlist entry concerning an unusually curious citizen.",
    approvedSummary:
      "Clarisse McClellan displayed unusual social habits and an excessive interest in unnecessary conversations. Her behavior differed from established standards of citizen conduct.",
    originalRecord:
      "Clarisse noticed details that other people passed without attention. She enjoyed conversation, observed the natural world, and asked questions about ordinary routines. She showed little interest in the distractions that occupied many people around her. Her curiosity made her difficult to classify within a society that valued predictable behavior.",
    themeConnection:
      "Clarisse represents curiosity, individuality, and human connection in contrast with a distracted and conformist society.",
    evidence: {
      focus: "Find a passage from Clarisse's early conversations with Montag that demonstrates her curiosity, observations of nature, or interest in meaningful conversation.",
      reference: "Fahrenheit 451 · Part One: The Hearth and the Salamander"
    },
    finalQuestion: null
  },
  {
    id: "PHX-04",
    kicker: "FINAL ARCHIVE RECORD",
    title: "FILE 04 // THE PHOENIX DIRECTIVE",
    subtitle: "A message preserved by survivors rebuilding beyond the remains of the city.",
    approvedSummary:
      "The previous civilization has been replaced. Old records are no longer needed. Citizens can now focus on a new beginning without revisiting the problems of the past.",
    originalRecord:
      "Survivors have begun rebuilding beyond the remains of the city. They are gathering what knowledge they can recover and trying to preserve lessons that were once ignored. The old civilization had powerful technology and endless entertainment, but it failed to protect its ability to think critically. Rebuilding will require more than new structures. It will require remembering what went wrong.",
    themeConnection:
      "The Phoenix represents the possibility of learning from destruction and rebuilding with a stronger respect for knowledge and independent thought.",
    evidence: {
      focus: "Find Granger's explanation of the phoenix and its connection to humanity's ability to repeat mistakes and begin again.",
      reference: "Fahrenheit 451 · Part Three: Burning Bright"
    },
    finalQuestion:
      "Today, information is always within reach. AI tools can summarize complex ideas, and algorithms can choose what appears in our feeds. When information becomes effortless to consume, how willing are we to slow down, question it, and think for ourselves?"
  }
];

const elements = {
  recordPosition: document.getElementById("record-position"),
  screenKicker: document.getElementById("screen-kicker"),
  screenTitle: document.getElementById("screen-title"),
  screenSubtitle: document.getElementById("screen-subtitle"),
  protocolBadge: document.getElementById("protocol-badge"),
  protocolLabel: document.getElementById("protocol-label"),
  decryptCounter: document.getElementById("decrypt-counter"),
  approvedPanel: document.getElementById("approved-panel"),
  approvedSummary: document.getElementById("approved-summary"),
  originalPanel: document.getElementById("original-panel"),
  originalRecord: document.getElementById("original-record"),
  evidencePanel: document.getElementById("evidence-panel"),
  evidenceFocus: document.getElementById("evidence-focus"),
  evidenceReference: document.getElementById("evidence-reference"),
  themeConnection: document.getElementById("theme-connection"),
  finalQuestionPanel: document.getElementById("final-question-panel"),
  finalQuestion: document.getElementById("final-question"),
  viewState: document.getElementById("view-state"),
  prevButton: document.getElementById("prev-button"),
  decryptButton: document.getElementById("decrypt-button"),
  decryptButtonLabel: document.getElementById("decrypt-button-label"),
  nextButton: document.getElementById("next-button"),
  footerHint: document.getElementById("footer-hint"),
  announcer: document.getElementById("announcer")
};

const DECRYPTABLE_RECORDS = archiveScreens.length - 1;
let currentScreenIndex = 0;
let isDecrypted = false;
const decryptedRecords = new Set();

function updateCounter() {
  elements.decryptCounter.textContent =
    `RECORDS DECRYPTED: ${decryptedRecords.size}/${DECRYPTABLE_RECORDS}`;
}

function updateProtocolState() {
  elements.protocolBadge.classList.toggle("is-overridden", isDecrypted);
  elements.protocolBadge.classList.toggle("is-active", !isDecrypted);
  elements.protocolLabel.textContent = isDecrypted
    ? "FILTER OVERRIDDEN"
    : "FILTER ACTIVE [WARNING]";

  elements.decryptButton.classList.toggle("is-revealed", isDecrypted);
  elements.decryptButton.setAttribute("aria-pressed", String(isDecrypted));
  elements.decryptButtonLabel.textContent = isDecrypted
    ? "RESTORE APPROVED VIEW"
    : "DECRYPT ORIGINAL RECORD";

  elements.viewState.textContent = isDecrypted
    ? "ORIGINAL RECORD DISPLAYED"
    : "AWAITING DECRYPTION";
}

function renderEvidence(screen) {
  if (!screen.evidence) {
    elements.evidencePanel.hidden = true;
    elements.evidenceFocus.textContent = "";
    elements.evidenceReference.textContent = "";
    return;
  }

  elements.evidencePanel.hidden = false;
  elements.evidenceFocus.textContent = screen.evidence.focus;
  elements.evidenceReference.textContent = `SOURCE LOCATION: ${screen.evidence.reference}`;
}

function renderScreen() {
  const screen = archiveScreens[currentScreenIndex];
  const screenNumber = String(currentScreenIndex + 1).padStart(2, "0");

  elements.recordPosition.textContent = `${screen.id} / ${screenNumber} OF 05`;
  elements.screenKicker.textContent = screen.kicker;
  elements.screenTitle.textContent = screen.title;
  elements.screenSubtitle.textContent = screen.subtitle;
  elements.approvedSummary.textContent = screen.approvedSummary;
  elements.originalRecord.textContent = screen.originalRecord;
  elements.themeConnection.textContent = screen.themeConnection;

  elements.approvedPanel.hidden = isDecrypted;
  elements.originalPanel.hidden = !isDecrypted;

  renderEvidence(screen);

  const hasFinalQuestion = Boolean(screen.finalQuestion);
  elements.finalQuestionPanel.hidden = !isDecrypted || !hasFinalQuestion;
  elements.finalQuestion.textContent = screen.finalQuestion || "";

  elements.prevButton.disabled = currentScreenIndex === 0;
  elements.nextButton.disabled = currentScreenIndex === archiveScreens.length - 1;

  elements.footerHint.textContent = currentScreenIndex === 0
    ? "Use NEXT to browse recovered files."
    : currentScreenIndex === archiveScreens.length - 1
      ? "Final record reached. Review the recovered message."
      : "Decrypt this record to reveal its original context.";

  updateProtocolState();
  updateCounter();
}

function decryptCurrentRecord() {
  if (isDecrypted) {
    isDecrypted = false;
    elements.announcer.textContent = "Fireman-approved summary restored.";
  } else {
    isDecrypted = true;

    // The boot screen establishes the setting; the four numbered files count
    // toward the records-decrypted total.
    if (currentScreenIndex > 0) {
      decryptedRecords.add(currentScreenIndex);
    }

    elements.announcer.textContent = `Original record ${currentScreenIndex + 1} decrypted.`;
  }

  renderScreen();
}

function navigateToScreen(direction) {
  const nextIndex = currentScreenIndex + direction;
  if (nextIndex < 0 || nextIndex >= archiveScreens.length) return;

  currentScreenIndex = nextIndex;
  // Each newly opened file starts in its filtered state. Previously decrypted
  // records remain counted, so the counter tracks discovery rather than view.
  isDecrypted = false;
  renderScreen();

  const screen = archiveScreens[currentScreenIndex];
  elements.announcer.textContent = `${screen.title} loaded. Filter active.`;
}

elements.prevButton.addEventListener("click", () => navigateToScreen(-1));
elements.nextButton.addEventListener("click", () => navigateToScreen(1));
elements.decryptButton.addEventListener("click", decryptCurrentRecord);

// Keyboard navigation: left/right browse records; D toggles decryption.
document.addEventListener("keydown", (event) => {
  const target = event.target;
  const isTypingTarget = target instanceof HTMLElement && (
    target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );

  if (isTypingTarget || event.altKey || event.ctrlKey || event.metaKey) return;

  if (event.key === "ArrowLeft" && !elements.prevButton.disabled) {
    event.preventDefault();
    navigateToScreen(-1);
  } else if (event.key === "ArrowRight" && !elements.nextButton.disabled) {
    event.preventDefault();
    navigateToScreen(1);
  } else if (event.key.toLowerCase() === "d") {
    decryptCurrentRecord();
  }
});

renderScreen();
