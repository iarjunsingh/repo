let maxNum = prompt("Enter the max number:");

let random = Math.floor(Math.random() * maxNum) + 1;

let guess = prompt("guess the number:");

while (true) {
  if (guess == "quit") {
    console.log("user quit the game.");
    break;
  } else if (guess == random) {
    console.log(":You are right !! number is :", random);
    break;
  } else {
    if (guess > random) {
      console.log("random number is bit smaller.");
    } else if (guess < random) {
      console.log("random number is bit bigger.");
    }
    guess = prompt("guess again:");
  }
}
