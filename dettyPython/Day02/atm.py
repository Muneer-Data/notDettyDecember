def atm():
    balance = 1000
    while True:
        print("\n1. Deposit 2. Withdraw 3. Check Balance 4. Exit")
        choice = input("Choose: ")

        if choice == "1":
            amount = int(input("Deposit amount: "))
            balance += amount
            print(f"Deposited. New balance: {balance}")

        elif choice == "2":
            amount = int(input("Withdraw amount: "))
            if amount > balance:
                print("Insufficient funds! Cannot withdraw")

            else:
                balance -= amount
                print(f"Withdrawn. New balance: {balance}")

        elif choice == "3":
            print(f"Current balance: {balance}")

        elif choice == "4":
            print("Thanks for using our ATM")
            
            break
        else:
            print("Invalid choice")

atm()