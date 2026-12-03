import java.util.Scanner;
public class GuessGame {
    public static void main(String[] args) {
        int secret = 7;
        Scanner input = new Scanner(System.in);
        int guess = 0;
        while (guess != secret) {
            System.out.print("Guess the number: ");
            guess = input.nextInt();
            if (guess < secret) System.out.println("Too low!");
            else if (guess > secret) System.out.println("Too high!");
            else System.out.println("Correct!");


          input.close();  
        }
    }
    
}