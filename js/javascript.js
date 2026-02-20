let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    const choice = Math.floor(Math.random() * 3);
    switch (choice) {
        case 0:
            return "rock";
        case 1:
            return 'paper';
        case 2:
            return 'scissors';         
    }
}

function getHumanChoice() {
    const choice = prompt("Choose between 'rock', 'paper' or 'scissors'.").toLowerCase();
    return choice;
}

function playRound(humanChoice, computerChoice) {
    if(humanChoice === 'rock'){
        if(computerChoice === 'paper'){
            alert("You lost! Paper beats Rock");
            computerScore++;
        } else if(computerChoice === 'scissors'){
            alert("You win! Rock beats scissors");
            humanScore++;
        } else {
            alert("It's a draw!");
        }
    } else if (humanChoice === 'paper') {
        if(computerChoice === 'scissors'){
            alert("You lost! Scissors beats Paper");
            computerScore++;
        } else if(computerChoice === 'rock'){
            alert("You win! Paper beats Rock");
            humanScore++;
        } else {
            alert("It's a draw!");
        }
    } else if (humanChoice === 'scissors') {
        if(computerChoice === 'rock'){
            alert("You lost! Rock beats scissors");
            computerScore++;
        } else if(computerChoice === 'paper'){
            alert("You win! Scissors beats paper");
            humanScore++;
        } else {
            alert("It's a draw!");
        }
    }
}

function playGame(){    
    for (let index = 0; index < 5; index++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);        

        console.log(`Human Score: ${humanScore}`);
        console.log(`Computer Score: ${computerScore}`);
    }    
}

playGame();

// Testing



