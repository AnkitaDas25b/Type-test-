
const wordBank = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "i", "it", "for", "not", "on", "with", 
    "he", "as", "you", "do", "at", "this", "but", "his", "by", "from", "they", "we", "say", "her", "she", 
    "or", "an", "will", "my", "one", "all", "would", "there", "their", "what", "so", "up", "out", "if", 
    "about", "who", "get", "which", "go", "me", "when", "make", "can", "like", "time", "no", "just", 
    "him", "know", "take", "people", "into", "year", "your", "good", "some", "could", "them", "see", 
    "other", "than", "then", "now", "look", "only", "come", "its", "over", "think", "also", "back", 
    "after", "use", "two", "how", "our", "work", "first", "well", "way", "even", "new", "want", "because", 
    "any", "these", "give", "day", "most", "us", "javascript", "python", "coding", "computer", "keyboard"
];

let targetText = "";      // This will hold the randomly generated sentence
let chosenTimeLimit = 15; // Default time limit is 15 seconds
let timeLeft = 15;     
let timerInterval = "";
let isTestRunning = false;

// 2. Fetching HTML Elements
const wordDisplay = document.getElementById("word-display");
const typingInput = document.getElementById("typing-input");
const timerValue = document.getElementById("timer-value");
const resultsSection = document.getElementById("results");

const resWpm = document.getElementById("res-wpm");
const resCpm = document.getElementById("res-cpm");
const resAcc = document.getElementById("res-acc");
const resRank = document.getElementById("res-rank");

function generateRandomParagraph() {
    let generatedWords = "";
    
    for (let i = 0; i < 60; i++) {
        let randomIndex = Math.floor(Math.random() * wordBank.length);
        generatedWords = generatedWords + wordBank[randomIndex] + " ";
    }
    
    targetText = generatedWords.trim();
    
    // Clear out old text
    wordDisplay.innerHTML = "";
    
    for (let char of targetText) {
        let span = document.createElement("span");
        span.innerText = char;
        wordDisplay.appendChild(span);
    }
}

generateRandomParagraph();

function setTimeLimit(seconds) {
    chosenTimeLimit = seconds;
    resetTest();
}

typingInput.addEventListener("input", function() {
    let userText = typingInput.value;
  
    if (!isTestRunning && userText.length > 0) {
        startTimer(); 
    }

    
    let spanCharacters = wordDisplay.querySelectorAll("span");

    spanCharacters.forEach((span, index) => {
        let userChar = userText[index];

        // if The user hasn't typed up to this character index yet
        if (userChar == null) {
            span.classList.remove("correct", "incorrect");
        }
        else if (userChar === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("incorrect");
        }
        else {
            span.classList.add("incorrect");
            span.classList.remove("correct");
        }
    });
});

function startTimer() {
    isTestRunning = true;
    timeLeft = chosenTimeLimit; 
    
    timerInterval = setInterval(function() {
        timeLeft = timeLeft - 1;
        timerValue.innerText = timeLeft;

        if (timeLeft <= 0) {
            endTest();
        }
    }, 1000); 
}

function endTest() {
    clearInterval(timerInterval);
    isTestRunning = false;
    typingInput.disabled = true;

    let totalTimeSeconds = chosenTimeLimit - timeLeft;
    if (totalTimeSeconds < 1) {
        totalTimeSeconds = 1; 
    }

    let finalUserText = typingInput.value;
    calculateMetrics(finalUserText, totalTimeSeconds);
}

// 7. Metric Calculations & Rank Assignment
function calculateMetrics(typedText, timeInSeconds) {
    let correctCharacters = 0;
    let totalTypedCharacters = typedText.length;

    // Compare
    for (let i = 0; i < totalTypedCharacters; i++) {
        if (typedText[i] === targetText[i]) {
            correctCharacters = correctCharacters + 1;
        }
    }

    let accuracyPercentage = 0;
    if (totalTypedCharacters > 0) { 
        accuracyPercentage = Math.round((correctCharacters / totalTypedCharacters) * 100);
    }

    let timeInMinutes = timeInSeconds / 60;
    let cpm = Math.round(totalTypedCharacters / timeInMinutes);

    let standardWordsTyped = totalTypedCharacters / 5;
    let wpm = Math.round(standardWordsTyped / timeInMinutes);

    let userRank = "";
    if (wpm < 40) {
        userRank = " Tortoise (Slow and steady!)";
    } else if (wpm >= 40 && wpm < 80) {
        userRank = " Horse (Pretty good pace!)";
    } else {
        userRank = " Cheetah (Absolute Typing Expert!)";
    }

    resWpm.innerText = wpm;
    resCpm.innerText = cpm;
    resAcc.innerText = accuracyPercentage;
    resRank.innerText = userRank;

    resultsSection.style.display = "block";
}

function resetTest() {
    clearInterval(timerInterval);
    isTestRunning = false;
  
    timeLeft = chosenTimeLimit;
    timerValue.innerText = chosenTimeLimit;

    generateRandomParagraph();
    
   
    typingInput.value = "";
    typingInput.disabled = false;
    
   
    resultsSection.style.display = "none";
    
    
    typingInput.focus();
}


document.addEventListener("click", function() {
    if (!typingInput.disabled) {
        typingInput.focus();
    }
});
