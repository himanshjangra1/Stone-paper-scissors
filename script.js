let rockBtn = document.querySelector("#rock");
let paperBtn = document.querySelector("#paper");
let scissoresBtn = document.querySelector("#scissors");

let choices = document.querySelectorAll(".choice");
let yourScore = document.querySelector(".you");
let computerScore = document.querySelector("computer");
let winner = document.querySelector("#winner");

let you = 0, computer = 0;

rockBtn.addEventListener("click", () => {
    console.log("rock clicked");
    you++;
    yourScore.innerText = `You - ${you}`;
})
paperBtn.addEventListener("click", () => {
    console.log("paper clicked");
})
scissoresBtn.addEventListener("click", () => {
    console.log("scissor clicked");
})

choices.forEach(btn => {
    btn.addEventListener("click", () => {
        let userChoice = btn.innerText;
        let computerChoice = getComputerChoice();

        console.log("user: ", userChoice);
        console.log("computer: ", computerChoice);
    });
});

const getComputerChoice = () => {
    let options = ["Rock", "Paper", "Scissors"];
    let randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
}

if (userChoice === computerChoice) {
    winner.innerText = `Draw, Computer choice is also ${userChoice}`;
} else if (userChoice === rockBtn && computerChoice === paperBtn){
    winner.innerText = `Computer wins, computer choice is Paper`;
} else if (userChoice === paperBtn && computerChoice === rockBtn){
    winner.innerText = `You wins, computer choice is Rock`;
} else if (userChoice === scissoresBtn && computerChoice === rockBtn){
    winner.innerText = `Computer wins, computer choice is Rock`;
} else if (userChoice === rockBtnBtn && computerChoice === scissoresBtnBtn){
    winner.innerText = `You wins, computer choice is Rock`;
} 

