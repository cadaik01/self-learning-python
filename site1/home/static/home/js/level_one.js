const ANSWER_LEVEL_ONE = "20";

const hintMap = {
    "1": "Dãy số để làm gì",
    "2": "Mã đang yêu cầu mấy số",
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
        showResult("Bạn chưa nhập đáp án.", false);
        return;
    }

    if (userAnswer === ANSWER_LEVEL_ONE) {
        showResult("Chính xác. Cánh cửa đã mở.", true);
        nextLevelSection.hidden = false;
        return;
    }

    showResult("Chưa đúng. Thử lại hoặc mở gợi ý.", false);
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
