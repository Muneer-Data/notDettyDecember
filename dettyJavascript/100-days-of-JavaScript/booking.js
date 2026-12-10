const prompt = require("prompt-sync")();
const alert = console.log;
const seats = [false, false, false, false, false, false, false, false, false, false];

function findFreeSeat(start, end) {
  for (let index = start; index < end; index++) {
    if (seats[index] === false) {
      return index;
    }
  }
  return -1;
}

function bookSeat(choice) {
  let first = 0;
  let other = 5;
  if (choice === "2") {
    first = 5;
    other = 0;
  }

  let seat = findFreeSeat(first, first + 5);

  if (seat === -1) {
    let answer = prompt("That section is full. Is the other section acceptable?\n1. Yes\n2. No");
    if (answer !== "1") {
      alert("Next flight leaves in 3 hours.");
      return;
    }
    seat = findFreeSeat(other, other + 5);
  }

  seats[seat] = true;
  let section = "First Class";
  if (seat >= 5) {
    section = "Economy";
  }
  alert("Boarding Pass\nSection: " + section + "\nSeat: " + (seat + 1));
}

while (findFreeSeat(0, 10) !== -1) {
  let choice = prompt("Please type 1 for First Class\nPlease type 2 for Economy");
  if (choice === null) {
    break;
  }
  if (choice === "1" || choice === "2") {
    bookSeat(choice);
  } else {
    alert("Invalid choice.");
  }
}

if (findFreeSeat(0, 10) === -1) {
  alert("The plane is full.");
}
