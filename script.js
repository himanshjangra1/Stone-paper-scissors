let rockBtn = document.querySelector("#rock");
let paperBtn = document.querySelector("#paper");
let scissoresBtn = document.querySelector("#scissors");
let yourScore = document.querySelector(".you");
let computerScore = document.querySelector("computer");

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

