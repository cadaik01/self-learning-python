const ANSWER_LEVEL_ONE = "20";

const hintMap = {
    "1": "What should we do to have a number",
    "2": "How to make 4 numbers become 1 number",
    "3": "2 + 4 + 6 + 8 = ?"
};

const answerInput = document.getElementById("answer");
const checkButton = document.getElementById("check-button");
const resultBox = document.getElementById("result");
const hintContent = document.getElementById("hint-content");
const hintButtons = document.querySelectorAll(".hint-button");
const nextLevelSection = document.getElementById("next-level");

function normalizeAnswer(rawValue) {
    return rawValue.trim().toLowerCase();
}

function showResult(message, isSuccess) {
    resultBox.textContent = message;
    resultBox.classList.remove("success", "error");
    resultBox.classList.add(isSuccess ? "success" : "error");
}

function validateAnswer() {
    const userAnswer = normalizeAnswer(answerInput.value);

    if (!userAnswer) {
        showResult("You haven't entered an answer.", false);
        return;
    }

    if (userAnswer === ANSWER_LEVEL_ONE) {
        showResult("Correct. The door has opened.", true);
        nextLevelSection.hidden = false;
        return;
    }

    showResult("Incorrect. Try again or view a hint.", false);
}

checkButton.addEventListener("click", validateAnswer);

answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        validateAnswer();
    }
});

hintButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const hintLevel = button.dataset.hint;
        hintContent.textContent = hintMap[hintLevel];
    });
});
