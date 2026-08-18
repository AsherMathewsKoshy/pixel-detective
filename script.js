const cases = [
    {
        title: "The Missing Prototype",

        description:
            "A prototype disappeared from the laboratory at 9:30 PM. " +
            "Three employees were still inside the building.",

        difficulty: "EASY",

        suspects: [
            {
                name: "Maya Chen",
                role: "ENGINEER",
                avatar: "MC",
                description:
                    "Worked on the prototype and left the lab at 8:45 PM."
            },

            {
                name: "Ethan Cole",
                role: "SECURITY",
                avatar: "EC",
                description:
                    "Was monitoring the building cameras during the incident."
            },

            {
                name: "Lena Brooks",
                role: "RESEARCHER",
                avatar: "LB",
                description:
                    "Had access to the prototype storage room."
            }
        ],

        clues: [
            {
                title: "Security Log",
                preview: "A door was opened at 9:17 PM.",
                text:
                    "The storage room door was opened using an employee " +
                    "access card at exactly 9:17 PM. The card belonged to Lena Brooks."
            },

            {
                title: "Camera Report",
                preview: "One camera stopped recording.",
                text:
                    "Camera 04 stopped recording for exactly six minutes. " +
                    "The interruption began at 9:14 PM."
            },

            {
                title: "Lab Notebook",
                preview: "A strange note was found.",
                text:
                    "Maya's notebook contains a note saying: " +
                    "\"Need to finish testing tomorrow.\" Nothing suggests she planned to remove the prototype."
            },

            {
                title: "Storage Sensor",
                preview: "The prototype was moved manually.",
                text:
                    "The storage sensor detected the prototype being removed " +
                    "between 9:16 PM and 9:20 PM."
            }
        ],

        answer: 2
    },

    {
        title: "The Vanishing Trophy",

        description:
            "The university championship trophy vanished from a locked display case " +
            "during the evening event.",

        difficulty: "MEDIUM",

        suspects: [
            {
                name: "Ryan Park",
                role: "TEAM CAPTAIN",
                avatar: "RP",
                description:
                    "Was giving interviews on the main stage."
            },

            {
                name: "Nora Adams",
                role: "EVENT STAFF",
                avatar: "NA",
                description:
                    "Was responsible for checking the display hall."
            },

            {
                name: "Daniel Reed",
                role: "COACH",
                avatar: "DR",
                description:
                    "Was seen near the trophy case shortly before the event."
            }
        ],

        clues: [
            {
                title: "Guest Photograph",
                preview: "A photo captured the hallway.",
                text:
                    "A guest photograph taken at 8:42 PM shows Ryan standing " +
                    "on stage with the entire team."
            },

            {
                title: "Display Alarm",
                preview: "The alarm was disabled.",
                text:
                    "The trophy case alarm was disabled using the staff override " +
                    "code at 8:39 PM."
            },

            {
                title: "Staff Schedule",
                preview: "Someone was assigned to the hall.",
                text:
                    "Nora Adams was assigned to the display hall from 8:30 PM " +
                    "until 9:00 PM."
            },

            {
                title: "Coat Check",
                preview: "A large bag was checked.",
                text:
                    "The coat check record shows Daniel Reed checked a large " +
                    "equipment bag at 8:25 PM."
            }
        ],

        answer: 1
    },

    {
        title: "The Server Room Incident",

        description:
            "A confidential file disappeared from the research server at midnight. " +
            "Only three people had access.",

        difficulty: "HARD",

        suspects: [
            {
                name: "Alex Morgan",
                role: "DEVELOPER",
                avatar: "AM",
                description:
                    "Was working remotely from home."
            },

            {
                name: "Sofia Grant",
                role: "ADMINISTRATOR",
                avatar: "SG",
                description:
                    "Had administrator credentials for the server."
            },

            {
                name: "Noah Blake",
                role: "ANALYST",
                avatar: "NB",
                description:
                    "Was working late in the office."
            }
        ],

        clues: [
            {
                title: "Login Record",
                preview: "A privileged login occurred.",
                text:
                    "An administrator login occurred at 11:56 PM using " +
                    "Sofia Grant's credentials."
            },

            {
                title: "Network Log",
                preview: "The file was transferred externally.",
                text:
                    "The confidential file was transferred to an external " +
                    "device four minutes after the administrator login."
            },

            {
                title: "Office Register",
                preview: "Someone left early.",
                text:
                    "Noah Blake signed out of the office at 11:20 PM."
            },

            {
                title: "Remote Session",
                preview: "A developer session was inactive.",
                text:
                    "Alex Morgan's remote development session had been inactive " +
                    "since 10:41 PM."
            }
        ],

        answer: 1
    }
];


let currentCase;
let currentCaseIndex = 0;

let score = 0;
let casesSolved = 0;
let lives = 3;

let reviewedClues = [];

let highScore =
    Number(localStorage.getItem("pixelDetectiveHighScore")) || 0;


const suspectsContainer =
    document.getElementById("suspects");

const cluesContainer =
    document.getElementById("clues");

const accusationContainer =
    document.getElementById("accusationButtons");

const scoreElement =
    document.getElementById("score");

const casesSolvedElement =
    document.getElementById("casesSolved");

const livesElement =
    document.getElementById("lives");

const caseNumberElement =
    document.getElementById("caseNumber");

const caseTitleElement =
    document.getElementById("caseTitle");

