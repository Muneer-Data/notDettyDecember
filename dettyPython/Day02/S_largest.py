def second_largest(arr):
    
    if len(arr) < 2:
        return None
    
    largest = second = float('-inf')
    
    for num in arr:
        if num > largest:
            second = largest 
            largest = num
        elif num > second and num != largest:
            second = num
    
    return second if second != float('-inf') else None

print(second_largest([10, 5, 8, 20, 15]))
print(second_largest([20, 20, 15, 10])) 
print(second_largest([5]))