def collection_of_strings(strings):
    """
    This function takes a list of strings and returns a number of each string.
    """
    string_count = {}
    for string in strings:
        if string in string_count:
            string_count[string] += 1
        else:
            string_count[string] = 1
    return string_count
names = ['', 'mikky', 'EoB', 'chuks', 'majek', 'bukar', 'muntaqa']
counts = [len(name) for name in names]
print(counts)
