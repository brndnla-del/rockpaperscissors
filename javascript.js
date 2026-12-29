

function getComputerChoice() {
//create random number variable that returns a random number
    let computerReturn=Math.random()
//if random number variable less than or equal 1/3
    //return rock
    if (computerReturn <= (1/3)) {
        return "rock"      
    }
//elseif random number variable is more than 1/3 and less or equal to 2/3
    //return paper
    else if (computerReturn > (1/3) && computerReturn <= (2/3)) {
        return "paper"     
    }
//elseif random number variable is more than 2/3 
    //return scissors
    else if (computerReturn > (2/3)) {
        return "scissors"     
    }
}

function getHumanChoice() {
    let choice = prompt("Enter rock, paper, or scissors","")
    return choice
    
}
//get user choice

function playGame() {

let humanScore=0
let computerScore=0
//declare score variables

function playRound(humanChoice, computerChoice) {
    if (humanChoice.toLowerCase() == "rock" && computerChoice == "paper") {
        console.log("You lose! Paper beats Rock.")
        ++computerScore

    }
    else if (humanChoice.toLowerCase() == "scissors" && computerChoice == "rock") {
        console.log("You lose! Rock beats Scissors.")
        ++computerScore
    }
    else if(humanChoice.toLowerCase() == "paper" && computerChoice == "scissors") {
        console.log("You lose! Scissors beats Paper. ")
        ++computerScore
    }

    else if(humanChoice.toLowerCase() == "scissors" && computerChoice == "paper") {
        console.log("You win! Scissors beats Paper. ")
        ++humanScore
    }
    else if(humanChoice.toLowerCase() == "rock" && computerChoice == "scissors") {
        console.log("You win! Rock beats Scissors. ")
        ++humanScore
    }
    else if(humanChoice.toLowerCase() == "paper" && computerChoice == "rock") {
        console.log("You win! Paper beats Rock. ")
        ++humanScore
    }
    else {
        console.log("It's a draw!")
    }

    //create function to play a round
        //if human choice and computer choice are the same, output its a draw
        //if human choice beats computer choice, output win
        //if computer choice beats human choice, output lose
}

const humanSelection = getHumanChoice
const computerSelection = getComputerChoice
//Put the human choice and computer choice into the play round function
playRound(humanSelection(), computerSelection())

playRound(humanSelection(), computerSelection())
playRound(humanSelection(), computerSelection())
playRound(humanSelection(), computerSelection())
playRound(humanSelection(), computerSelection())
//repeat playRound five times for five rounds

if (humanScore > computerScore) {
    console.log ("You are the winner! " + "Human: " + humanScore + " Computer: " + computerScore)
} else if (computerScore > humanScore) {
    console.log ("You lose! The computer has beaten you. " + "Human: " + humanScore + " Computer: " + computerScore)
} else if (computerScore == humanScore) {
    console.log ("It's a draw! " + "Human: " + humanScore + " Computer: " + computerScore)
}
//compare the human and computer score
//if human score is greater than computer score then output human as the winner
//else if computer score is greater then output computer as the winner

}

playGame()