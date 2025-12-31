function openTab(tabId, btn) {
  const sections = document.querySelectorAll(".tab-section");
  const buttons = document.querySelectorAll(".tab-btn");

  sections.forEach(section => section.classList.remove("active"));
  buttons.forEach(button => button.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  btn.classList.add("active");
}
// ==================== TAB FUNCTIONALITY ====================
function openTab(tabId, btn) {
  const sections = document.querySelectorAll(".tab-section");
  const buttons = document.querySelectorAll(".tab-btn");

  sections.forEach(s => s.classList.remove("active"));
  buttons.forEach(b => b.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  btn.classList.add("active");
}

// ==================== PRE-TEST SCORING ====================
const preAnswers = {
  pre1: "A", pre2: "C", pre3: "B", pre4: "C", pre5: "B",
  pre6: "C", pre7: "B", pre8: "B", pre9: "C", pre10: "B"
};

function calculatePreScore() {
  let score = 0;
  let correctText = "<h3>Correct Answers:</h3><ul>";

  for (let i = 1; i <= 10; i++) {
    const selected = document.querySelector(`input[name=pre${i}]:checked`);
    if (selected && selected.value === preAnswers[`pre${i}`]) {
      score++;
    }
    correctText += `<li>Q${i}: ${preAnswers[`pre${i}`]}</li>`;
  }

  correctText += "</ul>";
  //document.getElementById("preScore").innerText = `Your Pre-Test Score: ${score} / 10`;
  document.getElementById("preCorrectAnswers").innerHTML = correctText;
}

// ==================== POST-TEST SCORING ====================
const postAnswers = {
  post1: "A", post2: "B", post3: "A", post4: "A", post5: "B",
  post6: "A", post7: "B", post8: "C", post9: "C", post10: "B"
};

function calculatePostScore() {
  let score = 0;
  let correctText = "<h3>Correct Answers:</h3><ul>";

  for (let i = 1; i <= 10; i++) {
    const selected = document.querySelector(`input[name=post${i}]:checked`);
    if (selected && selected.value === postAnswers[`post${i}`]) {
      score++;
    }
    correctText += `<li>Q${i}: ${postAnswers[`post${i}`]}</li>`;
  }

  correctText += "</ul>";
  //document.getElementById("postScore").innerText = `Your Post-Test Score: ${score} / 10`;
  document.getElementById("postCorrectAnswers").innerHTML = correctText;
}
