function getComputerChoice(){
    let randomZahl = Math.random()
    let rockPaperScissor = ""
    if (randomZahl <= 0.33){
        rockPaperScissor = "rock"
        return rockPaperScissor
    } else if (randomZahl > 0.33 && randomZahl <= 0.66) {
        rockPaperScissor = "paper"
        return rockPaperScissor
    } else if (randomZahl > 0.66) {
        rockPaperScissor = "scissor"
        return rockPaperScissor
    }
}

function getHumanChoice() {
    let input = prompt("Please enter Rock[1]/Paper[2]/Scissor[3]");

    if (input === null) {
        return null;
    }
    let answer = parseInt(input)
    let rockPaperScissor = ""
    if (answer === 1) {
        rockPaperScissor = "rock"
        return rockPaperScissor
    } else if (answer === 2) {
        rockPaperScissor = "paper"
        return rockPaperScissor
    } else if (answer === 3) {
        rockPaperScissor = "scissor"
        return rockPaperScissor
    } else if (answer !== null) {
        alert("Eingabe Ungültig!")
    } else {
        return null
    }
}
let humanScore = 0
let computerScore = 0

function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice) {
        console.log("Unentschieden, niemand hat gewonnen!")
    } else if (humanChoice === "paper" && computerChoice === "scissor") {
        console.log("Verloren, Schere besiegt Papier!")
        computerScore++
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
        console.log("Gewonnen, Schere besiegt Papier!")
        humanScore++
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("Verloren, Papier besiegt den Stein!")
        computerScore++
    } else if (computerChoice === "rock" && humanChoice === "paper"){
        console.log("Gewonnen, Papier gewinnt gegen den Stein!")
        humanScore++
    } else if (computerChoice === "rock" && humanChoice === "scissor"){
        console.log("Verloren, Stein besiegt Schere!")
        computerScore++
    } else if (humanChoice === "rock" && computerChoice === "scissor"){
        console.log("Gewonnen, Stein besiegt Schere!")
        humanScore++
    }
}
let humanMainScore = 0
let computerMainScore = 0
function playGame(){

    for (let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        if (humanChoice === null) {
            alert("Spiel abgebrochen!");
            return;
        }
        playRound(humanChoice, getComputerChoice());
    }
    if (computerScore > humanScore){
        computerMainScore++
        alert("Computer hat Gewonnen! Es steht " + humanMainScore + " : " + computerMainScore);
    } else if (humanScore > computerScore){
        humanMainScore++
        alert("Du hast gewonnen! Es steht " + humanMainScore + " : " + computerMainScore);
    } else if (humanScore === computerScore){
        alert("Unentschieden! Es steht " + humanMainScore + " : " + computerMainScore);
    }
}
