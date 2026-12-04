// JavaScript Quiz Game Project

// Array of questions and answers
let quiz = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "Which company developed JavaScript?",
        answer: "netscape"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        answer: "//"
    }
];

// Initialize score
let score = 0;

// Function to normalize user input
function normalizeAnswer(input) {
    return input.trim().toLowerCase();
}

// Display quiz welcome message
alert("Welcome to the JavaScript Quiz Game!");

// Loop through all questions
for (let i = 0; i < quiz.length; i++) {

    // Ask question using prompt()
    let userAnswer = prompt(
        "Question " + (i + 1) + ":\n" + quiz[i].question
    );

    // Check if user cancels the quiz
    if (userAnswer === null) {
        alert("Quiz cancelled!");
        break;
    }

    // Process user input
    userAnswer = normalizeAnswer(userAnswer);

    // Check answer using if-else
    if (userAnswer === quiz[i].answer) {

        alert("Correct Answer! Well done.");
        score++;

    } else {

        alert(
            "Wrong Answer!\nCorrect answer is: " +
            quiz[i].answer
        );
    }
}

// Display final score
alert(
    "Quiz Completed!\nYour Final Score is: " +
    score + " out of " + quiz.length
);

// Display result in browser console
console.log("Quiz Completed!");
console.log("Your Final Score: " + score + "/" + quiz.length);