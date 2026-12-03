import math

def pizza_wahala():
    print("Pizza Types: Sapa(4)-2500, Small Money(6)-2900, Big boys(8)-4000, Odogwu(12)-5200")
    
    pizza_data = {
        "sapa size": (4, 2500),
        "small money": (6, 2900),
        "big boys": (8, 4000),
        "odogwu": (12, 5200)
    }
    
    num_people = int(input("Number of People: "))
    pizza_type = input("Pizza type: ").lower().strip()
    
    slices_per_box, price_per_box = pizza_data[pizza_type]
    
    boxes = math.ceil(num_people / slices_per_box)
    total_slices = boxes * slices_per_box
    leftover = total_slices - num_people
    total_price = boxes * price_per_box
    
    print(f"\nNumber of boxes of pizza to buy = {boxes} boxes")
    print(f"Number left over slices after serving = {leftover} slices")
    print(f"Price = {total_price}")

pizza_wahala()