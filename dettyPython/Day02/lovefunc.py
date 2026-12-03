def lovefunc(flower1, flower2):
    
    return (flower1 % 2) != (flower2 % 2)

def lovefunc_verbose(f1, f2):
    one_even_one_odd = (f1 % 2 == 0 and f2 % 2 == 1) or (f1 % 2 == 1 and f2 % 2 == 0)
    return one_even_one_odd

print(lovefunc(2, 3))
print(lovefunc(2, 4))
print(lovefunc(3, 5))
print(lovefunc(1, 4))