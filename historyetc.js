// ✅ JS connection test
console.log("✅ JavaScript file loaded successfully!");
alert("✅ JS connected!");

// -----------------------------
// Intro & Leaders Section
// -----------------------------
const movementName = "Voices of the Civil Rights Movement";
const startYear = 1954;
const leaderCount = 5;

// Leaders array
const leaders = ["Martin Luther King Jr.", "Rosa Parks", "Malcolm X", "Ella Baker", "Thurgood Marshall"];

// Timeline object
const timeline = {
  1954: "Brown v. Board of Education",
  1955: "Montgomery Bus Boycott",
  1963: "March on Washington",
  1964: "Civil Rights Act Passed",
  1965: "Voting Rights Act Passed"
};

// Intro
document.getElementById("btnIntro").addEventListener("click", function () {
  let introText = `The ${movementName} began in ${startYear}, fighting for equality and justice.`;
  document.getElementById("outIntro").textContent = introText;
});

// Leaders
document.getElementById("btnLeaders").addEventListener("click", function () {
  let list = "";
  for (let i = 0; i < leaders.length; i++) {
    list += `${i + 1}. ${leaders[i]}\n`;
  }
  document.getElementById("outLeaders").textContent = list;
});

// Random quote
function getRandomQuote() {
  const quotes = [
    "Injustice anywhere is a threat to justice everywhere. - Martin Luther King Jr.",
    "The only tired I am, is tired of giving in. - Rosa Parks",
    "Education is the passport to the future. - Malcolm X",
    "Strong people don't need strong leaders. - Ella Baker",
    "Justice delayed is justice denied. - Thurgood Marshall"
  ];
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

document.getElementById("btnQuotes").addEventListener("click", function () {
  document.getElementById("outQuotes").textContent = getRandomQuote();
});

// Timeline
document.getElementById("btnTimeline").addEventListener("click", function () {
  let events = "";
  for (let year in timeline) {
    events += `${year}: ${timeline[year]}\n`;
  }
  document.getElementById("outTimeline").textContent = events;
});

// Inspire message
document.getElementById("btnInspire").addEventListener("click", function () {
  const name = document.getElementById("userName").value.trim();
  const message = name
    ? `Keep pushing forward, ${name}! The spirit of the Civil Rights Movement lives on in you.`
    : "Please enter your name to receive an inspirational message.";
  document.getElementById("outInspire").textContent = message;
});

// -----------------------------
// Trivia Game Section
// -----------------------------
const PASS_PCT = 80;
let hasSubmitted = false;

const QUESTIONS = [
  { id: 1, text: "In what year did the U.S. Supreme Court decide Brown v. Board of Education?", choices: ["1954", "1963", "1965", "1968"], answer: 0 },
  { id: 2, text: "Who refused to give up her bus seat in Montgomery, Alabama?", choices: ["Rosa Parks", "Ella Baker", "Fannie Lou Hamer", "Harriet Tubman"], answer: 0 },
  { id: 3, text: "What landmark legislation was passed in 1964?", choices: ["Voting Rights Act", "Civil Rights Act", "Equal Pay Act", "Fair Housing Act"], answer: 1 },
  { id: 4, text: "Who delivered the 'I Have a Dream' speech?", choices: ["Malcolm X", "Martin Luther King Jr.", "John Lewis", "Thurgood Marshall"], answer: 1 },
  { id: 5, text: "Which leader was known for the phrase 'By any means necessary'?", choices: ["Martin Luther King Jr.", "Malcolm X", "James Farmer", "Bayard Rustin"], answer: 1 }
];

// Render quiz
function renderQuestions() {
  const container = document.getElementById("quizlist");
  container.innerHTML = "";
  for (const q of QUESTIONS) {
    const block = document.createElement("div");
    block.className = "q";
    block.innerHTML = `
      <h3>${q.id}. ${q.text}</h3>
      ${q.choices.map((c, i) => `
        <label>
          <input type="radio" name="q${q.id}" value="${i}"> ${c}
        </label>
      `).join("")}
    `;
    container.appendChild(block);
  }
}

// Collect answers
function collectAnswers() {
  return QUESTIONS.map(q => {
    const checked = document.querySelector(`input[name="q${q.id}"]:checked`);
    return checked ? Number(checked.value) : -1;
  });
}

// Grade quiz
function grade(answers) {
  let correct = 0;
  for (let i = 0; i < QUESTIONS.length; i++) {
    if (answers[i] === QUESTIONS[i].answer) correct++;
  }
  const percent = Math.round((correct / QUESTIONS.length) * 100);
  return { correctCount: correct, percent };
}

// Result message
function buildResultsMessage(percent) {
  let verdict;
  switch (true) {
    case percent >= PASS_PCT:
      verdict = "🎉 Congratulations! You passed the quiz.";
      break;
    case percent >= 60:
      verdict = "🙂 Not bad, but you can do better. Keep studying!";
      break;
    default:
      verdict = `❌ You scored ${percent}%. Keep learning and try again!`;
  }
  return verdict;
}

// Save & Load
function saveScore(percent) {
  const payload = { percent, when: new Date().toISOString() };
  localStorage.setItem("civilRightsQuizScore", JSON.stringify(payload));
  updateSavedBadge();
}

function updateSavedBadge() {
  const badge = document.getElementById("savedBadge");
  const saved = localStorage.getItem("civilRightsQuizScore");
  if (saved) {
    const parsed = JSON.parse(saved);
    badge.textContent = `Saved Score: ${parsed.percent}% on ${new Date(parsed.when).toLocaleString()}`;
  } else {
    badge.textContent = "No saved score yet.";
  }
}

// Buttons
document.getElementById("btnSubmit").addEventListener("click", () => {
  if (hasSubmitted) return;
  const answers = collectAnswers();
  const { correctCount, percent } = grade(answers);
  const msg = buildResultsMessage(percent);
  const result = document.getElementById("result");
  result.textContent = `${msg} (${correctCount}/${QUESTIONS.length} correct)`;
  result.classList.remove("hidden");
  const outcome = percent >= PASS_PCT ? "WIN" : "LOSS";
  console.log(`[GAME RESULT]: ${outcome} — ${percent}%`);
  hasSubmitted = true;
});

document.getElementById("btnSave").addEventListener("click", () => {
  const text = document.getElementById("result").textContent;
  const match = text.match(/(\\d+)%/);
  const percent = match ? Number(match[1]) : 0;
  saveScore(percent);
});

// Initialize
function init() {
  renderQuestions();
  updateSavedBadge();
  console.log("✅ Game ready. Answer questions and submit!");
}

// Run setup
document.addEventListener("DOMContentLoaded", init);
