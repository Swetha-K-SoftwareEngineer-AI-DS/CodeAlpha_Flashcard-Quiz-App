let flashcards = [
{
    question: "What is HTML?",
    answer: "HyperText Markup Language"
},
{
    question: "What is CSS?",
    answer: "Cascading Style Sheets"
},
{
    question: "What is JavaScript?",
    answer: "Programming language for web pages"
}
];

let currentIndex = 0;

function displayCard() {
    document.getElementById("question").innerText =
        flashcards[currentIndex].question;

    document.getElementById("answer").innerText =
        flashcards[currentIndex].answer;

    document.getElementById("answer").style.display = "none";
}

function showAnswer() {
    document.getElementById("answer").style.display = "block";
}

function nextCard() {
    currentIndex++;

    if (currentIndex >= flashcards.length) {
        currentIndex = 0;
    }

    displayCard();
}

function previousCard() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = flashcards.length - 1;
    }

    displayCard();
}

function addCard() {

    let question = document.getElementById("newQuestion").value;
    let answer = document.getElementById("newAnswer").value;

    if (question !== "" && answer !== "") {

        flashcards.push({
            question: question,
            answer: answer
        });

        document.getElementById("newQuestion").value = "";
        document.getElementById("newAnswer").value = "";

        alert("Flashcard Added!");
    }
}

function editCard() {

    let question = prompt("Enter new question:");
    let answer = prompt("Enter new answer:");

    if (question && answer) {
        flashcards[currentIndex].question = question;
        flashcards[currentIndex].answer = answer;
        displayCard();
    }
}

function deleteCard() {

    if (flashcards.length > 1) {

        flashcards.splice(currentIndex, 1);

        currentIndex = 0;

        displayCard();
    }
    else {
        alert("At least one card must remain.");
    }
}

displayCard();