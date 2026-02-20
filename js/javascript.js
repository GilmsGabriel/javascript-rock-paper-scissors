function getComputerChoice(){
    let choice = Math.floor(Math.random() * 3);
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
    let choice = prompt("Choose between 'rock', 'paper' or 'scissors'.")
    choice = choice.toLowerCase();
    return choice;
}

// Testing
console.log(getComputerChoice());
console.log(getHumanChoice());