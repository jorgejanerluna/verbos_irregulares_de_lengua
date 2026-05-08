const quizQuestions = [
  {
    title: "Identifica el tiempo verbal",
    question: "Que tiempo verbal aparece en: \"Yo cante en el festival\"?",
    options: [
      "preterito perfecto simple",
      "preterito imperfecto",
      "presente de indicativo"
    ],
    answer: "preterito perfecto simple",
    help: "\"Cante\" expresa una accion terminada en el pasado."
  },
  {
    title: "Identifica el tiempo verbal",
    question: "Que tiempo verbal aparece en: \"Ellos habrian comido antes\"?",
    options: [
      "condicional compuesto",
      "preterito perfecto compuesto",
      "futuro simple"
    ],
    answer: "condicional compuesto",
    help: "\"Habrian comido\" se forma con habria/habrias/habrian + participio."
  },
  {
    title: "Elige la forma correcta",
    question: "Nosotros, verbo vivir, preterito imperfecto.",
    options: [
      "viviamos",
      "vivimos",
      "viviremos"
    ],
    answer: "viviamos",
    help: "El preterito imperfecto de vivir en nosotros es \"viviamos\"."
  },
  {
    title: "Identifica el tiempo verbal",
    question: "Que tiempo verbal aparece en: \"Tu has estudiado mucho\"?",
    options: [
      "preterito perfecto compuesto",
      "preterito perfecto simple",
      "condicional simple"
    ],
    answer: "preterito perfecto compuesto",
    help: "\"Has estudiado\" se forma con haber en presente + participio."
  },
  {
    title: "Elige la forma correcta",
    question: "Ella, verbo cantar, condicional simple.",
    options: [
      "cantaria",
      "cantara",
      "habria cantado"
    ],
    answer: "cantaria",
    help: "El condicional simple expresa posibilidad: ella cantaria."
  },
  {
    title: "Identifica el tiempo verbal",
    question: "Que tiempo verbal aparece en: \"Vosotros comereis temprano\"?",
    options: [
      "futuro simple",
      "presente de indicativo",
      "preterito imperfecto"
    ],
    answer: "futuro simple",
    help: "\"Comereis\" indica una accion posterior."
  },
  {
    title: "Elige la forma correcta",
    question: "Yo, verbo comer, preterito perfecto simple.",
    options: [
      "comi",
      "comia",
      "he comido"
    ],
    answer: "comi",
    help: "\"Comi\" es una accion terminada en el pasado."
  },
  {
    title: "Elige la forma correcta",
    question: "Ellos, verbo cantar, condicional compuesto.",
    options: [
      "habrian cantado",
      "cantarian",
      "han cantado"
    ],
    answer: "habrian cantado",
    help: "El condicional compuesto usa habria/habrias/habrian + participio."
  }
];

const conjugations = {
  cantar: {
    presenteIndicativo: { yo: "canto", tu: "cantas", el: "canta", nosotros: "cantamos", ellos: "cantan" },
    preteritoPerfectoSimple: { yo: "cante", tu: "cantaste", el: "canto", nosotros: "cantamos", ellos: "cantaron" },
    preteritoImperfecto: { yo: "cantaba", tu: "cantabas", el: "cantaba", nosotros: "cantabamos", ellos: "cantaban" },
    futuroSimple: { yo: "cantare", tu: "cantaras", el: "cantara", nosotros: "cantaremos", ellos: "cantaran" },
    condicionalSimple: { yo: "cantaria", tu: "cantarias", el: "cantaria", nosotros: "cantariamos", ellos: "cantarian" },
    preteritoPerfectoCompuesto: { yo: "he cantado", tu: "has cantado", el: "ha cantado", nosotros: "hemos cantado", ellos: "han cantado" },
    condicionalCompuesto: { yo: "habria cantado", tu: "habrias cantado", el: "habria cantado", nosotros: "habriamos cantado", ellos: "habrian cantado" }
  },
  comer: {
    presenteIndicativo: { yo: "como", tu: "comes", el: "come", nosotros: "comemos", ellos: "comen" },
    preteritoPerfectoSimple: { yo: "comi", tu: "comiste", el: "comio", nosotros: "comimos", ellos: "comieron" },
    preteritoImperfecto: { yo: "comia", tu: "comias", el: "comia", nosotros: "comiamos", ellos: "comian" },
    futuroSimple: { yo: "comere", tu: "comeras", el: "comera", nosotros: "comeremos", ellos: "comeran" },
    condicionalSimple: { yo: "comeria", tu: "comerias", el: "comeria", nosotros: "comeriamos", ellos: "comerian" },
    preteritoPerfectoCompuesto: { yo: "he comido", tu: "has comido", el: "ha comido", nosotros: "hemos comido", ellos: "han comido" },
    condicionalCompuesto: { yo: "habria comido", tu: "habrias comido", el: "habria comido", nosotros: "habriamos comido", ellos: "habrian comido" }
  },
  vivir: {
    presenteIndicativo: { yo: "vivo", tu: "vives", el: "vive", nosotros: "vivimos", ellos: "viven" },
    preteritoPerfectoSimple: { yo: "vivi", tu: "viviste", el: "vivio", nosotros: "vivimos", ellos: "vivieron" },
    preteritoImperfecto: { yo: "vivia", tu: "vivias", el: "vivia", nosotros: "viviamos", ellos: "vivian" },
    futuroSimple: { yo: "vivire", tu: "viviras", el: "vivira", nosotros: "viviremos", ellos: "viviran" },
    condicionalSimple: { yo: "viviria", tu: "vivirias", el: "viviria", nosotros: "viviriamos", ellos: "vivirian" },
    preteritoPerfectoCompuesto: { yo: "he vivido", tu: "has vivido", el: "ha vivido", nosotros: "hemos vivido", ellos: "han vivido" },
    condicionalCompuesto: { yo: "habria vivido", tu: "habrias vivido", el: "habria vivido", nosotros: "habriamos vivido", ellos: "habrian vivido" }
  }
};

