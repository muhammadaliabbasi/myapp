const quizQuestions = [
    {
        question: "What is the capital of Pakistan?",
        options: ["Faisalabad", "Islamabad", "Karachi", "Lahore"],
        answer: "Islamabad"
    },
    {
        question: "2 + '2' equals?",
        options: ["44", "4", "22", "2"],
        answer: "22"
    },
    {
        question: "Which language is used for web pages?",
        options: ["Python", "HTML", "C++", "Java"],
        answer: "HTML"
    },
    {
        question: "Which tag is used for JavaScript?",
        options: ["<js>", "<script>", "<javascript>", "<code>"],
        answer: "<script>"
    },
    {
        question: "CSS stands for?",
        options: [
            "Cascading Style Sheets",
            "Color Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    }
];

let currentIndex = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const result = document.getElementById("result");

function loadQuestion() {
    if (currentIndex === quizQuestions.length) {
        questionText.innerText = "";
        optionsList.innerHTML = "";
        result.innerText = `Your score: ${score}/${quizQuestions.length}`;
        return;
    }

    const currentQuestion = quizQuestions[currentIndex];
    questionText.innerText = currentQuestion.question;
    optionsList.innerHTML = "";

    currentQuestion.options.forEach(option => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.innerText = option;

        btn.onclick = () => {
            if (option === currentQuestion.answer) {
                score++;
            }
            currentIndex++;
            loadQuestion();
        };

        li.appendChild(btn);
        optionsList.appendChild(li);
    });
}

loadQuestion();

const modeBtn = document.getElementById("modeBtn");
modeBtn.onclick = () => {
    document.body.classList.toggle("dark-mode");

    modeBtn.innerText = document.body.classList.contains("dark-mode")
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
};
