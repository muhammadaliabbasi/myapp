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

let current = 0;
let score = 0;

function showQuestion() {
    const questionText = document.getElementById("questionText");
    const optionsList = document.getElementById("optionsList");
    const result = document.getElementById("result");

    if (current === quizQuestions.length) {
        questionText.innerText = "";
        optionsList.innerHTML = "";
        result.innerText = `Your score: ${score}/${quizQuestions.length}`;
        return;
    }

    const q = quizQuestions[current];
    questionText.innerText = q.question;
    optionsList.innerHTML = "";

    q.options.forEach(option => {
        const li = document.createElement("li");
        li.className = "list-group-item p-0 mb-2 border-0";

        const btn = document.createElement("button");
        btn.className = "btn btn-outline-primary w-100 text-start";
        btn.innerText = option;

        btn.onclick = () => {
            if (option === q.answer) score++;
            current++;
            showQuestion();
        };

        li.appendChild(btn);
        optionsList.appendChild(li);
    });
}

showQuestion();

const modeBtn = document.getElementById("modeBtn");

modeBtn.onclick = function () {
    document.body.classList.toggle("dark-mode");

    modeBtn.innerText = document.body.classList.contains("dark-mode")
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
};
