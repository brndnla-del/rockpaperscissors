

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

console.log (getComputerChoice())