let questionIndex = 0;
let points = 0;
let answeredQuestions = new Array(quizQuestions.length).fill(false);
let quizAnswered = false;

const score = document.querySelector("#score");
const quizProgress = document.querySelector("#quiz-progress");
const quizTitle = document.querySelector("#quiz-title");
const quizQuestion = document.querySelector("#quiz-question");
const quizOptions = document.querySelector("#quiz-options");
const quizFeedback = document.querySelector("#quiz-feedback");
const nextQuestion = document.querySelector("#next-question");
const restartQuiz = document.querySelector("#restart-quiz");
const verbSelect = document.querySelector("#verb-select");
const personSelect = document.querySelector("#person-select");
const tenseSelect = document.querySelector("#tense-select");
const conjugationResult = document.querySelector("#conjugation-result");

function updateScore() {
  score.textContent = `${points} / ${quizQuestions.length}`;
}

function markFeedback(element, message, type) {
  element.textContent = message;
  element.classList.remove("success", "error");
  element.classList.add(type);
}

function renderQuizQuestion() {
  const question = quizQuestions[questionIndex];

  quizAnswered = answeredQuestions[questionIndex];
  quizProgress.textContent = `Pregunta ${questionIndex + 1} de ${quizQuestions.length}`;
  quizTitle.textContent = question.title;
  quizQuestion.textContent = question.question;
  quizFeedback.textContent = "";
  quizFeedback.classList.remove("success", "error");
  quizOptions.innerHTML = "";

  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.dataset.answer = option;
    button.addEventListener("click", () => checkQuizAnswer(button));
    quizOptions.append(button);
  });

  nextQuestion.disabled = questionIndex === quizQuestions.length - 1;
}

function checkQuizAnswer(button) {
  if (quizAnswered) return;

  const question = quizQuestions[questionIndex];
  const isCorrect = button.dataset.answer === question.answer;
  quizAnswered = true;
  answeredQuestions[questionIndex] = true;

  if (isCorrect) points += 1;

  quizOptions.querySelectorAll("button").forEach((option) => {
    option.disabled = true;
    if (option.dataset.answer === question.answer) {
      option.classList.add("correct");
    }
  });

  button.classList.add(isCorrect ? "correct" : "incorrect");
  markFeedback(
    quizFeedback,
    isCorrect ? `Correcto. ${question.help}` : `Casi. ${question.help}`,
    isCorrect ? "success" : "error"
  );
  updateScore();
}

nextQuestion.addEventListener("click", () => {
  if (questionIndex < quizQuestions.length - 1) {
    questionIndex += 1;
    renderQuizQuestion();
  }
});

restartQuiz.addEventListener("click", () => {
  questionIndex = 0;
  points = 0;
  answeredQuestions = new Array(quizQuestions.length).fill(false);
  updateScore();
  renderQuizQuestion();
});

function updateConjugation() {
  const verb = verbSelect.value;
  const person = personSelect.value;
  const tense = tenseSelect.value;
  conjugationResult.textContent = `${person} ${conjugations[verb][tense][person]}`;
}

[verbSelect, personSelect, tenseSelect].forEach((select) => {
  select.addEventListener("change", updateConjugation);
});

renderQuizQuestion();
updateScore();
updateConjugation();
