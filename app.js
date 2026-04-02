let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");

const genComChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const radIdx = Math.floor(Math.random() * 3);
  console.log("radIdx = ", radIdx);
  return options[radIdx]; 
};

const playGame = (userChoice) => {
  console.log("user choice = ", userChoice);
  // generate computer choice.
  const computerChoice = genComChoice();
  console.log("computer choice = ", computerChoice);
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);

  });
}); 