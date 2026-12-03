def rider_wage(successful_delivery):
    base_pay = 5000
    
    if successful_delivery < 50:
        amount_per_parcel = 160
    elif successful_delivery < 60:
        amount_per_parcel = 200
    elif successful_delivery < 70:
        amount_per_parcel = 250
    else:
        amount_per_parcel = 500
        
    return successful_delivery * amount_per_parcel + base_pay

print(logistics(80))  
print(logistics(25))  

print(rider_wage(55))  
print(rider_wage(65))  