const caseDescriptionElement =
    document.getElementById("caseDescription");

const difficultyElement =
    document.getElementById("difficulty");

const messageElement =
    document.getElementById("message");


/* MODAL */

const modal =
    document.getElementById("modal");

const modalTitle =
    document.getElementById("modalTitle");

const modalText =
    document.getElementById("modalText");

const closeModal =
    document.getElementById("closeModal");

const markClueBtn =
    document.getElementById("markClueBtn");


/* GAME OVER */

const gameOver =
    document.getElementById("gameOver");

const finalScore =
    document.getElementById("finalScore");

const restartBtn =
    document.getElementById("restartBtn");


/* INITIALIZE */

function loadCase() {

    currentCase =
        cases[currentCaseIndex % cases.length];

    reviewedClues = [];

    caseNumberElement.textContent =
        `CASE #${String(currentCaseIndex + 1).padStart(3, "0")}`;

    caseTitleElement.textContent =
        currentCase.title;

    caseDescriptionElement.textContent =
        currentCase.description;

    difficultyElement.textContent =
        currentCase.difficulty;

    renderSuspects();

    renderClues();

    renderAccusations();

    hideMessage();
}


/* SUSPECTS */

function renderSuspects() {

    suspectsContainer.innerHTML = "";

    currentCase.suspects.forEach((suspect) => {

        const card =
            document.createElement("div");

        card.className = "suspect";

        card.innerHTML = `
            <div class="avatar">${suspect.avatar}</div>

            <h3>${suspect.name}</h3>

            <div class="role">
                ${suspect.role}
            </div>

            <p>
                ${suspect.description}
            </p>
        `;

        suspectsContainer.appendChild(card);
    });
}


/* CLUES */

function renderClues() {

    cluesContainer.innerHTML = "";

    currentCase.clues.forEach((clue, index) => {

        const card =
            document.createElement("div");

        card.className = "clue";

        card.innerHTML = `
            <div class="clue-number">
                ${String(index + 1).padStart(2, "0")}
            </div>

            <div>
                <h3>${clue.title}</h3>
                <p>${clue.preview}</p>
            </div>
        `;

        card.addEventListener("click", () => {

            openClue(index);

        });

        cluesContainer.appendChild(card);
    });
}


/* OPEN CLUE */

function openClue(index) {

    const clue =
        currentCase.clues[index];

    modalTitle.textContent =
        clue.title;

    modalText.textContent =
        clue.text;

    modal.classList.remove("hidden");

    markClueBtn.onclick = () => {

        if (!reviewedClues.includes(index)) {

            reviewedClues.push(index);

            score += 10;

            updateStats();
        }

        modal.classList.add("hidden");

    };
}


/* CLOSE MODAL */

closeModal.addEventListener("click", () => {

    modal.classList.add("hidden");

});


modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        modal.classList.add("hidden");

    }

});


/* ACCUSATIONS */

function renderAccusations() {

    accusationContainer.innerHTML = "";

    currentCase.suspects.forEach((suspect, index) => {

        const button =
            document.createElement("button");

        button.className = "accuse";

        button.textContent =
            `ACCUSE ${suspect.name.toUpperCase()}`;

        button.addEventListener("click", () => {

            makeAccusation(index);

        });

        accusationContainer.appendChild(button);
    });
}


/* MAKE ACCUSATION */

function makeAccusation(index) {

    if (index === currentCase.answer) {

        const bonus =
            Math.max(0, (4 - reviewedClues.length) * 25);

        score += 100 + bonus;

        casesSolved++;

        updateStats();

        showMessage(
            `CASE SOLVED. ${currentCase.suspects[index].name} was responsible. ` +
            `Investigation bonus: +${100 + bonus} points.`,
            "success"
        );

        setTimeout(() => {

            currentCaseIndex++;

            loadCase();

        }, 1800);

    } else {

        lives--;

        score =
            Math.max(0, score - 25);

        updateStats();

        if (lives <= 0) {

            endGame();

        } else {

            showMessage(
                `INCORRECT ACCUSATION. ${currentCase.suspects[index].name} ` +
                `doesn't fit the evidence. You lost one life.`,
                "error"
            );
        }
    }
}


/* MESSAGE */

function showMessage(text, type) {

    messageElement.textContent =
        text;

    messageElement.className =
        `message ${type}`;

}


function hideMessage() {

    messageElement.className =
        "message hidden";

}


/* STATS */

function updateStats() {

    scoreElement.textContent =
        score;

    casesSolvedElement.textContent =
        casesSolved;

    livesElement.textContent =
        "♥".repeat(lives) +
        "♡".repeat(3 - lives);
}


/* GAME OVER */

function endGame() {

    finalScore.textContent =
        score;

    gameOver.classList.remove("hidden");

    if (score > highScore) {

        highScore = score;

        localStorage.setItem(
            "pixelDetectiveHighScore",
            highScore
        );
    }
}


/* NEW GAME */

function startNewGame() {

    score = 0;

    casesSolved = 0;

    lives = 3;

    currentCaseIndex = 0;

    gameOver.classList.add("hidden");

    updateStats();

    loadCase();
}


/* BUTTONS */

document
    .getElementById("newCaseBtn")
    .addEventListener("click", () => {

        currentCaseIndex++;

        loadCase();

    });


restartBtn.addEventListener(
    "click",
    startNewGame
);


/* START */

startNewGame();