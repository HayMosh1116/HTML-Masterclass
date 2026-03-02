let time = 120;
const timerDisplay = document.getElementById("timer");

const countdown = setInterval(() => {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  timerDisplay.textContent = `0${minutes}:${seconds}`;
  time--;

  if (time < 0) {
    clearInterval(countdown);
    alert("Time is up!");
    disableAll();
  }
}, 1000);

function runCode() {
  const code = document.getElementById("codeArea").value;
  document.getElementById("output").srcdoc = code;
}

const answers = { q1: "A", q2: "B", q3: "B" };
let answered = {};
let score = 0;

["q1","q2","q3"].forEach(q => {
  const options = document.getElementsByName(q);

  options.forEach(option => {
    option.addEventListener("change", function() {
      if (!answered[q]) {
        answered[q] = this.value;
        options.forEach(opt => opt.disabled = true);

        const result = document.getElementById("result" + q[1]);

        if (this.value === answers[q]) {
          result.textContent = "Correct ✅";
          result.className = "correct";
          score++;
        } else {
          result.textContent = "Wrong ❌";
          result.className = "wrong";
        }

        checkFinished();
      }
    });
  });
});

function checkFinished() {
  if (Object.keys(answered).length === 3) {
    document.getElementById("finalScore").innerHTML =
      `<strong>Your Score: ${score}/3</strong>`;
    document.getElementById("submitBtn").style.display = "inline-block";
  }
}

function disableAll() {
  document.querySelectorAll("input[type=radio]").forEach(r => r.disabled = true);
}

function sendToWhatsApp() {
  const name = document.getElementById("studentName").value;

  if (!name) {
    alert("Please enter your name.");
    return;
  }

  const phoneNumber = "2349122761580"; 

  const message = `Hello DEV-HAYWHY,
I am submitting my HTML Quiz Assignment.

Name: ${name}
Score: ${score}/3

Answers:
Q1: ${answered.q1}
Q2: ${answered.q2}
Q3: ${answered.q3}

Thank you.`;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
