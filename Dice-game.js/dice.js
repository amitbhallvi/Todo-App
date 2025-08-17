let button = document.querySelector("button");
let firstDice = document.querySelector("#dice-one");
let secondDice = document.querySelector("#dice-two");
let result = document.querySelector("h2");

const diceIcons = [
  "",
  "fa-solid fa-dice-one",
  "fa-solid fa-dice-two",
  "fa-solid fa-dice-three",
  "fa-solid fa-dice-four",
  "fa-solid fa-dice-five",
  "fa-solid fa-dice-six",
];

//roll dice function
const rollDice = () => {
  return Math.floor(Math.random() * 6 + 1);
};

const handleClick = () => {


  let diceOne = rollDice();
  let diceTwo = rollDice();
  let diceSum = diceOne + diceTwo;

  //Animate the dice
  firstDice.style.transform = "rotate(340deg)";
  secondDice.style.transform = "rotate(-340deg)";

  // change Dices

  setTimeout(() => {


    firstDice.className = diceIcons[diceOne];
    secondDice.className = diceIcons[diceTwo];

    firstDice.style.transform = "rotate(0deg)";
    secondDice.style.transform = "rotate(-0deg)";
  }, 200);

  //print result
  result.innerText = "Result :- " + diceSum;

  if (diceSum === 2 || diceSum === 6 || diceSum === 12) {
    button.innerText = "You Winner";
    button.style.backgroundColor = "green";
  } else if (diceSum == 3 || diceSum === 5 || diceSum === 10) {
    button.innerText = " Loser";
    button.style.backgroundColor = "red";
  } else {
    button.innerText = " Roll Again";
    button.style.backgroundColor = "#205293";

  }
  

};

button.addEventListener("click", handleClick);
