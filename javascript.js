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

function getHumanChoice(){
    let answer = parseInt(prompt("Please enter Rock[1]/Paper[2]/Scissor[3]"));
    let rockPaperScissor = ""
    if (answer === 1) {
        rockPaperScissor = "rock"
        return rockPaperScissor
    } else if (answer === 2){
        rockPaperScissor = "paper"
        return rockPaperScissor
    } else if (answer === 3) {
        rockPaperScissor = "scissor"
        return rockPaperScissor
    } else {
        alert("Eingabe Ungültig!")
    }
}
let humanscore = 0
let computerScore = 0
let humanSelection = getHumanChoice()
let computerSelection = getComputerChoice()

function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice) {
        console.log("Unentschieden, niemand hat gewonnen!")
    } else if (humanChoice === "paper" && computerChoice === "scissor") {
        console.log("Verloren, Schere besiegt Papier!")
        computerScore++
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
        console.log("Gewonnen, Schere besiegt Papier!")
        humanscore++
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("Verloren, Papier besiegt den Stein!")
        computerScore++
    } else if (computerChoice === "rock" && humanChoice === "paper"){
        console.log("Gewonnen, Papier gewinnt gegen den Stein!")
        humanChoice++
    } else if (computerChoice === "rock" && humanChoice === "scissor"){
        console.log("Verloren, Stein besiegt Schere!")
        computerScore++
    } else if (humanChoice === "rock" && computerChoice === "scissor"){
        console.log("Gewonnen, Stein besiegt Schere!")
        humanscore++
    }
}

function playGame(){
    playRound(humanSelection, computerSelection)
    playRound(humanSelection, computerSelection)
    playRound(humanSelection, computerSelection)
    playRound(humanSelection, computerSelection)
    playRound(humanSelection, computerSelection)

}
playGame()