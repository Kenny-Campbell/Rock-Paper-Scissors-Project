// Step 1:
var userChoice = 'rock, paper, scissors'
var somethingElse = 'words other then rock, paper or scissors';
var getUserChoice = function (userInput) {
    console.log(`${userInput}`); }
 if (userChoice === 'rock' || userChoice === 'paper' || userChoice === 'scissors') {
    console.log('show output'); 
  } else ('Input is not valid') 
    console.log(`Invalid input. Please choose 'rock', 'paper', or 'scissors'.`); 

// Step 2: 
userChoice = userChoice.toLowerCase();

// Step 3: Added intructions above 

// Step 4: 
console.log('rock');
console.log('blue');

// Step 5:
var getComputerChoice = function (num1, num2, num3) {

var randomNumber = Math.floor(Math.random() * 3);
 } 

  if (randomNumber === 0) {
    console.log('rock');
  } 
  else if (randomNumber === 1) 
    {
    console.log('paper');
  } 
  else (randomNumber === 2)
    console.log('scissors');

// Step 6 tested fuctions and got undefined "randomNumber" for line 26

// Step 7
function determineWinner(userChoice, computerChoice) {
  if (userChoice === computerChoice) 
    return `It's a tie!`;
  }

// Step 8
if (userChoice === 'rock') {
    (computerChoice === 'paper') 
      console.log(`Computer wins! Paper covers rock.`);
    } else {
     console.log(`You win! Rock smashes scissors.`);
    }

// Step 9
if (userChoice === 'paper') {
    if (computerChoice === 'scissors') 
    console.log(`Computer wins! Scissors cut paper.`);
    } else {
    console.log(`You win! Paper covers rock.`);
    }

// Step 10
if (userChoice === 'scissors') {
    if (computerChoice === 'rock') 
    console.log(`Computer wins! Rock smashes scissors.`);
    } else {
    console.log(`You win! Scissors cut paper.`);
    }    

// Step 11
console.log(determineWinner)('rock', 'rock');
console.log(determineWinner)('rock', 'paper');
console.log(determineWinner)('rock', 'scissors');

// Step 12
var playGame = function() {
  const userChoice = getUserChoice('rock'); 
  const computerChoice = getComputerChoice(); }

  console.log(`You chose: ${'paper'}`);
  console.log(`Computer chose: ${computerChoice}`);

// Step 13 
console.log(determineWinner(userChoice, computerChoice));

// Step 14
if (userChoice === 'bomb') {
    console.log(`BOOM! You win!`);
  }
