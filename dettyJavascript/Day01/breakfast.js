const prompt = require("prompt-sync")();

let userInput = prompt("Enter a number: ");
   while(userInput != 22){
    if(userInput < 1 || userInput > 15){
        console.log("Please enter a number between 1 and 15.");
    } else {
        for (let star = 1; star <= userInput; star++) {
            console.log("*");
        }
    }
}