publilist_of_Arrays_even_odd(arr):
    even = []
    odd = []
    for num in arr:
        if num % 2 == 0:
            even.append(num)
        else:
            odd.append(num)
    return {"even": even, "odd": odd}
print(list_of_Arrays_even_odd([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))
