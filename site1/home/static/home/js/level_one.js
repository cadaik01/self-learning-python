const ANSWER_LEVEL_ONE = "20";

const hintMap = {
    "1": "Day so gom cac so chan lien tiep.",
    "2": "Hay tinh tong tat ca so trong day.",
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
        showResult("Ban chua nhap dap an.", false);
        return;
    }

    if (userAnswer === ANSWER_LEVEL_ONE) {
        showResult("Chinh xac. Canh cua da mo.", true);
        nextLevelSection.hidden = false;
        return;
    }

    showResult("Chua dung. Thu lai hoac mo goi y.", false);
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
