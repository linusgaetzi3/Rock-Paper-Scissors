let humanScore = 0
let computerScore = 0

function getComputerChoice() {
    let randomZahl = Math.random()
    if (randomZahl <= 0.33) {
        return "rock"
    } else if (randomZahl <= 0.66) {
        return "paper"
    } else {
        return "scissor"
    }
}

function playRound(humanChoice) {
    let computerChoice = getComputerChoice()
    let ergebnis = document.getElementById("ergebnis")
    let score = document.getElementById("score")

    if (humanChoice === computerChoice) {
        ergebnis.textContent = "Unentschieden!"
    } else if (humanChoice === "paper" && computerChoice === "scissor") {
        ergebnis.textContent = "Verloren, Schere besiegt Papier!"
        computerScore++
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
        ergebnis.textContent = "Gewonnen, Schere besiegt Papier!"
        humanScore++
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        ergebnis.textContent = "Verloren, Papier besiegt den Stein!"
        computerScore++
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        ergebnis.textContent = "Gewonnen, Papier besiegt den Stein!"
        humanScore++
    } else if (humanChoice === "scissor" && computerChoice === "rock") {
        ergebnis.textContent = "Verloren, Stein besiegt Schere!"
        computerScore++
    } else if (humanChoice === "rock" && computerChoice === "scissor") {
        ergebnis.textContent = "Gewonnen, Stein besiegt Schere!"
        humanScore++
    }

    score.textContent = "Du: " + humanScore + " | Computer: " + computerScore
}

document.getElementById("rock").addEventListener("click", function() {
    playRound("rock")
})

document.getElementById("paper").addEventListener("click", function() {
    playRound("paper")
})

document.getElementById("scissor").addEventListener("click", function() {
    playRound("scissor")
})