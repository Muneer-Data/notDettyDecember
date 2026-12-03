def guess_game():
    secret = 7
    guess = 0
    
    while guess != secret:
        guess = int(input("Guess the number: "))
        if guess < secret:
            print("Too low! Try again")
        elif guess > secret:
            print("Too high! Try again")
        else:
            print("Correct! You guessed it")

guess_game()