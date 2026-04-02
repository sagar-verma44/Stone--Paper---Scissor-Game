let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");

const genComChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const radIdx = Math.floor(Math.random() * 3);
  // console.log("radIdx = ", radIdx);
  return options[radIdx]; 
};

const drawGame = () => {
  // console.log("Game was draw.");
  msg.innerText = "Game was draw., try again!";
  msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, computerChoice) => {
  if (userWin) {
    userScore++;
    userscorePara.innerText = userScore;
    // console.log("You win!");
    msg.innerText = `You win! because you clicked  ${userChoice} Then beats Your ${computerChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    computerScore++;
    computerScorePara.innerText = computerScore;
    // console.log("You lose!");
    msg.innerText = `You lose! because you clicked ${computerChoice} Then beats Your ${userChoice}`;
    msg.style.backgroundColor = "red";

  }
}


const playGame = (userChoice) => {
  // generate computer choice.
  const computerChoice = genComChoice();

  if (userChoice === computerChoice) {
    drawGame(); // Game draw.
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // paper, scissors
      userWin = computerChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // rock, scissors
      userWin = computerChoice === "scissors" ? false : true;
    } else {
      // rock, paper
      userWin = computerChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, computerChoice);
  }


};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);

  });
}); 

// ..............END.................