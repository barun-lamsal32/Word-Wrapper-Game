const rows = [
    document.querySelectorAll(".box4"),
    document.querySelectorAll(".box5"),
    document.querySelectorAll(".box6"),
    document.querySelectorAll(".box7"),
    document.querySelectorAll(".box8")
];

const submits = document.querySelectorAll(".btn");
const container = document.querySelector(".container1");

let randword1 = [
  "ABOUT","ABOVE","ABUSE","BARUN","ACTOR","ACUTE","ADMIT","ADOPT","ADULT","AFTER","AGAIN",
  "BAKER","BASES","BASIC","BEACH","BARUN","BEGAN","BEGIN","BEING","BELOW","BENCH","BIRTH",
  "CABLE","CARRY","CATCH","CAUSE","CHAIN","CHAIR","CHART","CHASE","CHEAP","CHECK",
  "DAILY","DANCE","DATED","DEALT","DEATH","DELAY","BARUN","DEPTH","DEVIL","DIARY","DIRTY",
  "EAGER","EARLY","EARTH","EIGHT","ELITE","EMPTY","ENEMY","ENJOY","ENTER","EQUAL",
  "FAITH","FALSE","FAULT","FAVOR","FENCE","FIELD","FIFTH","FIGHT","FINAL","FIRST",
  "GIANT","GIVEN","GLASS","GLOBE","GLORY","GRACE","GRADE","GRAIN","GRAND","GRANT",
  "HABIT","HAPPY","HEART","HEAVY","HENCE","HONEY","HORSE","HOTEL","HOUSE","HUMAN",
  "IDEAL","IMAGE","IMPLY","INDEX","INNER","INPUT","ISSUE","IVORY","IRONY","INBOX",
  "JELLY","JOINT","JUDGE","JUICE","JOKER","JOLLY","JEANS","JEWEL","JAZZY","JUMPS","BARUN"
];

let randomWord = "";
let gameOver = false;
let currentRow = 0;

function genrandword() {
    return randword1[Math.floor(Math.random() * randword1.length)];
}

function clearBoard() {
    rows.forEach(row => {
        row.forEach(box => {
            box.value = "";
            box.classList.remove("box1", "box2", "box3");
        });
    });

    currentRow = 0;
    gameOver = false;

    container.innerHTML = "";
    randomWord = genrandword();
}

function showWin() {
    gameOver = true;

    container.innerHTML = "";

    const msg = document.createElement("div");
    msg.classList.add("heading");
    msg.innerText = ` You Guessed It! The word is ${randomWord}.`;

    const btn = document.createElement("button");
    btn.classList.add("btn4");
    btn.innerText = "Play Again";

    btn.addEventListener("click", clearBoard);

    container.append(msg);
    container.append(btn);
}

function showLose() {
    gameOver = true;

    container.innerHTML = "";

    const msg = document.createElement("div");
    msg.classList.add("heading");
    msg.innerText = `Game Over! The word was ${randomWord}.`;

    const btn = document.createElement("button");
    btn.classList.add("btn4");
    btn.innerText = "Play Again";

    btn.addEventListener("click", clearBoard);

    container.append(msg);
    container.append(btn);
}

function checkGuess(rowBoxes) {

    const word = [...rowBoxes]
        .map(box => box.value.toUpperCase())
        .join("");

    

    for (let i = 0; i < 5; i++) {

        rowBoxes[i].classList.remove("box1", "box2", "box3");

        if (word[i] === randomWord[i]) {
            rowBoxes[i].classList.add("box1");
        }
        else if (randomWord.includes(word[i])) {
            rowBoxes[i].classList.add("box2");
        }
        else {
            rowBoxes[i].classList.add("box3");
        }
    }

    if (word === randomWord) {
        showWin();
        return true;
    }

    return false;
}

// Submit button events

submits[0].addEventListener("click", () => {
    if (gameOver || currentRow !== 0) return;

    if (checkGuess(rows[0])) return;

    currentRow++;
});

submits[1].addEventListener("click", () => {
    if (gameOver || currentRow !== 1) return;

    if (checkGuess(rows[1])) return;

    currentRow++;
});

submits[2].addEventListener("click", () => {
    if (gameOver || currentRow !== 2) return;

    if (checkGuess(rows[2])) return;

    currentRow++;
});

submits[3].addEventListener("click", () => {
    if (gameOver || currentRow !== 3) return;

    if (checkGuess(rows[3])) return;

    currentRow++;
});

submits[4].addEventListener("click", () => {
    if (gameOver || currentRow !== 4) return;

    if (checkGuess(rows[4])) return;

    showLose();
});

// Start a new game
clearBoard();
