function guessGame() {
    const secret = 7;
    let guess = 0;
    while (guess !== secret) {
        guess = parseInt(prompt("Guess the number: "));
        if (guess < secret) {
            alert("Too low!");
        } else if (guess > secret) {
            alert("Too high!");
        } else {
            alert("Correct!");
        }
    }
}