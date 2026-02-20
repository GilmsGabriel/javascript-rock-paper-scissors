const humanScore = 0;
const computerScore = 0;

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

// Testing
console.log(getComputerChoice());
console.log(getHumanChoice());