import java.util.Scanner;
public class ATMSimulator {
    public static void main(String[] args) {
        int balance = 1000;
        Scanner input = new Scanner(System.in);

        while (true) {
            System.out.println("\n1.Deposit 2.Withdraw 3.Check 4.Exit");
            int choice = input.nextInt();

            if (choice == 1) {
                System.out.print("Amount: "); int amt = input.nextInt();
                balance += amt;
            } 
            else if (choice == 2) {
                System.out.print("Amount: "); int amt = input.nextInt();
                if (amt > balance) System.out.println("Insufficient funds");
                else balance -= amt;
            } 
            else if (choice == 3) {
                System.out.println("Balance: " + balance);
            } 
            else if (choice == 4) {
                break;
            }
        }
        input.close();
    }
}