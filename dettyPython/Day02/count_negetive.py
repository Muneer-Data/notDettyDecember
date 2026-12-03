def count_negatives(arr):
    count = 0 
    for num in arr:
        if num < 0:
            count += 1 
    return count

print(count_negatives([-1, 2, -3, 4, -5, 0]))
print(count_negatives([1, 2, 3]))